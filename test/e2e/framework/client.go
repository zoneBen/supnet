package framework

import (
	clientsdk "supnet/pkg/sdk/client"
)

func (f *Framework) APIClientForsupnetc(port int) *clientsdk.Client {
	return clientsdk.New("127.0.0.1", port)
}
