package machine

import (
	"github.com/shirou/gopsutil/cpu"
	"github.com/shirou/gopsutil/disk"
	"github.com/shirou/gopsutil/mem"
	"github.com/shirou/gopsutil/net"
	"runtime"
	"supnet/pkg/msg"
)

func GetMachineInfo() (info msg.Machine, err error) {
	info.CPU, err = cpu.Info()
	info.MEM, err = mem.VirtualMemory()
	info.Disk, err = disk.Partitions(true)
	info.Nets, err = net.Interfaces()
	info.OS = runtime.GOOS
	info.ARCH = runtime.GOARCH
	info.NumCPU = runtime.NumCPU()
	osVer, err := getVersion()
	if err == nil {
		info.OsVersion = osVer
	}

	return
}
