package framework

import (
	"flag"
	"fmt"
	"os"
)

type TestContextType struct {
	supnetclientPath string
	supnetserverPath string
	LogLevel         string
	Debug            bool
}

var TestContext TestContextType

// RegisterCommonFlags registers flags common to all e2e test suites.
// The flag set can be flag.CommandLine (if desired) or a custom
// flag set that then gets passed to viperconfig.ViperizeFlags.
//
// The other Register*Flags methods below can be used to add more
// test-specific flags. However, those settings then get added
// regardless whether the test is actually in the test suite.
func RegisterCommonFlags(flags *flag.FlagSet) {
	flags.StringVar(&TestContext.supnetclientPath, "supnetc-path", "../../bin/supnetc", "The supnet client binary to use.")
	flags.StringVar(&TestContext.supnetserverPath, "supnets-path", "../../bin/supnets", "The supnet server binary to use.")
	flags.StringVar(&TestContext.LogLevel, "log-level", "debug", "Log level.")
	flags.BoolVar(&TestContext.Debug, "debug", false, "Enable debug mode to print detail info.")
}

func ValidateTestContext(t *TestContextType) error {
	if t.supnetclientPath == "" || t.supnetserverPath == "" {
		return fmt.Errorf("supnetc and supnets binary path can't be empty")
	}
	if _, err := os.Stat(t.supnetclientPath); err != nil {
		return fmt.Errorf("load supnetc-path error: %v", err)
	}
	if _, err := os.Stat(t.supnetserverPath); err != nil {
		return fmt.Errorf("load supnets-path error: %v", err)
	}
	return nil
}
