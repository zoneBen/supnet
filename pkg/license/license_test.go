package license

import (
	"context"
	"os"
	"path/filepath"
	"testing"
)

// Development key from github.com/zoneBen/Sigil examples/keys (public test
// material, never for production).
const devKey = "3945208f7b2144b13f36e38ac6d39f95889393692860b51a42fb81ef4df7c5b8"

const devPub = "0409f9df311e5421a150dd7d161e4bc5c672179fad1833fc076bb08ff356f35020ccea490ce26775a52dc6ea718cc1aa600aed05fbf35e084a6632f6072da9ad13"

func TestDevKeyIdentity(t *testing.T) {
	pub, err := PublicKeyHex(devKey)
	if err != nil {
		t.Fatal(err)
	}
	if pub != devPub {
		t.Fatalf("public key mismatch:\n got %s\nwant %s", pub, devPub)
	}
	id, err := KeyID(devKey)
	if err != nil {
		t.Fatal(err)
	}
	if id != "e6a4f9765fca89e8" {
		t.Fatalf("key id mismatch: got %s", id)
	}
}

func TestIssueVerifyAndStatus(t *testing.T) {
	payload := []byte(`{"fmt":1,"license_id":"TEST-2026-0001","product":"supnet","modules":["supnet"],"not_before":0,"machine":{"mode":"none"},"metadata":{"supnet":{"max_clients":3,"max_proxies":5}}}`)
	lic, err := Issue(payload, devKey)
	if err != nil {
		t.Fatalf("issue: %v", err)
	}

	dir := t.TempDir()
	path := filepath.Join(dir, "test.sigil")
	if err := os.WriteFile(path, lic, 0o600); err != nil {
		t.Fatal(err)
	}

	ctx := context.Background()
	v, err := New(ctx, Config{LicenseFile: path, IssuerPublicKey: devPub})
	if err != nil {
		t.Fatalf("new verifier: %v", err)
	}
	defer v.Close(ctx)

	info, _, err := v.Verify(ctx)
	if err != nil {
		t.Fatalf("verify: %v", err)
	}
	if info.LicenseID != "TEST-2026-0001" {
		t.Fatalf("license id: %q", info.LicenseID)
	}
	if info.MaxClients != 3 || info.MaxProxies != 5 {
		t.Fatalf("limits: clients=%d proxies=%d", info.MaxClients, info.MaxProxies)
	}

	info2, _, err := v.Status(ctx)
	if err != nil {
		t.Fatalf("status: %v", err)
	}
	if info2.LicenseID != info.LicenseID {
		t.Fatalf("status license id mismatch")
	}
}

// TestWasmWithReleaseKey verifies a license through the embedded Sigil Core.
// It requires the issuer key trusted by the released core, supplied via
// environment variables and never committed to the repository:
//
//	SIGIL_TEST_KEY=<private key hex> SIGIL_TEST_PUB=<public key hex> \
//	SIGIL_TEST_ID=<key id hex> go test ./pkg/license/
func TestWasmWithReleaseKey(t *testing.T) {
	key := os.Getenv("SIGIL_TEST_KEY")
	if key == "" {
		t.Skip("SIGIL_TEST_KEY not set; skipping wasm verification")
	}
	if wantPub := os.Getenv("SIGIL_TEST_PUB"); wantPub != "" {
		pub, err := PublicKeyHex(key)
		if err != nil {
			t.Fatal(err)
		}
		if pub != wantPub {
			t.Fatalf("public key mismatch")
		}
	}
	if wantID := os.Getenv("SIGIL_TEST_ID"); wantID != "" {
		id, err := KeyID(key)
		if err != nil {
			t.Fatal(err)
		}
		if id != wantID {
			t.Fatalf("key id mismatch: got %s", id)
		}
	}

	payload := []byte(`{"fmt":1,"license_id":"WASM-2026-0001","product":"supnet","issued_at":0,"not_before":0,"modules":["supnet"],"machine":{"mode":"none"},"metadata":{"supnet":{"max_clients":2,"max_proxies":4}}}`)
	lic, err := Issue(payload, key)
	if err != nil {
		t.Fatalf("issue: %v", err)
	}
	dir := t.TempDir()
	path := filepath.Join(dir, "wasm.sigil")
	if err := os.WriteFile(path, lic, 0o600); err != nil {
		t.Fatal(err)
	}

	ctx := context.Background()
	v, err := New(ctx, Config{LicenseFile: path, UseCore: true})
	if err != nil {
		t.Fatalf("new verifier: %v", err)
	}
	defer v.Close(ctx)

	info, _, err := v.Verify(ctx)
	if err != nil {
		t.Fatalf("wasm verify: %v", err)
	}
	if info.MaxClients != 2 || info.MaxProxies != 4 {
		t.Fatalf("limits: clients=%d proxies=%d", info.MaxClients, info.MaxProxies)
	}
	if _, _, err := v.Status(ctx); err != nil {
		t.Fatalf("wasm status: %v", err)
	}
	if _, err := os.Stat(filepath.Join(dir, "sigil.state")); err != nil {
		t.Fatalf("state file not written: %v", err)
	}
}

func TestInspectBytes(t *testing.T) {
	payload := []byte(`{"fmt":1,"license_id":"TEST-2026-0003","product":"supnet","modules":["supnet"],"not_before":0,"machine":{"mode":"strict","code":"SUPNET-AAAA-BBBB-CCCC-DDDD"},"max_clients":4,"max_proxies":8}`)
	lic, err := Issue(payload, devKey)
	if err != nil {
		t.Fatal(err)
	}
	raw, info, err := InspectBytes(lic)
	if err != nil {
		t.Fatalf("inspect: %v", err)
	}
	if string(raw) != string(payload) {
		t.Fatalf("payload mismatch: %s", raw)
	}
	if info.MachineCode != "SUPNET-AAAA-BBBB-CCCC-DDDD" || info.MachineMode != "strict" {
		t.Fatalf("machine binding: %q %q", info.MachineMode, info.MachineCode)
	}
	if info.MaxClients != 4 || info.MaxProxies != 8 {
		t.Fatalf("limits: %d/%d", info.MaxClients, info.MaxProxies)
	}
}

func TestTamperedLicenseRejected(t *testing.T) {
	payload := []byte(`{"fmt":1,"license_id":"TEST-2026-0002","product":"supnet","modules":["supnet"],"not_before":0,"machine":{"mode":"none"}}`)
	lic, err := Issue(payload, devKey)
	if err != nil {
		t.Fatal(err)
	}
	// Flip a payload byte (position 13 is the first payload byte).
	lic[13] ^= 0x01

	dir := t.TempDir()
	path := filepath.Join(dir, "bad.sigil")
	if err := os.WriteFile(path, lic, 0o600); err != nil {
		t.Fatal(err)
	}
	ctx := context.Background()
	v, err := New(ctx, Config{LicenseFile: path, IssuerPublicKey: devPub})
	if err != nil {
		t.Fatal(err)
	}
	defer v.Close(ctx)
	if _, _, err := v.Verify(ctx); err == nil {
		t.Fatal("expected tampered license to be rejected")
	}
}
