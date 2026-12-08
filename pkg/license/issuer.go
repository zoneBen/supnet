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

package license

import (
	"crypto/elliptic"
	"crypto/rand"
	"encoding/binary"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"math/big"
	"strings"

	"github.com/tjfoc/gmsm/sm2"
)

// Issue signs a license payload with an SM2 private key and returns a complete
// .sigil file. The payload must be the exact JSON bytes that were signed; this
// function does not re-serialize it.
//
// This is a reference issuer for development and testing. Production issuance
// should use the StockForge license-issuer or another vetted signer.
func Issue(payloadJSON []byte, privateKeyHex string) ([]byte, error) {
	var probe struct {
		Fmt       int    `json:"fmt"`
		LicenseID string `json:"license_id"`
	}
	if err := json.Unmarshal(payloadJSON, &probe); err != nil {
		return nil, fmt.Errorf("license: invalid payload JSON: %w", err)
	}
	if probe.Fmt != 1 {
		return nil, fmt.Errorf("license: payload fmt must be 1")
	}
	if probe.LicenseID == "" {
		return nil, fmt.Errorf("license: payload license_id is required")
	}

	priv, err := ParsePrivateKey(privateKeyHex)
	if err != nil {
		return nil, err
	}

	r, s, err := sm2.Sm2Sign(priv, payloadJSON, nil, rand.Reader)
	if err != nil {
		return nil, fmt.Errorf("license: sign payload: %w", err)
	}
	sig := make([]byte, 64)
	r.FillBytes(sig[:32])
	s.FillBytes(sig[32:])

	pub := elliptic.Marshal(sm2.P256Sm2(), priv.X, priv.Y)
	keyID := sumSM3(pub)

	out := make([]byte, 0, 85+len(payloadJSON))
	out = append(out, []byte(licenseMagic)...)
	out = append(out, 1)    // format_version
	out = append(out, 0, 0) // flags (u16 LE)
	var plen [4]byte
	binary.LittleEndian.PutUint32(plen[:], uint32(len(payloadJSON)))
	out = append(out, plen[:]...)
	out = append(out, payloadJSON...)
	out = append(out, sig...)
	out = append(out, keyID[:8]...)
	return out, nil
}

// ParsePrivateKey parses a 32-byte hex SM2 private key scalar.
func ParsePrivateKey(privateKeyHex string) (*sm2.PrivateKey, error) {
	b, err := hex.DecodeString(strings.TrimSpace(privateKeyHex))
	if err != nil || len(b) != 32 {
		return nil, fmt.Errorf("license: private key must be 64 hex characters (32 bytes)")
	}
	curve := sm2.P256Sm2()
	d := new(big.Int).SetBytes(b)
	x, y := curve.ScalarBaseMult(b)
	return &sm2.PrivateKey{
		PublicKey: sm2.PublicKey{Curve: curve, X: x, Y: y},
		D:         d,
	}, nil
}

// PublicKeyHex returns the SEC1 uncompressed public key hex for a private key.
func PublicKeyHex(privateKeyHex string) (string, error) {
	priv, err := ParsePrivateKey(privateKeyHex)
	if err != nil {
		return "", err
	}
	pub := elliptic.Marshal(sm2.P256Sm2(), priv.X, priv.Y)
	return hex.EncodeToString(pub), nil
}

// KeyID returns the first 8 bytes of SM3(public key) as hex.
func KeyID(privateKeyHex string) (string, error) {
	pubHex, err := PublicKeyHex(privateKeyHex)
	if err != nil {
		return "", err
	}
	pub, err := hex.DecodeString(pubHex)
	if err != nil {
		return "", err
	}
	sum := sumSM3(pub)
	return hex.EncodeToString(sum[:8]), nil
}
