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

// Command supnet-license-issuer is a vendor-side, offline license issuer for
// supnets. It follows the workflow of the StockForge license-issuer but keeps
// SM2 signing in Go so signatures are byte-compatible with the server verifier.
//
// Run it, open the local UI, load an issuer private key, and issue machine-bound
// .sigil licenses for supnets customers.
package main

import (
	"embed"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"errors"
	"flag"
	"fmt"
	"io"
	"io/fs"
	"log"
	"net"
	"net/http"
	"net/url"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"sort"
	"strings"
	"sync"
	"time"

	"supnet/pkg/license"
	"supnet/pkg/machinecode"
)

//go:embed web
var webFS embed.FS

const (
	defaultAddr = "127.0.0.1:8787"
	productName = "supnet"
)

type app struct {
	mu         sync.Mutex
	dataPath   string
	records    []*Record
	serverKey  string
	machineKey string
}

func main() {
	addr := flag.String("addr", defaultAddr, "local listen address")
	dataPath := flag.String("data", "", "records JSON path (default: user config dir)")
	keyFile := flag.String("key-file", "", "issuer private key file (64 hex characters)")
	machineKey := flag.String("machine-key", "", "machine code file encryption key; must match supnets machineCodeKey")
	openBrowser := flag.Bool("open", true, "open the local UI in a browser")
	flag.Parse()

	key := strings.TrimSpace(os.Getenv("SUPNET_ISSUER_KEY"))
	if *keyFile != "" {
		data, err := os.ReadFile(*keyFile)
		if err != nil {
			log.Fatalf("read key file: %v", err)
		}
		key = strings.TrimSpace(string(data))
	}
	if key != "" {
		if _, err := license.PublicKeyHex(key); err != nil {
			log.Fatalf("invalid issuer key: %v", err)
		}
	}

	machineSecret := strings.TrimSpace(*machineKey)
	if machineSecret == "" {
		machineSecret = strings.TrimSpace(os.Getenv("SUPNET_MACHINE_KEY"))
	}

	path, err := resolveDataPath(*dataPath)
	if err != nil {
		log.Fatalf("resolve data path: %v", err)
	}
	a := &app{dataPath: path, serverKey: key, machineKey: machineSecret}
	if err := a.load(); err != nil {
		log.Fatalf("load records: %v", err)
	}

	mux := http.NewServeMux()
	sub, err := fs.Sub(webFS, "web")
	if err != nil {
		log.Fatalf("load embedded web assets: %v", err)
	}
	mux.Handle("/", http.FileServer(http.FS(sub)))
	mux.HandleFunc("/api/key", a.handleKey)
	mux.HandleFunc("/api/issue", a.handleIssue)
	mux.HandleFunc("/api/verify", a.handleVerify)
	mux.HandleFunc("/api/machine/decode", a.handleMachineDecode)
	mux.HandleFunc("/api/records", a.handleRecords)
	mux.HandleFunc("/api/records/", a.handleRecord)

	server := &http.Server{
		Addr:              *addr,
		Handler:           noStore(mux),
		ReadHeaderTimeout: 10 * time.Second,
		ReadTimeout:       30 * time.Second,
		WriteTimeout:      30 * time.Second,
		IdleTimeout:       60 * time.Second,
		MaxHeaderBytes:    1 << 20,
	}

	ln, err := net.Listen("tcp", *addr)
	if err != nil {
		log.Fatalf("listen on %s: %v", *addr, err)
	}
	url := "http://" + ln.Addr().String()
	log.Printf("SupNet license issuer listening on %s", url)
	if a.serverKey != "" {
		if id, err := license.KeyID(a.serverKey); err == nil {
			log.Printf("issuer key id: %s", id)
		}
	} else {
		log.Printf("no issuer key loaded; enter one in the UI or pass -key-file")
	}
	if *openBrowser {
		go openURL(url)
	}
	if err := server.Serve(ln); err != nil && !errors.Is(err, http.ErrServerClosed) {
		log.Fatal(err)
	}
}

func noStore(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "no-store")
		w.Header().Set("X-Content-Type-Options", "nosniff")
		w.Header().Set("X-Frame-Options", "DENY")
		w.Header().Set("Referrer-Policy", "no-referrer")
		// Reject cross-site writes so a random web page cannot drive the local
		// issuer while it holds a signing key.
		if r.Method != http.MethodGet && r.Method != http.MethodHead {
			if site := r.Header.Get("Sec-Fetch-Site"); site != "" && site != "same-origin" && site != "none" {
				http.Error(w, "forbidden origin", http.StatusForbidden)
				return
			}
			if origin := r.Header.Get("Origin"); origin != "" {
				parsed, err := url.Parse(origin)
				if err != nil || parsed.Host != r.Host {
					http.Error(w, "forbidden origin", http.StatusForbidden)
					return
				}
			}
		}
		next.ServeHTTP(w, r)
	})
}

