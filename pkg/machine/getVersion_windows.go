//go:build windows

package machine

import (
	"bytes"
	"golang.org/x/text/encoding/simplifiedchinese"
	"golang.org/x/text/transform"
	"io"
	"os/exec"
	"strings"
)

// GBKToUTF8 将GBK编码的字节切片转换为UTF-8编码的字符串
func GBKToUTF8(gbkBytes []byte) (string, error) {
	reader := transform.NewReader(bytes.NewReader(gbkBytes), simplifiedchinese.GBK.NewDecoder())
	utf8Bytes, err := io.ReadAll(reader)
	if err != nil {
		return "", err
	}
	return string(utf8Bytes), nil
}
func getVersion() (string, error) {
	cmd := exec.Command("cmd", "/c", "ver")
	var out bytes.Buffer
	cmd.Stdout = &out
	err := cmd.Run()
	if err != nil {
		return "", err
	}
	tmp, _ := GBKToUTF8(out.Bytes())
	return strings.TrimSpace(tmp), nil
}
