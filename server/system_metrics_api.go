package server

import (
	"encoding/json"
	"net/http"
	"runtime"
	"sync"
	"time"

	"github.com/shirou/gopsutil/v3/cpu"
	"github.com/shirou/gopsutil/v3/disk"
	"github.com/shirou/gopsutil/v3/mem"
	serverauth "supnet/server/auth"
)

type systemMetrics struct {
	CPUPercent    float64 `json:"cpuPercent"`
	MemoryPercent float64 `json:"memoryPercent"`
	MemoryUsed    uint64  `json:"memoryUsed"`
	MemoryTotal   uint64  `json:"memoryTotal"`
	DiskPercent   float64 `json:"diskPercent"`
	DiskUsed      uint64  `json:"diskUsed"`
	DiskTotal     uint64  `json:"diskTotal"`
	Status        string  `json:"status"`
}

var (
	cachedMetrics   systemMetrics
	cacheMu         sync.RWMutex
	lastCacheTime   time.Time
	cacheTTL        = 5 * time.Second
	cacheInProgress bool
)

func getSystemMetrics() systemMetrics {
	cacheMu.RLock()
	if !lastCacheTime.IsZero() && time.Since(lastCacheTime) < cacheTTL {
		m := cachedMetrics
		cacheMu.RUnlock()
		return m
	}
	cacheMu.RUnlock()

	cacheMu.Lock()
	if cacheInProgress {
		cacheMu.Unlock()
		cacheMu.RLock()
		m := cachedMetrics
		cacheMu.RUnlock()
		return m
	}
	cacheInProgress = true
	cacheMu.Unlock()

	go func() {
		m := collectMetrics()
		cacheMu.Lock()
		cachedMetrics = m
		lastCacheTime = time.Now()
		cacheInProgress = false
		cacheMu.Unlock()
	}()

	cacheMu.RLock()
	m := cachedMetrics
	cacheMu.RUnlock()

	if lastCacheTime.IsZero() {
		return collectMetrics()
	}
	return m
}

func collectMetrics() systemMetrics {
	m := systemMetrics{
		Status: "running",
	}

	if cpuPercent, err := cpu.Percent(time.Second, false); err == nil && len(cpuPercent) > 0 {
		m.CPUPercent = roundToOneDecimal(cpuPercent[0])
	}

	if memInfo, err := mem.VirtualMemory(); err == nil {
		m.MemoryPercent = roundToOneDecimal(memInfo.UsedPercent)
		m.MemoryUsed = memInfo.Used
		m.MemoryTotal = memInfo.Total
	}

	if diskInfo, err := disk.Usage("/"); err == nil {
		m.DiskPercent = roundToOneDecimal(diskInfo.UsedPercent)
		m.DiskUsed = diskInfo.Used
		m.DiskTotal = diskInfo.Total
	} else {
		// Windows or other platforms, try current drive
		if runtime.GOOS == "windows" {
			if diskInfo, err := disk.Usage("C:"); err == nil {
				m.DiskPercent = roundToOneDecimal(diskInfo.UsedPercent)
				m.DiskUsed = diskInfo.Used
				m.DiskTotal = diskInfo.Total
			}
		}
	}

	return m
}

func roundToOneDecimal(v float64) float64 {
	return float64(int(v*10)) / 10
}

// apiSystemMetrics 系统指标接口
func (svr *Service) apiSystemMetrics(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	if !serverauth.RequirePermission(w, r, "dashboard:view") {
		return
	}

	metrics := getSystemMetrics()

	_ = json.NewEncoder(w).Encode(map[string]interface{}{
		"code": 200,
		"msg":  "success",
		"data": metrics,
	})
}
