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

// Package download implements the built-in file download engine used by
// supnetc when the server issues a download command.
package download

import (
	"context"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"strings"
	"time"
)

// Options configures a download.
type Options struct {
	URL      string
	SavePath string
	// SHA256 is the expected lowercase or uppercase hex digest. Empty disables
	// verification.
	SHA256 string
	// Progress is called periodically with bytes received and the total size
	// (which is -1 when unknown).
	Progress func(received, total int64)
}

// Result is the outcome of a successful download.
type Result struct {
	Size   int64
	SHA256 string
}

// Run downloads the URL to SavePath atomically. The file is written to a
// temporary ".part" file and renamed only after a successful, verified
// transfer.
func Run(ctx context.Context, opt Options) (Result, error) {
	u, err := url.Parse(opt.URL)
	if err != nil || (u.Scheme != "http" && u.Scheme != "https") {
		return Result{}, fmt.Errorf("download: only http/https URLs are supported")
	}
	if strings.TrimSpace(opt.SavePath) == "" {
		return Result{}, fmt.Errorf("download: save path is required")
	}

	if err := os.MkdirAll(filepath.Dir(opt.SavePath), 0o755); err != nil {
		return Result{}, fmt.Errorf("download: create directory: %w", err)
	}

	tmp := opt.SavePath + ".part"
	out, err := os.OpenFile(tmp, os.O_CREATE|os.O_WRONLY|os.O_TRUNC, 0o644)
	if err != nil {
		return Result{}, fmt.Errorf("download: open temp file: %w", err)
	}
	cleanup := true
	defer func() {
		_ = out.Close()
		if cleanup {
			_ = os.Remove(tmp)
		}
	}()

	req, err := http.NewRequestWithContext(ctx, http.MethodGet, opt.URL, nil)
	if err != nil {
		return Result{}, fmt.Errorf("download: build request: %w", err)
	}
	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		return Result{}, fmt.Errorf("download: request failed: %w", err)
	}
	defer resp.Body.Close()
	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		return Result{}, fmt.Errorf("download: unexpected status %s", resp.Status)
	}

	total := resp.ContentLength
	hasher := sha256.New()
	pw := &progressWriter{
		w:     io.MultiWriter(out, hasher),
		total: total,
		cb:    opt.Progress,
	}
	size, err := io.Copy(pw, resp.Body)
	if err != nil {
		return Result{}, fmt.Errorf("download: transfer failed: %w", err)
	}
	if err := out.Sync(); err != nil {
		return Result{}, fmt.Errorf("download: flush failed: %w", err)
	}
	if err := out.Close(); err != nil {
		return Result{}, fmt.Errorf("download: close failed: %w", err)
	}

	sum := hex.EncodeToString(hasher.Sum(nil))
	if opt.SHA256 != "" && !strings.EqualFold(sum, strings.TrimSpace(opt.SHA256)) {
		return Result{}, fmt.Errorf("download: sha256 mismatch (got %s)", sum)
	}
	if err := os.Rename(tmp, opt.SavePath); err != nil {
		return Result{}, fmt.Errorf("download: finalize: %w", err)
	}
	cleanup = false
	if opt.Progress != nil {
		opt.Progress(size, size)
	}
	return Result{Size: size, SHA256: sum}, nil
}

type progressWriter struct {
	w       io.Writer
	total   int64
	written int64
	last    time.Time
	cb      func(received, total int64)
}

func (p *progressWriter) Write(b []byte) (int, error) {
	n, err := p.w.Write(b)
	p.written += int64(n)
	if p.cb != nil {
		now := time.Now()
		if now.Sub(p.last) >= 300*time.Millisecond {
			p.last = now
			p.cb(p.written, p.total)
		}
	}
	return n, err
}
