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
	"crypto/rand"
	"encoding/hex"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"strings"

	"github.com/gofrs/flock"
)

type statePaths struct {
	state  string
	anchor string
	secret string
	lock   string
}

func resolvePaths(licenseFile, stateFile, anchorFile, secretFile string) statePaths {
	dir := filepath.Dir(licenseFile)
	if stateFile == "" {
		stateFile = filepath.Join(dir, "sigil.state")
	}
	if anchorFile == "" {
		anchorFile = filepath.Join(dir, "sigil.anchor")
	}
	if secretFile == "" {
		secretFile = filepath.Join(dir, "device.secret")
	}
	return statePaths{
		state:  stateFile,
		anchor: anchorFile,
		secret: secretFile,
		lock:   stateFile + ".lock",
	}
}

func lockState(paths statePaths) (*flock.Flock, error) {
	if err := os.MkdirAll(filepath.Dir(paths.lock), 0o755); err != nil {
		return nil, fmt.Errorf("license: create lock directory: %w", err)
	}
	fileLock := flock.New(paths.lock)
	if err := fileLock.Lock(); err != nil {
		return nil, fmt.Errorf("license: lock %s: %w", paths.lock, err)
	}
	return fileLock, nil
}

// readHexFile returns the file contents as hex, or nil when absent.
func readHexFile(path string) (*string, error) {
	data, err := os.ReadFile(path)
	if errors.Is(err, os.ErrNotExist) {
		return nil, nil
	}
	if err != nil {
		return nil, fmt.Errorf("license: read %s: %w", path, err)
	}
	value := hex.EncodeToString(data)
	return &value, nil
}

func writeHexAtomic(path, value string) error {
	data, err := hex.DecodeString(value)
	if err != nil {
		return fmt.Errorf("license: decode %s: %w", path, err)
	}
	dir := filepath.Dir(path)
	if err := os.MkdirAll(dir, 0o755); err != nil {
		return fmt.Errorf("license: create state directory: %w", err)
	}
	tmp, err := os.CreateTemp(dir, filepath.Base(path)+".tmp-*")
	if err != nil {
		return fmt.Errorf("license: create temp state: %w", err)
	}
	tmpName := tmp.Name()
	defer os.Remove(tmpName)

	if _, err := tmp.Write(data); err != nil {
		_ = tmp.Close()
		return fmt.Errorf("license: write temp state: %w", err)
	}
	if err := tmp.Sync(); err != nil {
		_ = tmp.Close()
		return fmt.Errorf("license: fsync temp state: %w", err)
	}
	if err := tmp.Close(); err != nil {
		return fmt.Errorf("license: close temp state: %w", err)
	}
	if err := os.Rename(tmpName, path); err != nil {
		if removeErr := os.Remove(path); removeErr != nil && !errors.Is(removeErr, os.ErrNotExist) {
			return fmt.Errorf("license: replace %s: %w", path, removeErr)
		}
		if err := os.Rename(tmpName, path); err != nil {
			return fmt.Errorf("license: rename state into place: %w", err)
		}
	}
	return nil
}

// ensureSecret loads the per-device secret or creates a new 32-byte one.
func ensureSecret(path string) ([]byte, error) {
	data, err := os.ReadFile(path)
	if err == nil {
		return decodeSecret(data, path)
	}
	if !errors.Is(err, os.ErrNotExist) {
		return nil, fmt.Errorf("license: read device secret: %w", err)
	}
	if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
		return nil, fmt.Errorf("license: create secret directory: %w", err)
	}
	secret := make([]byte, 32)
	if _, err := rand.Read(secret); err != nil {
		return nil, fmt.Errorf("license: generate device secret: %w", err)
	}
	file, err := os.OpenFile(path, os.O_WRONLY|os.O_CREATE|os.O_EXCL, 0o600)
	if errors.Is(err, os.ErrExist) {
		data, readErr := os.ReadFile(path)
		if readErr != nil {
			return nil, fmt.Errorf("license: read concurrently created secret: %w", readErr)
		}
		return decodeSecret(data, path)
	}
	if err != nil {
		return nil, fmt.Errorf("license: create device secret: %w", err)
	}
	defer file.Close()
	if _, err := file.WriteString(hex.EncodeToString(secret) + "\n"); err != nil {
		return nil, fmt.Errorf("license: write device secret: %w", err)
	}
	if err := file.Sync(); err != nil {
		return nil, fmt.Errorf("license: fsync device secret: %w", err)
	}
	return secret, nil
}

func decodeSecret(data []byte, path string) ([]byte, error) {
	decoded, err := hex.DecodeString(strings.TrimSpace(string(data)))
	if err != nil || len(decoded) != 32 {
		return nil, fmt.Errorf("license: %s must contain 64 hex characters (32 bytes)", path)
	}
	return decoded, nil
}