func resolveDataPath(explicit string) (string, error) {
	if explicit != "" {
		return explicit, nil
	}
	dir, err := os.UserConfigDir()
	if err != nil {
		return "supnet-issuer-data.json", nil
	}
	return filepath.Join(dir, "supnet-license-issuer", "records.json"), nil
}

func (a *app) load() error {
	a.mu.Lock()
	defer a.mu.Unlock()
	data, err := os.ReadFile(a.dataPath)
	if errors.Is(err, os.ErrNotExist) {
		return nil
	}
	if err != nil {
		return err
	}
	var stored struct {
		Records []*Record `json:"records"`
	}
	if err := json.Unmarshal(data, &stored); err != nil {
		return fmt.Errorf("parse %s: %w", a.dataPath, err)
	}
	a.records = stored.Records
	return nil
}

func (a *app) saveLocked() error {
	if err := os.MkdirAll(filepath.Dir(a.dataPath), 0o755); err != nil {
		return err
	}
	payload, err := json.MarshalIndent(map[string]interface{}{"records": a.records}, "", "  ")
	if err != nil {
		return err
	}
	tmp := a.dataPath + ".tmp"
	if err := os.WriteFile(tmp, payload, 0o600); err != nil {
		return err
	}
	if err := os.Rename(tmp, a.dataPath); err != nil {
		// Windows cannot replace an existing file with Rename.
		if removeErr := os.Remove(a.dataPath); removeErr != nil && !errors.Is(removeErr, os.ErrNotExist) {
			return err
		}
		if retryErr := os.Rename(tmp, a.dataPath); retryErr != nil {
			return retryErr
		}
	}
	return nil
}

// Record is one issued license kept for the vendor's local ledger.
type Record struct {
	LicenseID   string `json:"licenseId"`
	Customer    string `json:"customer"`
	Contact     string `json:"contact"`
	Email       string `json:"email"`
	Note        string `json:"note"`
	MachineCode string `json:"machineCode"`
	MaxClients  int    `json:"maxClients"`
	MaxProxies  int    `json:"maxProxies"`
	NotBefore   int64  `json:"notBefore"`
	ExpiresAt   int64  `json:"expiresAt"`
	IssuedAt    int64  `json:"issuedAt"`
	KeyID       string `json:"keyId"`
	PublicKey   string `json:"publicKey"`
	FileName    string `json:"fileName"`
	License     string `json:"license"` // base64 .sigil
}

type keyResponse struct {
	PublicKey string `json:"publicKey,omitempty"`
	KeyID     string `json:"keyId,omitempty"`
	Source    string `json:"source,omitempty"`
}

func (a *app) handleKey(w http.ResponseWriter, r *http.Request) {
	if r.Method == http.MethodGet {
		key := a.key()
		if key == "" {
			writeJSON(w, http.StatusOK, keyResponse{})
			return
		}
		resp, err := describeKey(key)
		if err != nil {
			writeError(w, http.StatusInternalServerError, err)
			return
		}
		resp.Source = "server"
		writeJSON(w, http.StatusOK, resp)
		return
	}
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var req struct {
		PrivateKey string `json:"privateKey"`
	}
	if err := json.NewDecoder(io.LimitReader(r.Body, 1<<20)).Decode(&req); err != nil {
		writeError(w, http.StatusBadRequest, errors.New("无效的请求参数"))
		return
	}
	key := strings.TrimSpace(req.PrivateKey)
	if key == "" {
		writeError(w, http.StatusBadRequest, errors.New("私钥不能为空"))
		return
	}
	resp, err := describeKey(key)
	if err != nil {
		writeError(w, http.StatusBadRequest, err)
		return
	}
	resp.Source = "session"
	writeJSON(w, http.StatusOK, resp)
}

func describeKey(privateKey string) (keyResponse, error) {
	publicKey, err := license.PublicKeyHex(privateKey)
	if err != nil {
		return keyResponse{}, err
	}
	keyID, err := license.KeyID(privateKey)
	if err != nil {
		return keyResponse{}, err
	}
	return keyResponse{PublicKey: publicKey, KeyID: keyID}, nil
}

func (a *app) key() string {
	a.mu.Lock()
	defer a.mu.Unlock()
	return a.serverKey
}

