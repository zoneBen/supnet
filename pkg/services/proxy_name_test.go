package services

import (
	"strings"
	"testing"
)

func TestSimpleHash(t *testing.T) {
	cases := []struct {
		name string
		in   string
		want string
	}{
		{"abc", "abc", "0b885c8b"},
		{"runid+ip", "runid1192.168.100.3", "444197c1"},
	}

	for _, c := range cases {
		t.Run(c.name, func(t *testing.T) {
			got := SimpleHash(c.in)
			if got != c.want {
				t.Fatalf("SimpleHash(%q) = %q, want %q", c.in, got, c.want)
			}
			if len(got) != 8 {
				t.Fatalf("SimpleHash 结果长度应为 8，实际 %d", len(got))
			}
			if strings.TrimSpace(got) != got {
				t.Fatalf("SimpleHash 结果含空白字符: %q", got)
			}
		})
	}
}

func TestPadIP(t *testing.T) {
	cases := []struct {
		in   string
		want string
	}{
		{"192.168.100.3", "192168100003"},
		{"127.0.0.1", "127000000001"},
		{"10.0.0.1", "010000000001"},
	}

	for _, c := range cases {
		if got := PadIP(c.in); got != c.want {
			t.Fatalf("PadIP(%q) = %q, want %q", c.in, got, c.want)
		}
	}
}

func TestGenerateProxyName(t *testing.T) {
	// 项目 code=csdn，设备 ip=192.168.100.3，端口名=mysql
	got := GenerateProxyName("runid1", "192.168.100.3", "csdn", "mysql")
	want := "444197c1_192168100003_csdn_mysql"
	if got != want {
		t.Fatalf("GenerateProxyName = %q, want %q", got, want)
	}
}
