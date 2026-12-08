package access

import (
	"testing"

	v1 "supnet/pkg/config/v1"
)

func TestCIDRDeny(t *testing.T) {
	c, err := New(v1.AccessControlConfig{
		Enable:    true,
		CIDRDeny:  []string{"8.8.8.0/24"},
		CIDRAllow: []string{"114.114.0.0/16"},
	})
	if err != nil {
		t.Fatal(err)
	}
	if ok, _ := c.Allowed("8.8.8.8:1234"); ok {
		t.Fatal("expected 8.8.8.8 to be denied")
	}
	if ok, _ := c.Allowed("114.114.114.114:1234"); !ok {
		t.Fatal("expected allow CIDR to pass")
	}
}

func TestPrivateAllowed(t *testing.T) {
	c, err := New(v1.AccessControlConfig{Enable: true, WhitelistMode: true})
	if err != nil {
		t.Fatal(err)
	}
	if ok, _ := c.Allowed("127.0.0.1:80"); !ok {
		t.Fatal("loopback should be allowed by default")
	}
	if ok, _ := c.Allowed("192.168.1.2:80"); !ok {
		t.Fatal("private address should be allowed by default")
	}
}

func TestRegionWhitelist(t *testing.T) {
	c, err := New(v1.AccessControlConfig{
		Enable:        true,
		WhitelistMode: true,
		RegionAllow:   []string{"中国"},
	})
	if err != nil {
		t.Fatal(err)
	}
	if ok, _ := c.Allowed("114.114.114.114:1"); !ok {
		t.Fatal("expected a China IP to be allowed")
	}
	if ok, reason := c.Allowed("8.8.8.8:1"); ok {
		t.Fatalf("expected non-China IP to be denied, got %s", reason)
	}
}

func TestDisabledAllowsAll(t *testing.T) {
	c, err := New(v1.AccessControlConfig{Enable: false, CIDRDeny: []string{"0.0.0.0/0"}})
	if err != nil {
		t.Fatal(err)
	}
	if ok, _ := c.Allowed("8.8.8.8:1"); !ok {
		t.Fatal("disabled access control must allow all")
	}
}

func TestInvalidCIDR(t *testing.T) {
	if _, err := New(v1.AccessControlConfig{Enable: true, CIDRDeny: []string{"not-a-cidr"}}); err == nil {
		t.Fatal("expected invalid CIDR to fail")
	}
}
