//go:build cgo && !sqlite_modernc

package database

import (
	"time"

	"gorm.io/driver/sqlite"
	"gorm.io/gorm"
	"gorm.io/gorm/logger"
)

// OpenSQLite 使用 CGO 版本的 SQLite 驱动（mattn/go-sqlite3）
func OpenSQLite(dsn string) (*gorm.DB, error) {
	// 添加 SQLite 优化参数
	// - _journal_mode=WAL: 启用 Write-Ahead Logging 模式，大幅提升并发性能
	// - _busy_timeout=10000: 设置繁忙超时为10秒，避免锁竞争时立即失败
	// - _synchronous=NORMAL: 平衡性能和数据安全
	// - _cache_size=10000: 增加缓存页数（默认2000页）
	// - _foreign_keys=ON: 启用外键约束
	optimizedDSN := dsn + "?_journal_mode=WAL&_busy_timeout=10000&_synchronous=NORMAL&_cache_size=10000&_foreign_keys=ON"

	db, err := gorm.Open(sqlite.Open(optimizedDSN), &gorm.Config{
		// 关闭默认事务，提升性能（单条操作不需要事务）
		SkipDefaultTransaction: true,
		// 生产环境建议关闭详细日志
		Logger: logger.Default.LogMode(logger.Silent),
		// 准备语句缓存
		PrepareStmt: true,
	})
	if err != nil {
		return nil, err
	}

	// 配置连接池
	sqlDB, err := db.DB()
	if err != nil {
		return nil, err
	}

	// SQLite 只支持单写多读，设置合理的连接池参数
	sqlDB.SetMaxOpenConns(10)                   // 最大打开连接数（SQLite单写，不需要太多）
	sqlDB.SetMaxIdleConns(5)                    // 最大空闲连接数
	sqlDB.SetConnMaxLifetime(time.Hour)         // 连接最大生命周期
	sqlDB.SetConnMaxIdleTime(10 * time.Minute)  // 空闲连接最大生命周期

	return db, nil
}
