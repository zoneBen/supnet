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

// Package geoip provides IPv4 geolocation using an embedded qqwry.dat database.
package geoip

import (
	_ "embed"
	"encoding/binary"
	"errors"
	"fmt"
	"net"
	"strings"
	"sync"

	"golang.org/x/text/encoding/simplifiedchinese"
)

//go:embed qqwry.dat
var qqwryData []byte

const (
	qqwryIndexLen  = 7
	qqwryRedirect1 = 0x01
	qqwryRedirect2 = 0x02
)

// ErrNotFound is returned when the address cannot be resolved.
var ErrNotFound = errors.New("geoip: address not found")

// Location is the resolved region for an IP address.
type Location struct {
	Country string `json:"country"`
	Area    string `json:"area"`
}

// String returns a human readable "country area" string.
func (l Location) String() string {
	if l.Area == "" {
		return l.Country
	}
	if l.Country == "" {
		return l.Area
	}
	return l.Country + " " + l.Area
}

// QQWry is a reader for the qqwry IP database.
type QQWry struct {
	data       []byte
	firstIndex uint32
	lastIndex  uint32
}

var (
	defaultOnce sync.Once
	defaultDB   *QQWry
	defaultErr  error
)

// Default returns the QQWry database embedded in the binary.
func Default() (*QQWry, error) {
	defaultOnce.Do(func() {
		defaultDB, defaultErr = New(qqwryData)
	})
	return defaultDB, defaultErr
}

// New parses a qqwry database from the given bytes.
func New(data []byte) (*QQWry, error) {
	if len(data) < 8 {
		return nil, fmt.Errorf("geoip: invalid qqwry data")
	}
	q := &QQWry{
		data:       data,
		firstIndex: binary.LittleEndian.Uint32(data[0:4]),
		lastIndex:  binary.LittleEndian.Uint32(data[4:8]),
	}
	if int(q.firstIndex) >= len(data) || int(q.lastIndex) >= len(data) || q.lastIndex < q.firstIndex {
		return nil, fmt.Errorf("geoip: invalid qqwry index")
	}
	return q, nil
}

func (q *QQWry) u24(off uint32) uint32 {
	if int(off+3) > len(q.data) {
		return 0
	}
	return uint32(q.data[off]) | uint32(q.data[off+1])<<8 | uint32(q.data[off+2])<<16
}

// Search resolves the region of an IPv4 address.
func (q *QQWry) Search(ip net.IP) (Location, error) {
	v4 := ip.To4()
	if v4 == nil {
		return Location{}, fmt.Errorf("geoip: not an IPv4 address")
	}
	offset := q.searchIndex(binary.BigEndian.Uint32(v4))
	if offset == 0 {
		return Location{}, ErrNotFound
	}
	country, area := q.readRecord(offset)
	return Location{Country: country, Area: area}, nil
}

// searchIndex returns the record offset for the given IP or 0 when not found.
func (q *QQWry) searchIndex(ip uint32) uint32 {
	start, end := q.firstIndex, q.lastIndex
	for i := 0; i < 64; i++ {
		if end < start || end-start < qqwryIndexLen {
			return 0
		}
		mid := start + ((end-start)/qqwryIndexLen)>>1*qqwryIndexLen
		if int(mid+qqwryIndexLen) > len(q.data) {
			return 0
		}
		cur := binary.LittleEndian.Uint32(q.data[mid : mid+4])

		if end-start == qqwryIndexLen {
			offset := q.u24(mid + 4)
			if int(mid+2*qqwryIndexLen) <= len(q.data) {
				next := binary.LittleEndian.Uint32(q.data[mid+qqwryIndexLen : mid+qqwryIndexLen+4])
				if ip < next {
					return offset
				}
			}
			return 0
		}

		switch {
		case cur > ip:
			if mid == start {
				return 0
			}
			end = mid
		case cur < ip:
			if mid == start {
				return q.u24(mid + 4)
			}
			start = mid
		default:
			return q.u24(mid + 4)
		}
	}
	return 0
}

func (q *QQWry) readRecord(offset uint32) (string, string) {
	if int(offset+4) >= len(q.data) {
		return "", ""
	}
	switch q.data[offset+4] {
	case qqwryRedirect1:
		countryOffset := q.u24(offset + 5)
		if int(countryOffset) >= len(q.data) {
			return "", ""
		}
		var country string
		if q.data[countryOffset] == qqwryRedirect2 {
			country = q.readString(q.u24(countryOffset + 1))
			countryOffset += 4
		} else {
			country = q.readString(countryOffset)
			countryOffset += q.rawLen(countryOffset) + 1
		}
		return country, q.readArea(countryOffset)
	case qqwryRedirect2:
		country := q.readString(q.u24(offset + 5))
		return country, q.readArea(offset + 8)
	default:
		country := q.readString(offset + 4)
		return country, q.readArea(offset + 5 + q.rawLen(offset+4))
	}
}

func (q *QQWry) readArea(offset uint32) string {
	if int(offset) >= len(q.data) {
		return ""
	}
	mode := q.data[offset]
	if mode == qqwryRedirect1 || mode == qqwryRedirect2 {
		areaOffset := q.u24(offset + 1)
		if areaOffset == 0 {
			return ""
		}
		return q.readString(areaOffset)
	}
	return q.readString(offset)
}

// rawLen returns the byte length of the null terminated string at off.
func (q *QQWry) rawLen(off uint32) uint32 {
	if int(off) >= len(q.data) {
		return 0
	}
	end := off
	for int(end) < len(q.data) && q.data[end] != 0 {
		end++
	}
	return end - off
}

func (q *QQWry) readString(off uint32) string {
	n := q.rawLen(off)
	if n == 0 {
		return ""
	}
	raw := q.data[off : off+n]
	decoded, err := simplifiedchinese.GBK.NewDecoder().Bytes(raw)
	if err != nil {
		return string(raw)
	}
	return strings.TrimSpace(string(decoded))
}
