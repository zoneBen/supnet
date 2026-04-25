package machine

import (
	"testing"
)

func TestGenerateMachineCode(t *testing.T) {
	code1 := GenerateMachineCode()
	if len(code1) != 32 {
		t.Errorf("Expected machine code length 32, got %d", len(code1))
	}

	// 第二次调用应该返回缓存的相同结果
	code2 := GenerateMachineCode()
	if code1 != code2 {
		t.Errorf("Expected same machine code for second call, got different")
	}
}
