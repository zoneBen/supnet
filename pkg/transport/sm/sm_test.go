package sm

import (
	"bytes"
	"fmt"
	"io"
	"net"
	"testing"
	"time"
)

func TestHandshakeAndEcho(t *testing.T) {
	secret := []byte("test-token-123")
	clientRaw, serverRaw := net.Pipe()
	defer clientRaw.Close()
	defer serverRaw.Close()

	type result struct {
		c   net.Conn
		err error
	}
	srvCh := make(chan result, 1)
	cliCh := make(chan result, 1)

	go func() {
		c, err := Server(serverRaw, secret, true)
		srvCh <- result{c, err}
	}()
	go func() {
		c, err := Client(clientRaw, secret)
		cliCh <- result{c, err}
	}()

	var cli, srv net.Conn
	for i := 0; i < 2; i++ {
		select {
		case r := <-srvCh:
			if r.err != nil {
				t.Fatalf("server handshake: %v", r.err)
			}
			srv = r.c
		case r := <-cliCh:
			if r.err != nil {
				t.Fatalf("client handshake: %v", r.err)
			}
			cli = r.c
		case <-time.After(3 * time.Second):
			t.Fatal("handshake timeout")
		}
	}

	payload := bytes.Repeat([]byte("supnet-sm-"), 1000)
	srvErr := make(chan error, 1)
	cliErr := make(chan error, 1)

	go func() {
		got := make([]byte, len(payload))
		if _, err := io.ReadFull(srv, got); err != nil {
			srvErr <- err
			return
		}
		if !bytes.Equal(got, payload) {
			srvErr <- errMismatch
			return
		}
		_, err := srv.Write([]byte("pong"))
		srvErr <- err
	}()

	go func() {
		if _, err := cli.Write(payload); err != nil {
			cliErr <- err
			return
		}
		resp := make([]byte, 4)
		if _, err := io.ReadFull(cli, resp); err != nil {
			cliErr <- err
			return
		}
		if string(resp) != "pong" {
			cliErr <- errMismatch
			return
		}
		cliErr <- nil
	}()

	for i := 0; i < 2; i++ {
		select {
		case err := <-srvErr:
			if err != nil {
				t.Fatalf("server echo: %v", err)
			}
		case err := <-cliErr:
			if err != nil {
				t.Fatalf("client: %v", err)
			}
		case <-time.After(5 * time.Second):
			t.Fatal("echo timeout")
		}
	}
}

func TestServerRejectsNonSMWhenRequired(t *testing.T) {
	clientRaw, serverRaw := net.Pipe()
	defer clientRaw.Close()
	defer serverRaw.Close()

	errCh := make(chan error, 1)
	go func() {
		_, err := Server(serverRaw, []byte("k"), true)
		errCh <- err
	}()
	go func() {
		_, _ = clientRaw.Write([]byte("plain"))
	}()

	select {
	case err := <-errCh:
		if err == nil {
			t.Fatal("expected rejection of non-SM peer")
		}
	case <-time.After(3 * time.Second):
		t.Fatal("timeout")
	}
}

func TestServerPassthroughWhenNotRequired(t *testing.T) {
	clientRaw, serverRaw := net.Pipe()
	defer clientRaw.Close()
	defer serverRaw.Close()

	type result struct {
		c   net.Conn
		err error
	}
	srvCh := make(chan result, 1)
	go func() {
		c, err := Server(serverRaw, []byte("k"), false)
		srvCh <- result{c, err}
	}()
	go func() {
		_, _ = clientRaw.Write([]byte("plain-data"))
	}()

	var srv net.Conn
	select {
	case r := <-srvCh:
		if r.err != nil {
			t.Fatalf("server: %v", r.err)
		}
		srv = r.c
	case <-time.After(3 * time.Second):
		t.Fatal("timeout")
	}

	buf := make([]byte, len("plain-data"))
	if _, err := io.ReadFull(srv, buf); err != nil {
		t.Fatal(err)
	}
	if string(buf) != "plain-data" {
		t.Fatalf("got %q", buf)
	}
}

// TestConcurrentFullDuplex guards against sharing one cipher instance between
// the read and write paths. Full-duplex traffic is the normal case for a
// multiplexed control connection, and the underlying SM4 cipher is not
// concurrency-safe.
func TestConcurrentFullDuplex(t *testing.T) {
	cli, srv := handshake(t, []byte("test-token-123"))
	defer cli.Close()
	defer srv.Close()

	const (
		rounds = 200
		size   = 4096
	)
	payloadA := bytes.Repeat([]byte{0xA5}, size)
	payloadB := bytes.Repeat([]byte{0x5A}, size)

	type writeJob struct {
		name    string
		conn    net.Conn
		payload []byte
	}
	type readJob struct {
		name   string
		conn   net.Conn
		expect []byte
	}
	writes := []writeJob{
		{name: "client->server", conn: cli, payload: payloadA},
		{name: "server->client", conn: srv, payload: payloadB},
	}
	reads := []readJob{
		{name: "server<-client", conn: srv, expect: payloadA},
		{name: "client<-server", conn: cli, expect: payloadB},
	}

	errCh := make(chan error, 4)
	for _, j := range writes {
		j := j
		go func() {
			for i := 0; i < rounds; i++ {
				if _, err := j.conn.Write(j.payload); err != nil {
					errCh <- fmt.Errorf("%s write: %w", j.name, err)
					return
				}
			}
			errCh <- nil
		}()
	}
	for _, j := range reads {
		j := j
		go func() {
			buf := make([]byte, len(j.expect))
			for i := 0; i < rounds; i++ {
				if _, err := io.ReadFull(j.conn, buf); err != nil {
					errCh <- fmt.Errorf("%s read: %w", j.name, err)
					return
				}
				if !bytes.Equal(buf, j.expect) {
					errCh <- fmt.Errorf("%s: %w", j.name, errMismatch)
					return
				}
			}
			errCh <- nil
		}()
	}

	for i := 0; i < 4; i++ {
		select {
		case err := <-errCh:
			if err != nil {
				t.Fatal(err)
			}
		case <-time.After(10 * time.Second):
			t.Fatal("full duplex timeout")
		}
	}
}

func handshake(t *testing.T, secret []byte) (client net.Conn, server net.Conn) {
	t.Helper()

	clientRaw, serverRaw := net.Pipe()
	type result struct {
		c   net.Conn
		err error
	}
	srvCh := make(chan result, 1)
	cliCh := make(chan result, 1)

	go func() {
		c, err := Server(serverRaw, secret, true)
		srvCh <- result{c, err}
	}()
	go func() {
		c, err := Client(clientRaw, secret)
		cliCh <- result{c, err}
	}()

	for i := 0; i < 2; i++ {
		select {
		case r := <-srvCh:
			if r.err != nil {
				t.Fatalf("server handshake: %v", r.err)
			}
			server = r.c
		case r := <-cliCh:
			if r.err != nil {
				t.Fatalf("client handshake: %v", r.err)
			}
			client = r.c
		case <-time.After(3 * time.Second):
			t.Fatal("handshake timeout")
		}
	}
	return client, server
}

var errMismatch = &mismatchError{}

type mismatchError struct{}

func (*mismatchError) Error() string { return "payload mismatch" }
