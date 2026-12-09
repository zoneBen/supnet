// Copyright 2026 The supnet Authors
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

// Package audit records dashboard logins and relayed user connections.
//
// Writes are queued so the data path is never blocked by SQLite. The package
// exposes a process-wide default recorder; when no recorder is configured all
// methods are safe no-ops, which keeps tests and client-only builds simple.
package audit

import (
	"net"
	"net/http"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
	"gorm.io/gorm/clause"

	"supnet/pkg/geoip"
	"supnet/pkg/models"
)

// Recorder persists audit events through a bounded worker queue.
type Recorder struct {
	db    *gorm.DB
	queue chan func()
}

var defaultRecorder atomic.Pointer[Recorder]

// New creates a recorder and starts its worker.
func New(db *gorm.DB) *Recorder {
	r := &Recorder{
		db:    db,
		queue: make(chan func(), 8192),
	}
	if db != nil {
		go r.worker()
	}
	return r
}

// SetDefault installs r as the process-wide recorder.
func (r *Recorder) SetDefault() {
	if r != nil {
		defaultRecorder.Store(r)
	}
}

// Default returns the process-wide recorder, or nil.
func Default() *Recorder {
	return defaultRecorder.Load()
}

// MarkInterrupted closes connections left active by a previous process.
func (r *Recorder) MarkInterrupted() {
	if r == nil || r.db == nil {
		return
	}
	now := time.Now().Unix()
	// Run synchronously during startup so a new connection cannot race ahead
	// and be mistaken for a record left by the previous process.
	_ = r.db.Model(&models.AuditConnection{}).
		Where("status = ?", models.AuditConnActive).
		Updates(map[string]interface{}{
			"status":   models.AuditConnInterrupted,
			"ended_at": now,
		}).Error
}

func (r *Recorder) enqueue(fn func()) {
	if r == nil || r.db == nil || fn == nil {
		return
	}
	select {
	case r.queue <- fn:
	default:
		// Never block the caller; overflow is extremely unlikely because the
		// worker drains quickly, but correctness of the data path comes first.
		go fn()
	}
}

func (r *Recorder) worker() {
	for fn := range r.queue {
		fn()
	}
}

// Flush waits until all queued writes have been processed. It is intended for
// tests and graceful shutdown.
func (r *Recorder) Flush() {
	if r == nil || r.db == nil {
		return
	}
	done := make(chan struct{})
	r.queue <- func() { close(done) }
	<-done
}

// LogLogin records a dashboard login attempt.
func (r *Recorder) LogLogin(userID, loginName, ip, userAgent string, success bool, message string) {
	if r == nil || r.db == nil {
		return
	}
	ip = NormalizeIP(ip)
	status := models.AuditLoginFailed
	if success {
		status = models.AuditLoginSuccess
	}
	entry := &models.AuditLogin{
		ID:        uuid.New().String(),
		UserID:    userID,
		LoginName: truncate(loginName, 128),
		IP:        ip,
		Location:  ResolveLocation(ip),
		UserAgent: truncate(userAgent, 512),
		Status:    status,
		Message:   truncate(message, 512),
		LoginAt:   time.Now().Unix(),
	}
	r.enqueue(func() {
		_ = r.db.Create(entry).Error
	})
}

// ClientAccessInfo describes a supnetc admission decision.
type ClientAccessInfo struct {
	MachineCode string
	RunID       string
	Hostname    string
	IP          string
	Category    string
	Reason      string
	ProxyName   string
	ProxyType   string
	Allowed     bool
}

// LogClientAccess records a client admission decision. Only denials are
// persisted by callers, but the method supports both for completeness.
func (r *Recorder) LogClientAccess(info ClientAccessInfo) {
	if r == nil || r.db == nil {
		return
	}
	ip := NormalizeIP(info.IP)
	result := models.AuditClientAccessDenied
	if info.Allowed {
		result = models.AuditClientAccessAllowed
	}
	entry := &models.AuditClientAccess{
		ID:          uuid.New().String(),
		MachineCode: truncate(info.MachineCode, 128),
		RunID:       truncate(info.RunID, 128),
		Hostname:    truncate(info.Hostname, 128),
		IP:          ip,
		Location:    ResolveLocation(ip),
		Category:    truncate(info.Category, 32),
		Result:      result,
		Reason:      truncate(info.Reason, 512),
		ProxyName:   truncate(info.ProxyName, 128),
		ProxyType:   truncate(info.ProxyType, 32),
		CreatedAt:   time.Now().Unix(),
	}
	r.enqueue(func() {
		_ = r.db.Create(entry).Error
	})
}

// ConnectionInfo describes an established relay connection.
type ConnectionInfo struct {
	RunID       string
	ClientName  string
	MachineCode string
	ClientUser  string
	ClientAddr  string
	ProxyName   string
	ProxyType   string
	SourceAddr  string
	TargetAddr  string
	TargetPort  int
}

