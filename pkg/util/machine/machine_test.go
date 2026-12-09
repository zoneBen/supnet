package machine

import (
	"os"
	"path/filepath"
	"strings"
	"testing"
)

// isolateMachineIDFile keeps tests away from the real user home directory.
func isolateMachineIDFile(t *testing.T) {
	t.Helper()
	t.Setenv(MachineIDEnvVar, filepath.Join(t.TempDir(), machineIDFileName))
}

func TestGenerateMachineCode(t *testing.T) {
	isolateMachineIDFile(t)
	// Clean up any existing persisted machine code
	cleanupTestMachineID(t)
	defer cleanupTestMachineID(t)

	code1 := GenerateMachineCode()
	if len(code1) != 32 {
		t.Errorf("Expected machine code length 32, got %d", len(code1))
	}

	// Verify it's a valid hex string
	for _, c := range code1 {
		if !((c >= '0' && c <= '9') || (c >= 'a' && c <= 'f')) {
			t.Errorf("Machine code contains invalid hex character: %c", c)
		}
	}

	// 第二次调用应该返回缓存的相同结果
	code2 := GenerateMachineCode()
	if code1 != code2 {
		t.Errorf("Expected same machine code for second call, got different")
	}
}

func TestMachineCodePersistence(t *testing.T) {
	isolateMachineIDFile(t)
	// Clean up any existing persisted machine code
	cleanupTestMachineID(t)
	defer cleanupTestMachineID(t)

	// Generate first machine code
	code1 := GenerateMachineCode()

	// Clear cache to simulate restart
	cachedMachineCode = ""

	// Generate again - should load from persisted file
	code2 := GenerateMachineCode()

	if code1 != code2 {
		t.Errorf("Expected persisted machine code to be loaded, got different code")
	}

	// Verify file exists
	filePath, err := getMachineIDFilePath()
	if err != nil {
		t.Fatalf("Failed to get machine ID file path: %v", err)
	}

	if _, err := os.Stat(filePath); os.IsNotExist(err) {
		t.Errorf("Machine ID file was not created")
	}
}

func TestGetPhysicalMACAddresses(t *testing.T) {
	macAddrs := getPhysicalMACAddresses()

	// Should have at least one physical interface in most systems
	if len(macAddrs) == 0 {
		t.Log("Warning: No physical MAC addresses found (may be running in container)")
	}

	// Verify MAC addresses are sorted
	for i := 1; i < len(macAddrs); i++ {
		if macAddrs[i-1] > macAddrs[i] {
			t.Errorf("MAC addresses are not sorted: %v", macAddrs)
		}
	}

	// Verify no virtual interfaces are included
	virtualPrefixes := []string{"veth", "docker", "br-", "vmnet", "vbox", "virbr", "tun", "tap"}
	for _, mac := range macAddrs {
		lowerMAC := strings.ToLower(mac)
		for _, prefix := range virtualPrefixes {
			if strings.HasPrefix(lowerMAC, prefix) {
				t.Errorf("Virtual interface MAC address found: %s", mac)
			}
		}
	}
}

func TestLoadPersistedMachineCode(t *testing.T) {
	isolateMachineIDFile(t)
	cleanupTestMachineID(t)
	defer cleanupTestMachineID(t)

	// Test loading when file doesn't exist
	code, err := loadPersistedMachineCode()
	if err == nil {
		t.Errorf("Expected error when loading non-existent file, got code: %s", code)
	}

	// Test loading valid machine code
	testCode := "0123456789abcdef0123456789abcdef"
	filePath, _ := getMachineIDFilePath()
	err = os.WriteFile(filePath, []byte(testCode), 0600)
	if err != nil {
		t.Fatalf("Failed to write test file: %v", err)
	}

	code, err = loadPersistedMachineCode()
	if err != nil {
		t.Errorf("Failed to load persisted machine code: %v", err)
	}
	if code != testCode {
		t.Errorf("Expected code %s, got %s", testCode, code)
	}

	// Test loading invalid machine code (wrong length)
	err = os.WriteFile(filePath, []byte("short"), 0600)
	if err != nil {
		t.Fatalf("Failed to write test file: %v", err)
	}
	code, err = loadPersistedMachineCode()
	if err == nil {
		t.Errorf("Expected error for invalid machine code length, got code: %s", code)
	}

	// Test loading invalid machine code (non-hex)
	err = os.WriteFile(filePath, []byte("gggggggggggggggggggggggggggggggg"), 0600)
	if err != nil {
		t.Fatalf("Failed to write test file: %v", err)
	}
	code, err = loadPersistedMachineCode()
	if err == nil {
		t.Errorf("Expected error for invalid machine code format, got code: %s", code)
	}
}

func cleanupTestMachineID(t *testing.T) {
	filePath, err := getMachineIDFilePath()
	if err != nil {
		t.Logf("Failed to get machine ID file path for cleanup: %v", err)
		return
	}

	// Remove the file if it exists
	if _, err := os.Stat(filePath); err == nil {
		if err := os.Remove(filePath); err != nil {
			t.Logf("Failed to remove test machine ID file: %v", err)
		}
	}

	// Clear cache
	cachedMachineCode = ""
}
