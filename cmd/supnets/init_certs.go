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

package main

import (
	"fmt"

	"github.com/spf13/cobra"

	"supnet/pkg/util/cert"
)

var initCertsCmd = &cobra.Command{
	Use:   "init-certs",
	Short: "Initialize self-signed TLS certificates for HTTPS and transport",
	Long: "Generate the self-signed certificates used by the dashboard (HTTPS) and " +
		"the transport TLS listener if they do not already exist. Safe to run " +
		"repeatedly: existing certificates are kept.",
	RunE: func(cmd *cobra.Command, args []string) error {
		specs := []struct {
			certFile string
			keyFile  string
		}{
			{cert.DefaultWebCert, cert.DefaultWebKey},
			{cert.DefaultTransportCert, cert.DefaultTransportKey},
		}
		for _, s := range specs {
			existed := cert.Exists(s.certFile, s.keyFile)
			if err := cert.EnsureSelfSigned(s.certFile, s.keyFile, nil); err != nil {
				return err
			}
			if existed {
				fmt.Printf("kept      %s / %s\n", s.certFile, s.keyFile)
			} else {
				fmt.Printf("generated %s / %s\n", s.certFile, s.keyFile)
			}
		}
		return nil
	},
}

func init() {
	rootCmd.AddCommand(initCertsCmd)
}
