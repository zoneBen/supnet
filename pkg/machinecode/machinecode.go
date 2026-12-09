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

// Package machinecode seals the machine fingerprint exported by supnets into
// an encrypted .supm file and opens it in the license issuer.
//
// The file is AES-256-GCM encrypted so the contents are not readable at a
// glance. The default secret is embedded for compatibility; deployments that
// need real confidentiality should configure the same machineCodeKey on both
// supnets and the issuer.
package machinecode

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"encoding/json"
	"errors"
	"fmt"
	"strings"
	"time"

	"supnet/pkg/util/machine"
)

const (
	magic          = "SUPM"
	version   byte = 1
	nonceSize      = 12
	// DefaultSecret keeps exported files opaque for casual inspection. It is
	// not a substitute for a deployment-specific key.
	DefaultSecret = "supnet-machine-code-v1"
)

// File is the plaintext payload of a .supm file.
type File struct {
	Product     string   `json:"product"`
	Format      int      `json:"format"`
	MachineCode string   `json:"machineCode"`
	Hostname    string   `json:"hostname"`
	OS          string   `json:"os"`
	Arch        string   `json:"arch"`
	ExportedAt  int64    `json:"exportedAt"`
	Components  []string `json:"components,omitempty"`
}

// FromProfile converts the server fingerprint into a machine code file.
func FromProfile(profile machine.ServerProfile) *File {
	return &File{
		Product:     profile.Product,
		Format:      1,
		MachineCode: profile.MachineCode,
		Hostname:    profile.Hostname,
		OS:          profile.OS,
		Arch:        profile.Arch,
		ExportedAt:  time.Now().Unix(),
		Components:  profile.Components,
	}
}

// Seal encrypts a machine code file with AES-256-GCM. An empty secret uses
// DefaultSecret.
func Seal(file *File, secret string) ([]byte, error) {
	if file == nil || strings.TrimSpace(file.MachineCode) == "" {
		return nil, errors.New("machinecode: machine code is required")
	}
	plain, err := json.Marshal(file)
	if err != nil {
		return nil, fmt.Errorf("machinecode: encode payload: %w", err)
	}
	gcm, err := newGCM(secret)
	if err != nil {
		return nil, err
	}
	nonce := make([]byte, nonceSize)
	if _, err := rand.Read(nonce); err != nil {
		return nil, fmt.Errorf("machinecode: generate nonce: %w", err)
	}
	header := append([]byte(magic), version)
	out := make([]byte, 0, len(header)+nonceSize+len(plain)+gcm.Overhead())
	out = append(out, header...)
	out = append(out, nonce...)
	out = gcm.Seal(out, nonce, plain, header)
	return out, nil
}

// Open decrypts a sealed .supm file.
func Open(data []byte, secret string) (*File, error) {
	if len(data) < len(magic)+1+nonceSize {
		return nil, errors.New("machinecode: file is too short")
	}
	if string(data[:len(magic)]) != magic || data[len(magic)] != version {
		return nil, errors.New("machinecode: unsupported machine code file")
	}
	header := data[:len(magic)+1]
	nonce := data[len(magic)+1 : len(magic)+1+nonceSize]
	ciphertext := data[len(magic)+1+nonceSize:]
	gcm, err := newGCM(secret)
	if err != nil {
		return nil, err
	}
	plain, err := gcm.Open(nil, nonce, ciphertext, header)
	if err != nil {
		return nil, errors.New("machinecode: decrypt failed, check machineCodeKey")
	}
	var file File
	if err := json.Unmarshal(plain, &file); err != nil {
		return nil, fmt.Errorf("machinecode: decode payload: %w", err)
	}
	if strings.TrimSpace(file.MachineCode) == "" {
		return nil, errors.New("machinecode: payload has no machine code")
	}
	return &file, nil
}

// Decode accepts the sealed format, legacy plain JSON, or a bare machine code
// string. It is used by the issuer importer for backward compatibility.
func Decode(data []byte, secret string) (*File, error) {
	if len(data) >= len(magic) && string(data[:len(magic)]) == magic {
		return Open(data, secret)
	}
	trimmed := strings.TrimSpace(string(data))
	if trimmed == "" {
		return nil, errors.New("machinecode: empty file")
	}
	if strings.HasPrefix(trimmed, "{") {
		var file File
		if err := json.Unmarshal([]byte(trimmed), &file); err != nil {
			return nil, fmt.Errorf("machinecode: decode plain payload: %w", err)
		}
		if strings.TrimSpace(file.MachineCode) == "" {
			return nil, errors.New("machinecode: payload has no machine code")
		}
		return &file, nil
	}
	if strings.HasPrefix(trimmed, "SUPNET-") {
		return &File{Product: "supnet", Format: 1, MachineCode: trimmed}, nil
	}
	return nil, errors.New("machinecode: unrecognized machine code file")
}

func newGCM(secret string) (cipher.AEAD, error) {
	secret = strings.TrimSpace(secret)
	if secret == "" {
		secret = DefaultSecret
	}
	key := sha256.Sum256([]byte(secret))
	block, err := aes.NewCipher(key[:])
	if err != nil {
		return nil, fmt.Errorf("machinecode: create cipher: %w", err)
	}
	gcm, err := cipher.NewGCM(block)
	if err != nil {
		return nil, fmt.Errorf("machinecode: create gcm: %w", err)
	}
	return gcm, nil
}
