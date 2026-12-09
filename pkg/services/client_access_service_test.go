package services

import (
	"testing"

	"gorm.io/driver/sqlite"
	"gorm.io/gorm"

	"supnet/pkg/models"
)

func newClientAccessTestDB(t *testing.T) *gorm.DB {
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
	return db
}

func TestClientAccessRecordConnectPreservesStatus(t *testing.T) {
	db := newClientAccessTestDB(t)
	svc := NewClientAccessService(db)

	record, err := svc.RecordConnect("machine-a", "run-1", "host-a", "linux", "amd64", "10.0.0.1", "局域网")
	if err != nil {
		t.Fatalf("record connect: %v", err)
	}
	if record == nil || record.Status != models.ClientAccessNormal {
		t.Fatalf("expected normal record, got %+v", record)
	}

	if _, err := svc.SetStatus(record.ID, models.ClientAccessBlocked, "test"); err != nil {
		t.Fatalf("set status: %v", err)
	}

	// Reconnecting must update last-seen fields without clearing the block.
	updated, err := svc.RecordConnect("machine-a", "run-2", "host-b", "linux", "amd64", "10.0.0.2", "局域网")
	if err != nil {
		t.Fatalf("record reconnect: %v", err)
	}
	if updated.Status != models.ClientAccessBlocked {
		t.Fatalf("expected blocked status to persist, got %d", updated.Status)
	}
	if updated.LastRunID != "run-2" || updated.LastIP != "10.0.0.2" {
		t.Fatalf("last-seen fields not updated: %+v", updated)
	}
}

func TestClientAccessUpsertAndDelete(t *testing.T) {
	db := newClientAccessTestDB(t)
	svc := NewClientAccessService(db)

	record, err := svc.Upsert("machine-b", models.ClientAccessTrusted, "trusted")
	if err != nil {
		t.Fatalf("upsert: %v", err)
	}
	if record.Status != models.ClientAccessTrusted {
		t.Fatalf("unexpected status: %d", record.Status)
	}

	statuses, err := svc.StatusByMachineCodes([]string{"machine-b"})
	if err != nil {
		t.Fatalf("status map: %v", err)
	}
	if statuses["machine-b"] != models.ClientAccessTrusted {
		t.Fatalf("unexpected status map: %+v", statuses)
	}

	if err := svc.Delete(record.ID); err != nil {
		t.Fatalf("delete: %v", err)
	}
	if got, err := svc.GetByID(record.ID); err != nil || got != nil {
		t.Fatalf("expected record deleted, got %+v err=%v", got, err)
	}
}
