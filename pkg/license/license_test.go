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
