package machinecode

import (
	"bytes"
	"encoding/json"
	"testing"
)

func sampleFile() *File {
	return &File{
		Product:     "supnet",
		Format:      1,
		MachineCode: "SUPNET-AAAA-BBBB-CCCC-DDDD",
		Hostname:    "relay-01",
		OS:          "linux",
		Arch:        "amd64",
		ExportedAt:  123,
	}
}

func TestSealOpenRoundTrip(t *testing.T) {
	sealed, err := Seal(sampleFile(), "deployment-secret")
	if err != nil {
		t.Fatal(err)
	}
	if bytes.Contains(sealed, []byte("SUPNET-AAAA")) {
		t.Fatal("sealed file exposes the machine code")
	}
	if bytes.HasPrefix(bytes.TrimSpace(sealed), []byte("{")) {
		t.Fatal("sealed file is plain JSON")
	}
	opened, err := Open(sealed, "deployment-secret")
	if err != nil {
		t.Fatal(err)
	}
	if opened.MachineCode != "SUPNET-AAAA-BBBB-CCCC-DDDD" || opened.Hostname != "relay-01" {
		t.Fatalf("unexpected payload: %+v", opened)
	}
}

func TestOpenWrongSecret(t *testing.T) {
	sealed, err := Seal(sampleFile(), "right")
	if err != nil {
		t.Fatal(err)
	}
	if _, err := Open(sealed, "wrong"); err == nil {
		t.Fatal("expected wrong secret to fail")
	}
}

func TestOpenTampered(t *testing.T) {
	sealed, err := Seal(sampleFile(), "")
	if err != nil {
		t.Fatal(err)
	}
	sealed[len(sealed)-1] ^= 0x01
	if _, err := Open(sealed, ""); err == nil {
		t.Fatal("expected tampered file to fail")
	}
}

func TestDecodeLegacyFormats(t *testing.T) {
	plain, _ := json.Marshal(sampleFile())
	file, err := Decode(plain, "")
	if err != nil {
		t.Fatal(err)
	}
	if file.MachineCode != "SUPNET-AAAA-BBBB-CCCC-DDDD" {
		t.Fatalf("plain json: %+v", file)
	}

	file, err = Decode([]byte("  SUPNET-1111-2222-3333-4444\n"), "")
	if err != nil {
		t.Fatal(err)
	}
	if file.MachineCode != "SUPNET-1111-2222-3333-4444" {
		t.Fatalf("bare code: %+v", file)
	}
}