// handleMachineDecode decrypts an exported .supm file. Legacy plain JSON and
// bare machine codes are accepted too.
// POST /api/machine/decode
func (a *app) handleMachineDecode(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var req struct {
		Data string `json:"data"` // base64
	}
	if err := json.NewDecoder(io.LimitReader(r.Body, 2<<20)).Decode(&req); err != nil {
		writeError(w, http.StatusBadRequest, errors.New("无效的请求参数"))
		return
	}
	raw, err := decodeBase64(req.Data)
	if err != nil {
		writeError(w, http.StatusBadRequest, err)
		return
	}
	file, err := machinecode.Decode(raw, a.machineKey)
	if err != nil {
		writeError(w, http.StatusBadRequest, err)
		return
	}
	writeJSON(w, http.StatusOK, map[string]interface{}{
		"machineCode": file.MachineCode,
		"profile":     file,
	})
}

type issueRequest struct {
	PrivateKey  string   `json:"privateKey"`
	LicenseID   string   `json:"licenseId"`
	Customer    string   `json:"customer"`
	Contact     string   `json:"contact"`
	Email       string   `json:"email"`
	Note        string   `json:"note"`
	MaxClients  int      `json:"maxClients"`
	MaxProxies  int      `json:"maxProxies"`
	NotBefore   int64    `json:"notBefore"`
	ExpiresAt   int64    `json:"expiresAt"`
	MachineCode string   `json:"machineCode"`
	Modules     []string `json:"modules"`
}

type issueResponse struct {
	LicenseID string          `json:"licenseId"`
	FileName  string          `json:"fileName"`
	License   string          `json:"license"` // base64
	Payload   json.RawMessage `json:"payload"`
	KeyID     string          `json:"keyId"`
	PublicKey string          `json:"publicKey"`
	Record    *Record         `json:"record"`
}

// licensePayload mirrors the fields understood by supnets. Field order is
// stable because the exact JSON bytes are signed.
type licensePayload struct {
	Fmt        int            `json:"fmt"`
	LicenseID  string         `json:"license_id"`
	Product    string         `json:"product"`
	IssuedAt   int64          `json:"issued_at"`
	NotBefore  int64          `json:"not_before"`
	ExpiresAt  int64          `json:"expires_at,omitempty"`
	Modules    []string       `json:"modules"`
	Machine    machineBinding `json:"machine"`
	MaxClients int            `json:"max_clients,omitempty"`
	MaxProxies int            `json:"max_proxies,omitempty"`
	Metadata   map[string]any `json:"metadata,omitempty"`
}

type machineBinding struct {
	Mode string `json:"mode"`
	Code string `json:"code,omitempty"`
}

