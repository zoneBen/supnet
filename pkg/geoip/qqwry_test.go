package geoip

import (
	"net"
	"testing"
	"unicode/utf8"
)

func TestDefaultLookup(t *testing.T) {
	db, err := Default()
	if err != nil {
		t.Fatalf("open embedded qqwry: %v", err)
	}
	ips := []string{"8.8.8.8", "114.114.114.114", "223.5.5.5", "1.1.1.1", "127.0.0.1"}
	for _, s := range ips {
		loc, err := db.Search(net.ParseIP(s))
		if err != nil {
			t.Errorf("%s: %v", s, err)
			continue
		}
		t.Logf("%-16s => country=%q area=%q", s, loc.Country, loc.Area)
		if !utf8.ValidString(loc.Country) || !utf8.ValidString(loc.Area) {
			t.Errorf("%s: location is not valid UTF-8", s)
		}
	}
}
