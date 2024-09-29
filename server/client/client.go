package client

import "supnet/pkg/msg"

type SClient struct {
	User        string
	RunId       string
	Mark        string
	ClientCount int
	Machine     msg.Machine
}
