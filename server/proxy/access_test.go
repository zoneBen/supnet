package proxy

import (
	"io"
	"net"
	"strings"
	"testing"
	"time"
)

type stubUserConn struct {
	addr   *net.TCPAddr
	closed bool
}

func (c *stubUserConn) Read([]byte) (int, error)         { return 0, io.EOF }
func (c *stubUserConn) Write(p []byte) (int, error)      { return len(p), nil }
func (c *stubUserConn) Close() error                     { c.closed = true; return nil }
func (c *stubUserConn) LocalAddr() net.Addr              { return &net.TCPAddr{} }
func (c *stubUserConn) RemoteAddr() net.Addr             { return c.addr }
func (c *stubUserConn) SetDeadline(time.Time) error      { return nil }
func (c *stubUserConn) SetReadDeadline(time.Time) error  { return nil }
func (c *stubUserConn) SetWriteDeadline(time.Time) error { return nil }

type fakeUserAccess struct {
	allow  bool
	reason string
}

func (f fakeUserAccess) Allowed(string) (bool, string) { return f.allow, f.reason }

func TestAllowUserConn(t *testing.T) {
	allowed := &BaseProxy{accessCtrl: fakeUserAccess{allow: true}}
	if ok, reason := allowed.allowUserConn("203.0.113.5:1234"); !ok {
		t.Fatalf("expected allowed, got %s", reason)
	}

	denied := &BaseProxy{accessCtrl: fakeUserAccess{allow: false, reason: "ip range denied"}}
	ok, reason := denied.allowUserConn("127.0.0.1:1234")
	if ok {
		t.Fatal("expected user connection to be denied")
	}
	if reason != "ip range denied" {
		t.Fatalf("unexpected reason: %s", reason)
	}

	// Without an access controller every user connection is allowed.
	disabled := &BaseProxy{}
	if ok, _ := disabled.allowUserConn("127.0.0.1:1234"); !ok {
		t.Fatal("nil access controller must allow")
	}
}

func TestRejectDisallowedUserConns(t *testing.T) {
	pxy := &BaseProxy{}
	local := &stubUserConn{addr: &net.TCPAddr{IP: net.ParseIP("127.0.0.1"), Port: 1234}}
	remote := &stubUserConn{addr: &net.TCPAddr{IP: net.ParseIP("203.0.113.9"), Port: 5678}}
	pxy.trackUserConn(local)
	pxy.trackUserConn(remote)

	pxy.RejectDisallowedUserConns(func(addr string) (bool, string) {
		if strings.HasPrefix(addr, "127.0.0.1:") {
			return false, "ip range denied"
		}
		return true, ""
	})

	if !local.closed {
		t.Fatal("expected the denied user connection to be closed")
	}
	if remote.closed {
		t.Fatal("allowed user connection must stay open")
	}
}
