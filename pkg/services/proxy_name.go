package services

import (
	"fmt"
	"strings"
)

// SimpleHash 使用 djb2 算法计算字符串哈希，返回 16 进制表示的「后 8 位」。
// 与前端 ClientDetail.vue 中 simpleHash 保持一致的逻辑。
func SimpleHash(s string) string {
	var hash int32 = 5381
	for i := 0; i < len(s); i++ {
		hash = ((hash << 5) + hash) + int32(s[i])
	}
	var u uint32
	if hash < 0 {
		u = uint32(-int64(hash))
	} else {
		u = uint32(hash)
	}
	h := fmt.Sprintf("%x", u)
	if len(h) > 8 {
		h = h[len(h)-8:]
	} else {
		h = strings.Repeat("0", 8-len(h)) + h
	}
	return h
}

// PadIP 将 IP 每段补零到 3 位后拼接（192.168.100.3 → 192168100003）。
func PadIP(ip string) string {
	parts := strings.Split(ip, ".")
	for i := range parts {
		parts[i] = fmt.Sprintf("%03s", parts[i])
	}
	return strings.Join(parts, "")
}

// GenerateProxyName 生成代理名：{hash8}_{ip补零}_{项目code}_{端口名}。
// hash 输入为「客户端名称(RunID)+设备IP」。
func GenerateProxyName(runID, deviceIP, projectCode, portName string) string {
	return fmt.Sprintf("%s_%s_%s_%s", SimpleHash(runID+deviceIP), PadIP(deviceIP), projectCode, portName)
}
