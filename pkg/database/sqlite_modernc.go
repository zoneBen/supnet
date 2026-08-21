//go:build sqlite_modernc

package database

import (
	"database/sql"

	"gorm.io/driver/sqlite"
	"gorm.io/gorm"

	_ "modernc.org/sqlite"
)

// OpenSQLite 使用纯 Go 版本的 SQLite 驱动（modernc.org/sqlite）
// modernc 注册的驱动名是 "sqlite"，需要通过 DriverName 指定
func OpenSQLite(dsn string) (*gorm.DB, error) {
	return gorm.Open(sqlite.Dialector{
		DSN:        dsn,
		DriverName: "sqlite",
		Conn:       nil,
	}, &gorm.Config{})
}

// 确保驱动已注册（编译期验证）
var _ = sql.Open
