// Copyright 2026 The supnet Authors
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

// Package sm provides SM (国密) authenticated transport encryption for
// connections between supnetc and supnets.
//
// Key agreement uses a pre-shared secret (the auth token) together with
// random nonces from both sides. Keys are derived with SM3, traffic is
// encrypted and authenticated frame-by-frame with SM4-GCM.
package sm

import (
	"crypto/cipher"
	"crypto/hmac"
	"crypto/rand"
	"encoding/binary"
	"errors"
	"fmt"
	"io"
	"net"
	"sync"

	"github.com/tjfoc/gmsm/sm3"
	"github.com/tjfoc/gmsm/sm4"
)

const (
	// magic identifies a connection that wants the SM handshake.
	magic = "SMS1"
	// version of the handshake.
	version = byte(1)
	// nonceLen is the length of the random nonces exchanged during handshake.
	nonceLen = 16
	// tagLen is the length of the SM3-HMAC authentication tags.
	tagLen = 32
	// keyLen is the SM4 key length.
	keyLen = 16
	// maxFrameSize bounds a single encrypted frame to avoid unbounded allocation.
	maxFrameSize = 1 << 20
)

var (
	ErrHandshake = errors.New("sm: handshake failed")
	ErrAuth      = errors.New("sm: authentication failed")
	ErrFrame     = errors.New("sm: invalid frame")
)

// Client performs the client side of the SM handshake on conn and returns an
// encrypted connection.
func Client(conn net.Conn, secret []byte) (net.Conn, error) {
	key := normalizeSecret(secret)

	clientNonce := make([]byte, nonceLen)
	if _, err := io.ReadFull(rand.Reader, clientNonce); err != nil {
		return nil, fmt.Errorf("sm: generate nonce: %w", err)
	}

	// magic || version || clientNonce
	hello := make([]byte, 0, len(magic)+1+nonceLen)
	hello = append(hello, magic...)
	hello = append(hello, version)
	hello = append(hello, clientNonce...)
	if _, err := conn.Write(hello); err != nil {
		return nil, fmt.Errorf("sm: send hello: %w", err)
	}

	resp := make([]byte, len(magic)+nonceLen+tagLen)
	if _, err := io.ReadFull(conn, resp); err != nil {
		return nil, fmt.Errorf("sm: read server hello: %w", err)
	}
	if string(resp[:len(magic)]) != magic {
		return nil, ErrHandshake
	}
	serverNonce := resp[len(magic) : len(magic)+nonceLen]
	serverTag := resp[len(magic)+nonceLen:]

	expected := authTag(key, 's', clientNonce, serverNonce)
	if !hmac.Equal(expected, serverTag) {
		return nil, ErrAuth
	}

	sessionKey := deriveKey(key, clientNonce, serverNonce)
	confirm := authTag(key, 'c', serverNonce, clientNonce)
	if _, err := conn.Write(confirm); err != nil {
		return nil, fmt.Errorf("sm: send confirm: %w", err)
	}

	return newConn(conn, sessionKey, 0x01)
}

// Server performs the server side of the SM handshake on conn. If the peer does
// not speak SM and required is false, the original connection is returned
// unchanged (with any peeked bytes preserved). If required is true, a
// non-SM peer is rejected.
func Server(conn net.Conn, secret []byte, required bool) (net.Conn, error) {
	key := normalizeSecret(secret)

	head := make([]byte, len(magic))
	n, err := io.ReadFull(conn, head)
	if err != nil {
		if !required {
			return &prefixConn{Conn: conn, prefix: head[:n]}, nil
		}
		return nil, fmt.Errorf("sm: read header: %w", err)
	}
	if string(head) != magic {
		if required {
			return nil, ErrHandshake
		}
		return &prefixConn{Conn: conn, prefix: head}, nil
	}

	// version || clientNonce
	buf := make([]byte, 1+nonceLen)
	if _, err := io.ReadFull(conn, buf); err != nil {
		return nil, fmt.Errorf("sm: read client hello: %w", err)
	}
	if buf[0] != version {
		return nil, ErrHandshake
	}
	clientNonce := buf[1:]

	serverNonce := make([]byte, nonceLen)
	if _, err := io.ReadFull(rand.Reader, serverNonce); err != nil {
		return nil, fmt.Errorf("sm: generate nonce: %w", err)
	}

	resp := make([]byte, 0, len(magic)+nonceLen+tagLen)
	resp = append(resp, magic...)
	resp = append(resp, serverNonce...)
	resp = append(resp, authTag(key, 's', clientNonce, serverNonce)...)
	if _, err := conn.Write(resp); err != nil {
		return nil, fmt.Errorf("sm: send server hello: %w", err)
	}

	confirm := make([]byte, tagLen)
	if _, err := io.ReadFull(conn, confirm); err != nil {
		return nil, fmt.Errorf("sm: read confirm: %w", err)
	}
	if !hmac.Equal(authTag(key, 'c', serverNonce, clientNonce), confirm) {
		return nil, ErrAuth
	}

	sessionKey := deriveKey(key, clientNonce, serverNonce)
	return newConn(conn, sessionKey, 0x02)
}

func normalizeSecret(secret []byte) []byte {
	if len(secret) == 0 {
		// Never run with a silently empty key; use a fixed domain separator.
		return []byte("supnet-sm-default")
	}
	return secret
}

