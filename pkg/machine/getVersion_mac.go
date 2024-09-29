//go:build darwin

package machine

import (
	"bytes"
	"os/exec"
	"strings"
)

func getVersion() (string, error) {
	cmd := exec.Command("sw_vers", "-productVersion")
	var out bytes.Buffer
	cmd.Stdout = &out
	err := cmd.Run()
	if err != nil {
		return "", err
	}
	return strings.TrimSpace(out.String()), nil
}
