package server

import (
	"testing"

	"supnet/pkg/license"
	"supnet/pkg/util/machine"
)

func TestCheckLicenseMachine(t *testing.T) {
	current := machine.GenerateServerMachineCode()
	if current == "" {
		t.Fatal("machine code is empty")
	}

	if err := checkLicenseMachine(&license.Info{MachineMode: "strict", MachineCode: current}); err != nil {
		t.Fatalf("matching machine code rejected: %v", err)
	}
	if err := checkLicenseMachine(&license.Info{MachineMode: "none"}); err != nil {
		t.Fatalf("unbound license rejected: %v", err)
	}
	if err := checkLicenseMachine(&license.Info{MachineMode: "strict"}); err == nil {
		t.Fatal("strict license without machine code should be rejected")
	}
	if err := checkLicenseMachine(&license.Info{MachineCode: "SUPNET-0000-0000-0000-0000"}); err == nil {
		t.Fatal("mismatched machine code should be rejected")
	}
}
