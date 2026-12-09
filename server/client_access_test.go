package server

import (
	"testing"

	"gorm.io/driver/sqlite"
	"gorm.io/gorm"

	"supnet/pkg/models"
	"supnet/pkg/msg"
	"supnet/pkg/services"
)

func newClientAccessServerTest(t *testing.T) (*Service, *services.ClientAccessService) {
	t.Helper()
	db, err := gorm.Open(sqlite.Open(":memory:"), &gorm.Config{})
	if err != nil {
		t.Fatalf("open in-memory db: %v", err)
	}
	sqlDB, err := db.DB()
	if err != nil {
		t.Fatalf("get sql db: %v", err)
	}
	sqlDB.SetMaxOpenConns(1)
	t.Cleanup(func() { _ = sqlDB.Close() })
	if err := db.AutoMigrate(&models.ClientAccess{}); err != nil {
		t.Fatalf("migrate: %v", err)
	}
	svc := services.NewClientAccessService(db)
	svr := &Service{
		ctlManager:          NewControlManager(),
		clientAccessService: svc,
		licenseSetting:      &models.LicenseSetting{Key: "default", Enabled: true, MaxClientsDefault: 2, MaxProxiesDefault: 100},
	}
	return svr, svc
}

func addTestControl(t *testing.T, svr *Service, runID, machineCode string) {
	t.Helper()
	ctl := &Control{
		loginMsg: &msg.Login{RunID: runID, MachineCode: machineCode},
		runID:    runID,
	}
	svr.ctlManager.Add(runID, ctl)
}

func TestEffectiveLicenseLimitsDefaultsWithoutAuthorization(t *testing.T) {
	svr := &Service{licenseSetting: &models.LicenseSetting{Key: "default", Enabled: true}}
	maxClients, maxProxies, requireLicense, enabled := svr.effectiveLicenseLimits()
	if !enabled {
		t.Fatal("limits should be enabled by default")
	}
	if requireLicense {
		t.Fatal("license should not be required by default")
	}
	if maxClients != models.DefaultMaxClients || maxProxies != models.DefaultMaxProxies {
		t.Fatalf("expected defaults %d/%d, got %d/%d", models.DefaultMaxClients, models.DefaultMaxProxies, maxClients, maxProxies)
	}

	svr.licenseSetting.Enabled = false
	if _, _, _, enabled := svr.effectiveLicenseLimits(); enabled {
		t.Fatal("disabled licensing should not enforce quotas")
	}
}

func TestEffectiveLicenseLimitsUsesActiveLicense(t *testing.T) {
	svr := &Service{
		licenseSetting: &models.LicenseSetting{Key: "default", Enabled: true, MaxClientsDefault: 20, MaxProxiesDefault: 100},
		activeLicense:  &models.License{MaxClients: 5, MaxProxies: 7, Status: 1},
	}
	maxClients, maxProxies, _, enabled := svr.effectiveLicenseLimits()
	if !enabled {
		t.Fatal("limits should be enabled")
	}
	if maxClients != 5 || maxProxies != 7 {
		t.Fatalf("expected active license limits 5/7, got %d/%d", maxClients, maxProxies)
	}
}

func TestCountQuotaClientsUsesDistinctMachineCodes(t *testing.T) {
	svr, accessSvc := newClientAccessServerTest(t)
	addTestControl(t, svr, "run-1", "machine-a")
	addTestControl(t, svr, "run-2", "machine-a") // same machine reconnects
	addTestControl(t, svr, "run-3", "machine-b")
	addTestControl(t, svr, "run-4", "") // legacy client without a machine code

	if _, err := accessSvc.Upsert("machine-b", models.ClientAccessTrusted, ""); err != nil {
		t.Fatalf("trust machine-b: %v", err)
	}

	// machine-a (normal) + one legacy connection = 2; machine-b is trusted.
	if got := svr.countQuotaClients(); got != 2 {
		t.Fatalf("expected 2 quota clients, got %d", got)
	}
	if !svr.machineCodeConnected("machine-a") {
		t.Fatal("expected machine-a to be connected")
	}
	if svr.machineCodeConnected("machine-c") {
		t.Fatal("machine-c should not be connected")
	}
}

func TestAdmitClientRejectsWhenQuotaFullAndHonoursLists(t *testing.T) {
	svr, accessSvc := newClientAccessServerTest(t)
	addTestControl(t, svr, "run-1", "machine-a")
	addTestControl(t, svr, "run-2", "machine-b")

	// Two normal machines are online and the default quota is two.
	if _, err := svr.admitClient(&msg.Login{RunID: "run-3", MachineCode: "machine-c"}, "10.0.0.3:7000"); err == nil {
		t.Fatal("expected a third client to be rejected by the quota")
	}

	// A trusted machine bypasses the quota.
	if _, err := accessSvc.Upsert("machine-c", models.ClientAccessTrusted, ""); err != nil {
		t.Fatalf("trust machine-c: %v", err)
	}
	if _, err := svr.admitClient(&msg.Login{RunID: "run-3", MachineCode: "machine-c"}, "10.0.0.3:7000"); err != nil {
		t.Fatalf("trusted client rejected: %v", err)
	}

	// A blocked machine is rejected even below the quota.
	if _, err := accessSvc.Upsert("machine-d", models.ClientAccessBlocked, ""); err != nil {
		t.Fatalf("block machine-d: %v", err)
	}
	if _, err := svr.admitClient(&msg.Login{RunID: "run-4", MachineCode: "machine-d"}, "10.0.0.4:7000"); err == nil {
		t.Fatal("expected a blocked client to be rejected")
	}
}