// Connection is an audit record that is finalized when the relay closes.
type Connection struct {
	recorder *Recorder
	entry    *models.AuditConnection
	once     sync.Once
}

// StartConnection creates an active connection record. It returns nil when no
// recorder is configured.
func (r *Recorder) StartConnection(info ConnectionInfo) *Connection {
	if r == nil || r.db == nil {
		return nil
	}
	sourceIP := NormalizeIP(info.SourceAddr)
	targetIP := NormalizeIP(info.TargetAddr)
	clientIP := NormalizeIP(info.ClientAddr)
	targetAddr := info.TargetAddr
	if targetAddr == "" {
		targetAddr = targetIP
	}
	entry := &models.AuditConnection{
		ID:             uuid.New().String(),
		RunID:          truncate(info.RunID, 128),
		ClientName:     truncate(info.ClientName, 128),
		MachineCode:    truncate(info.MachineCode, 128),
		ClientUser:     truncate(info.ClientUser, 128),
		ClientAddr:     truncate(NormalizeAddr(info.ClientAddr), 128),
		ClientLocation: ResolveLocation(clientIP),
		ProxyName:      truncate(info.ProxyName, 128),
		ProxyType:      truncate(info.ProxyType, 32),
		SourceAddr:     truncate(NormalizeAddr(info.SourceAddr), 128),
		SourceIP:       sourceIP,
		SourceLocation: ResolveLocation(sourceIP),
		TargetAddr:     truncate(targetAddr, 128),
		TargetIP:       targetIP,
		TargetPort:     info.TargetPort,
		TargetLocation: ResolveLocation(targetIP),
		Status:         models.AuditConnActive,
		StartedAt:      time.Now().Unix(),
	}
	// The start task runs on the worker goroutine while Finish may mutate
	// entry, so insert from a copy.
	startEntry := *entry
	r.enqueue(func() {
		// DoNothing guards against a finish task that raced ahead of start.
		_ = r.db.Clauses(clause.OnConflict{DoNothing: true}).Create(&startEntry).Error
	})
	return &Connection{recorder: r, entry: entry}
}

// Finish closes the record with traffic counters and an optional error.
func (c *Connection) Finish(trafficIn, trafficOut int64, errMsg string) {
	if c == nil || c.recorder == nil || c.entry == nil {
		return
	}
	c.once.Do(func() {
		c.entry.TrafficIn = trafficIn
		c.entry.TrafficOut = trafficOut
		c.entry.Error = truncate(errMsg, 512)
		c.entry.Status = models.AuditConnClosed
		c.entry.EndedAt = time.Now().Unix()
		entry := c.entry
		c.recorder.enqueue(func() {
			_ = c.recorder.db.Save(entry).Error
		})
	})
}

// ID returns the audit record id.
func (c *Connection) ID() string {
	if c == nil || c.entry == nil {
		return ""
	}
	return c.entry.ID
}

// ClientIP extracts the best-effort client address from a request.
func ClientIP(r *http.Request) string {
	if r == nil {
		return ""
	}
	if forwarded := r.Header.Get("X-Forwarded-For"); forwarded != "" {
		if first := strings.TrimSpace(strings.Split(forwarded, ",")[0]); first != "" {
			return NormalizeIP(first)
		}
	}
	if realIP := strings.TrimSpace(r.Header.Get("X-Real-IP")); realIP != "" {
		return NormalizeIP(realIP)
	}
	return NormalizeIP(r.RemoteAddr)
}

// NormalizeIP strips a port and brackets from an address.
func NormalizeIP(addr string) string {
	addr = strings.TrimSpace(addr)
	if addr == "" {
		return ""
	}
	if host, _, err := net.SplitHostPort(addr); err == nil {
		addr = host
	}
	return strings.Trim(addr, "[]")
}

// NormalizeAddr returns a normalized host:port when possible.
func NormalizeAddr(addr string) string {
	addr = strings.TrimSpace(addr)
	if addr == "" {
		return ""
	}
	host, port, err := net.SplitHostPort(addr)
	if err != nil {
		return strings.Trim(addr, "[]")
	}
	return net.JoinHostPort(strings.Trim(host, "[]"), port)
}

var locationCache sync.Map // ip -> string

// ResolveLocation returns a qqwry description for an IP. Results are cached
// because connection setup can be frequent.
func ResolveLocation(ipStr string) string {
	ipStr = NormalizeIP(ipStr)
	if ipStr == "" {
		return ""
	}
	if cached, ok := locationCache.Load(ipStr); ok {
		return cached.(string)
	}
	location := ""
	if ip := net.ParseIP(ipStr); ip != nil {
		if db, err := geoip.Default(); err == nil {
			if loc, err := db.Search(ip); err == nil {
				location = loc.String()
			}
		}
	}
	locationCache.Store(ipStr, location)
	return location
}

func truncate(s string, max int) string {
	if max <= 0 {
		return s
	}
	runes := []rune(s)
	if len(runes) <= max {
		return s
	}
	return string(runes[:max])
}
