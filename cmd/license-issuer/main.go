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

// Command license-issuer is a headless CLI for signing Sigil-compatible .sigil
// licenses for supnets. Most vendors should use the standalone offline issuer
// in ../../license-issuer instead; this command is useful for automation.
package main

import (
	"flag"
	"fmt"
	"os"

	"supnet/pkg/license"
)

func main() {
	payload := flag.String("payload", "", "path to the license payload JSON")
	key := flag.String("key", "", "issuer private key hex (64 chars)")
	out := flag.String("out", "", "output .sigil path")
	printKey := flag.Bool("print-key", false, "print the public key and key id for -key")
	flag.Parse()

	if *key == "" {
		fmt.Fprintln(os.Stderr, "-key is required")
		os.Exit(2)
	}
	if *printKey {
		pub, err := license.PublicKeyHex(*key)
		if err != nil {
			fmt.Fprintln(os.Stderr, err)
			os.Exit(2)
		}
		id, err := license.KeyID(*key)
		if err != nil {
			fmt.Fprintln(os.Stderr, err)
			os.Exit(2)
		}
		fmt.Printf("public_key=%s\nkey_id=%s\n", pub, id)
		return
	}
	if *payload == "" || *out == "" {
		fmt.Fprintln(os.Stderr, "-payload and -out are required")
		os.Exit(2)
	}

	data, err := os.ReadFile(*payload)
	if err != nil {
		fmt.Fprintln(os.Stderr, "read payload:", err)
		os.Exit(2)
	}
	signed, err := license.Issue(data, *key)
	if err != nil {
		fmt.Fprintln(os.Stderr, "issue:", err)
		os.Exit(2)
	}
	if err := os.WriteFile(*out, signed, 0o600); err != nil {
		fmt.Fprintln(os.Stderr, "write license:", err)
		os.Exit(2)
	}
	id, _ := license.KeyID(*key)
	fmt.Printf("issued %s (key_id=%s)\n", *out, id)
}