func authTag(secret []byte, role byte, a, b []byte) []byte {
	mac := hmac.New(sm3.New, secret)
	mac.Write([]byte{'|', role, '|'})
	mac.Write(a)
	mac.Write([]byte{'|'})
	mac.Write(b)
	return mac.Sum(nil)
}

func deriveKey(secret, clientNonce, serverNonce []byte) []byte {
	h := sm3.New()
	h.Write([]byte("supnet-sm4-key|"))
	h.Write(secret)
	h.Write([]byte{'|'})
	h.Write(clientNonce)
	h.Write([]byte{'|'})
	h.Write(serverNonce)
	sum := h.Sum(nil)
	key := make([]byte, keyLen)
	copy(key, sum[:keyLen])
	return key
}

// conn is an authenticated, encrypted net.Conn using SM4-GCM frames.
type conn struct {
	net.Conn
	// encAEAD and decAEAD must be separate instances. tjfoc/gmsm's SM4 cipher
	// keeps scratch buffers on the cipher object, so Encrypt is not safe for
	// concurrent use. Seal (write path) and Open (read path) run on different
	// goroutines; sharing one AEAD corrupts frames under full-duplex traffic
	// and surfaces as spurious authentication failures.
	encAEAD  cipher.AEAD
	decAEAD  cipher.AEAD
	encNonce [12]byte
	decNonce [12]byte
	encSeq   uint64
	decSeq   uint64

	wmu sync.Mutex
	rmu sync.Mutex
	buf []byte
	err error
}

func newGCM(key []byte) (cipher.AEAD, error) {
	block, err := sm4.NewCipher(key)
	if err != nil {
		return nil, fmt.Errorf("sm: create cipher: %w", err)
	}
	aead, err := cipher.NewGCM(block)
	if err != nil {
		return nil, fmt.Errorf("sm: create gcm: %w", err)
	}
	return aead, nil
}

func newConn(c net.Conn, key []byte, direction byte) (net.Conn, error) {
	encAEAD, err := newGCM(key)
	if err != nil {
		return nil, err
	}
	decAEAD, err := newGCM(key)
	if err != nil {
		return nil, err
	}
	cc := &conn{Conn: c, encAEAD: encAEAD, decAEAD: decAEAD}
	// Nonces are (direction || counter) so the two directions never collide
	// even though both use the same session key. The sender and receiver must
	// agree on the direction byte, so each side encodes with its own direction
	// and decodes with the peer's.
	var peer byte
	if direction == 0x01 {
		peer = 0x02
	} else {
		peer = 0x01
	}
	cc.encNonce[3] = direction
	cc.decNonce[3] = peer
	return cc, nil
}

func setCounter(nonce *[12]byte, seq uint64) {
	binary.BigEndian.PutUint64(nonce[4:], seq)
}

func (c *conn) Write(p []byte) (int, error) {
	c.wmu.Lock()
	defer c.wmu.Unlock()

	total := 0
	for len(p) > 0 {
		n := len(p)
		if n > maxFrameSize {
			n = maxFrameSize
		}
		chunk := p[:n]
		setCounter(&c.encNonce, c.encSeq)
		c.encSeq++
		sealed := c.encAEAD.Seal(nil, c.encNonce[:], chunk, nil)

		var header [4]byte
		binary.BigEndian.PutUint32(header[:], uint32(len(sealed)))
		if err := writeFull(c.Conn, header[:]); err != nil {
			return total, err
		}
		if err := writeFull(c.Conn, sealed); err != nil {
			return total, err
		}
		total += n
		p = p[n:]
	}
	return total, nil
}

func (c *conn) Read(p []byte) (int, error) {
	c.rmu.Lock()
	defer c.rmu.Unlock()

	for len(c.buf) == 0 {
		if c.err != nil {
			return 0, c.err
		}
		plain, err := c.readFrame()
		if err != nil {
			c.err = err
			return 0, err
		}
		c.buf = plain
	}
	n := copy(p, c.buf)
	c.buf = c.buf[n:]
	return n, nil
}

func (c *conn) readFrame() ([]byte, error) {
	var header [4]byte
	if _, err := io.ReadFull(c.Conn, header[:]); err != nil {
		return nil, err
	}
	size := binary.BigEndian.Uint32(header[:])
	if size == 0 || size > uint32(maxFrameSize+c.decAEAD.Overhead()) {
		return nil, ErrFrame
	}
	sealed := make([]byte, size)
	if _, err := io.ReadFull(c.Conn, sealed); err != nil {
		return nil, err
	}
	setCounter(&c.decNonce, c.decSeq)
	c.decSeq++
	plain, err := c.decAEAD.Open(nil, c.decNonce[:], sealed, nil)
	if err != nil {
		return nil, ErrAuth
	}
	return plain, nil
}

func writeFull(w io.Writer, p []byte) error {
	for len(p) > 0 {
		n, err := w.Write(p)
		if err != nil {
			return err
		}
		if n == 0 {
			return io.ErrShortWrite
		}
		p = p[n:]
	}
	return nil
}

// prefixConn replays bytes that were read while detecting the SM magic.
type prefixConn struct {
	net.Conn
	prefix []byte
}

func (c *prefixConn) Read(p []byte) (int, error) {
	if len(c.prefix) > 0 {
		n := copy(p, c.prefix)
		c.prefix = c.prefix[n:]
		return n, nil
	}
	return c.Conn.Read(p)
}