func (a *app) handleIssue(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var req issueRequest
	if err := json.NewDecoder(io.LimitReader(r.Body, 1<<20)).Decode(&req); err != nil {
		writeError(w, http.StatusBadRequest, errors.New("无效的请求参数"))
		return
	}
	key := strings.TrimSpace(req.PrivateKey)
	if key == "" {
		key = a.key()
	}
	if key == "" {
		writeError(w, http.StatusBadRequest, errors.New("请先加载签发私钥"))
		return
	}
	if err := validateIssue(&req); err != nil {
		writeError(w, http.StatusBadRequest, err)
		return
	}
	now := time.Now().Unix()
	if req.NotBefore == 0 {
		req.NotBefore = now
	}
	if req.ExpiresAt > 0 && req.ExpiresAt <= req.NotBefore {
		writeError(w, http.StatusBadRequest, errors.New("到期时间必须晚于生效时间"))
		return
	}
	modules := req.Modules
	if len(modules) == 0 {
		modules = []string{productName}
	}
	binding := machineBinding{Mode: "none"}
	if code := strings.TrimSpace(req.MachineCode); code != "" {
		binding = machineBinding{Mode: "strict", Code: code}
	}
	metadata := map[string]any{
		"supnet": map[string]int{
			"max_clients": req.MaxClients,
			"max_proxies": req.MaxProxies,
		},
	}
	for key, value := range map[string]string{
		"customer": req.Customer,
		"contact":  req.Contact,
		"email":    req.Email,
		"note":     req.Note,
	} {
		if strings.TrimSpace(value) != "" {
			metadata[key] = value
		}
	}
	payload := licensePayload{
		Fmt:        1,
		LicenseID:  strings.TrimSpace(req.LicenseID),
		Product:    productName,
		IssuedAt:   now,
		NotBefore:  req.NotBefore,
		ExpiresAt:  req.ExpiresAt,
		Modules:    modules,
		Machine:    binding,
		MaxClients: req.MaxClients,
		MaxProxies: req.MaxProxies,
		Metadata:   metadata,
	}
	payloadJSON, err := json.Marshal(payload)
	if err != nil {
		writeError(w, http.StatusInternalServerError, err)
		return
	}
	signed, err := license.Issue(payloadJSON, key)
	if err != nil {
		writeError(w, http.StatusBadRequest, err)
		return
	}
	publicKey, err := license.PublicKeyHex(key)
	if err != nil {
		writeError(w, http.StatusInternalServerError, err)
		return
	}
	keyID, err := license.KeyID(key)
	if err != nil {
		writeError(w, http.StatusInternalServerError, err)
		return
	}
	record := &Record{
		LicenseID:   payload.LicenseID,
		Customer:    req.Customer,
		Contact:     req.Contact,
		Email:       req.Email,
		Note:        req.Note,
		MachineCode: binding.Code,
		MaxClients:  req.MaxClients,
		MaxProxies:  req.MaxProxies,
		NotBefore:   req.NotBefore,
		ExpiresAt:   req.ExpiresAt,
		IssuedAt:    now,
		KeyID:       keyID,
		PublicKey:   publicKey,
		FileName:    safeFileName(payload.LicenseID, req.Customer, now) + ".sigil",
		License:     base64.StdEncoding.EncodeToString(signed),
	}
	a.mu.Lock()
	for _, existing := range a.records {
		if existing.LicenseID == record.LicenseID {
			a.mu.Unlock()
			writeError(w, http.StatusConflict, errors.New("许可证 ID 已存在，请重新生成"))
			return
		}
	}
	a.records = append([]*Record{record}, a.records...)
	err = a.saveLocked()
	a.mu.Unlock()
	if err != nil {
		writeError(w, http.StatusInternalServerError, fmt.Errorf("保存签发记录失败: %w", err))
		return
	}
	writeJSON(w, http.StatusOK, issueResponse{
		LicenseID: payload.LicenseID,
		FileName:  record.FileName,
		License:   record.License,
		Payload:   payloadJSON,
		KeyID:     keyID,
		PublicKey: publicKey,
		Record:    record,
	})
}

func validateIssue(req *issueRequest) error {
	req.LicenseID = strings.TrimSpace(req.LicenseID)
	req.MachineCode = strings.TrimSpace(req.MachineCode)
	if req.LicenseID == "" {
		return errors.New("许可证 ID 不能为空")
	}
	if len(req.LicenseID) > 128 {
		return errors.New("许可证 ID 过长")
	}
	if req.MaxClients < 0 || req.MaxProxies < 0 {
		return errors.New("额度不能为负数")
	}
	if req.MaxClients > 1_000_000 || req.MaxProxies > 1_000_000 {
		return errors.New("额度超出允许范围")
	}
	if len(req.MachineCode) > 160 {
		return errors.New("机器码格式不正确")
	}
	return nil
}

type verifyRequest struct {
	License    string `json:"license"` // base64 or hex
	PublicKey  string `json:"publicKey"`
	PrivateKey string `json:"privateKey"`
}

func (a *app) handleVerify(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var req verifyRequest
	if err := json.NewDecoder(io.LimitReader(r.Body, 2<<20)).Decode(&req); err != nil {
		writeError(w, http.StatusBadRequest, errors.New("无效的请求参数"))
		return
	}
	raw, err := decodeLicense(req.License)
	if err != nil {
		writeError(w, http.StatusBadRequest, err)
		return
	}
	publicKey := strings.TrimSpace(req.PublicKey)
	if publicKey == "" && req.PrivateKey != "" {
		publicKey, err = license.PublicKeyHex(strings.TrimSpace(req.PrivateKey))
		if err != nil {
			writeError(w, http.StatusBadRequest, err)
			return
		}
	}
	if publicKey == "" {
		key := a.key()
		if key != "" {
			publicKey, _ = license.PublicKeyHex(key)
		}
	}
	payloadJSON, info, inspectErr := license.InspectBytes(raw)
	result := map[string]interface{}{
		"payload":   json.RawMessage(payloadJSON),
		"info":      info,
		"valid":     false,
		"error":     "",
		"publicKey": publicKey,
	}
	if inspectErr != nil {
		result["error"] = inspectErr.Error()
		writeJSON(w, http.StatusOK, result)
		return
	}
	if publicKey == "" {
		result["error"] = "未提供签发公钥"
		writeJSON(w, http.StatusOK, result)
		return
	}
	if _, err := license.VerifyBytes(raw, publicKey); err != nil {
		result["error"] = err.Error()
		writeJSON(w, http.StatusOK, result)
		return
	}
	result["valid"] = true
	writeJSON(w, http.StatusOK, result)
}

