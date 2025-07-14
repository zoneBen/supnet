CREATE TABLE users (
                       id INTEGER PRIMARY KEY AUTOINCREMENT,
                       name TEXT NOT NULL,
                       run_id TEXT,
                       meta_key TEXT,
                       meta_value TEXT
);

CREATE TABLE logins (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        user_id INTEGER,
                        version TEXT,
                        hostname TEXT,
                        os TEXT,
                        arch TEXT,
                        timestamp INTEGER,
                        privilege_key TEXT,
                        pool_count INTEGER,
                        client_address TEXT,
                        FOREIGN KEY(user_id) REFERENCES users(id)
);

-- NewProxy 表
CREATE TABLE IF NOT EXISTS new_proxies (
                                           id INTEGER PRIMARY KEY AUTOINCREMENT,
                                           user_id INTEGER,
                                           proxy_name TEXT,
                                           proxy_type TEXT,
                                           use_encryption BOOLEAN,
                                           use_compression BOOLEAN,
                                           bandwidth_limit TEXT,
                                           bandwidth_limit_mode TEXT,
                                           group_name TEXT,
                                           group_key TEXT,
                                           remote_port INTEGER,
                                           local_ip TEXT,
                                           local_port INTEGER,
                                           custom_domains TEXT, -- JSON array
                                           subdomain TEXT,
                                           locations TEXT,      -- JSON array
                                           http_user TEXT,
                                           http_pwd TEXT,
                                           host_header_rewrite TEXT,
                                           sk TEXT,
                                           multiplexer TEXT,
                                           meta TEXT,           -- JSON map
                                           FOREIGN KEY(user_id) REFERENCES users(id)
    );

-- CloseProxy 表
CREATE TABLE IF NOT EXISTS close_proxies (
                                             id INTEGER PRIMARY KEY AUTOINCREMENT,
                                             user_id INTEGER,
                                             proxy_name TEXT,
                                             FOREIGN KEY(user_id) REFERENCES users(id)
    );

-- Ping 表
CREATE TABLE IF NOT EXISTS pings (
                                     id INTEGER PRIMARY KEY AUTOINCREMENT,
                                     user_id INTEGER,
                                     timestamp INTEGER,
                                     privilege_key TEXT,
                                     FOREIGN KEY(user_id) REFERENCES users(id)
    );

-- NewWorkConn 表
CREATE TABLE IF NOT EXISTS work_conns (
                                          id INTEGER PRIMARY KEY AUTOINCREMENT,
                                          user_id INTEGER,
                                          run_id TEXT,
                                          timestamp INTEGER,
                                          privilege_key TEXT,
                                          FOREIGN KEY(user_id) REFERENCES users(id)
    );

-- NewUserConn 表
CREATE TABLE IF NOT EXISTS user_conns (
                                          id INTEGER PRIMARY KEY AUTOINCREMENT,
                                          user_id INTEGER,
                                          proxy_name TEXT,
                                          proxy_type TEXT,
                                          remote_addr TEXT,
                                          FOREIGN KEY(user_id) REFERENCES users(id)
    );