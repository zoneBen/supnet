//go:build !sqlite_modernc

package database

import (
	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
)

// OpenSQLite 使用 CGO 版本的 SQLite 驱动（mattn/go-sqlite3）
func OpenSQLite(dsn string) (*gorm.DB, error) {
	return gorm.Open(sqlite.Open(dsn), &gorm.Config{})
}