func (a *app) handleRecords(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	a.mu.Lock()
	list := append([]*Record(nil), a.records...)
	a.mu.Unlock()
	sort.SliceStable(list, func(i, j int) bool { return list[i].IssuedAt > list[j].IssuedAt })
	writeJSON(w, http.StatusOK, map[string]interface{}{"records": list})
}

func (a *app) handleRecord(w http.ResponseWriter, r *http.Request) {
	parts := strings.Split(strings.TrimPrefix(r.URL.Path, "/api/records/"), "/")
	if len(parts) == 0 || parts[0] == "" {
		http.NotFound(w, r)
		return
	}
	id := parts[0]
	switch {
	case r.Method == http.MethodDelete && len(parts) == 1:
		a.mu.Lock()
		next := a.records[:0]
		found := false
		for _, record := range a.records {
			if record.LicenseID == id {
				found = true
				continue
			}
			next = append(next, record)
		}
		a.records = next
		err := a.saveLocked()
		a.mu.Unlock()
		if err != nil {
			writeError(w, http.StatusInternalServerError, err)
			return
		}
		if !found {
			http.NotFound(w, r)
			return
		}
		writeJSON(w, http.StatusOK, map[string]interface{}{"ok": true})
	case r.Method == http.MethodGet && len(parts) == 2 && parts[1] == "download":
		a.mu.Lock()
		var found *Record
		for _, record := range a.records {
			if record.LicenseID == id {
				found = record
				break
			}
		}
		a.mu.Unlock()
		if found == nil {
			http.NotFound(w, r)
			return
		}
		raw, err := base64.StdEncoding.DecodeString(found.License)
		if err != nil {
			writeError(w, http.StatusInternalServerError, err)
			return
		}
		w.Header().Set("Content-Type", "application/octet-stream")
		w.Header().Set("Content-Disposition", fmt.Sprintf("attachment; filename=%q", found.FileName))
		_, _ = w.Write(raw)
	default:
		http.NotFound(w, r)
	}
}

func decodeBase64(value string) ([]byte, error) {
	value = strings.TrimSpace(value)
	if value == "" {
		return nil, errors.New("内容为空")
	}
	if raw, err := base64.StdEncoding.DecodeString(value); err == nil {
		return raw, nil
	}
	if raw, err := base64.RawStdEncoding.DecodeString(value); err == nil {
		return raw, nil
	}
	return nil, errors.New("内容需为 base64 编码")
}

func decodeLicense(value string) ([]byte, error) {
	value = strings.TrimSpace(value)
	if value == "" {
		return nil, errors.New("内容为空")
	}
	if raw, err := base64.StdEncoding.DecodeString(value); err == nil {
		return raw, nil
	}
	if raw, err := base64.RawStdEncoding.DecodeString(value); err == nil {
		return raw, nil
	}
	if raw, err := hex.DecodeString(value); err == nil {
		return raw, nil
	}
	return nil, errors.New("内容需为 base64 或 hex 编码")
}

func safeFileName(licenseID, customer string, issuedAt int64) string {
	base := licenseID
	if customer != "" {
		base = customer + "-" + licenseID
	}
	var b strings.Builder
	for _, r := range base {
		switch {
		case r >= 'a' && r <= 'z', r >= 'A' && r <= 'Z', r >= '0' && r <= '9':
			b.WriteRune(r)
		case r == '-', r == '_', r == '.':
			b.WriteRune(r)
		default:
			if r > 127 {
				b.WriteRune(r)
			} else {
				b.WriteRune('-')
			}
		}
	}
	name := strings.Trim(b.String(), "-._")
	if name == "" {
		name = "supnet-license"
	}
	if len(name) > 80 {
		name = name[:80]
	}
	return fmt.Sprintf("%s-%s", name, time.Unix(issuedAt, 0).Format("20060102"))
}

func writeJSON(w http.ResponseWriter, code int, data interface{}) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(code)
	_ = json.NewEncoder(w).Encode(data)
}

func writeError(w http.ResponseWriter, code int, err error) {
	writeJSON(w, code, map[string]interface{}{"error": err.Error()})
}

func openURL(url string) {
	var cmd *exec.Cmd
	switch runtime.GOOS {
	case "darwin":
		cmd = exec.Command("open", url)
	case "windows":
		cmd = exec.Command("rundll32", "url.dll,FileProtocolHandler", url)
	default:
		cmd = exec.Command("xdg-open", url)
	}
	_ = cmd.Start()
}
