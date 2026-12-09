package machine

import (
	"regexp"
	"testing"
)

func TestServerMachineProfile(t *testing.T) {
	profile := ServerMachineProfile()
	if profile.MachineCode == "" {
		t.Fatal("machine code is empty")
	}
	pattern := regexp.MustCompile(`^SUPNET-[0-9A-F]{8}-[0-9A-F]{8}-[0-9A-F]{8}-[0-9A-F]{8}$`)
	if !pattern.MatchString(profile.MachineCode) {
		t.Fatalf("unexpected machine code format: %s", profile.MachineCode)
	}
	if profile.Product != "supnet" {
		t.Fatalf("unexpected product: %s", profile.Product)
	}
	if ServerMachineProfile().MachineCode != profile.MachineCode {
		t.Fatal("machine code is not stable within the process")
	}
}
