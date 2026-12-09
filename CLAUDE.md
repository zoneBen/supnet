# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**SupNet** is a reverse-proxy / NAT-traversal tool (a fork of [fatedier/frp](https://github.com/fatedier/frp)) with added multi-user management, machine monitoring, and a web dashboard. It has two binaries:
- `supnets` — server side (central relay + dashboard)
- `supnetc` — client side (runs on machines behind NAT)

Key additions over vanilla frp:
- SQLite database (GORM) with user/role/machine-alias models
- User management API (CRUD + role assignment)
- Machine heartbeats carrying CPU/memory/disk/network metrics
- Remote shell execution over tunnel control connections
- Web dashboard (Vue 3 + Ant Design Vue) for proxy monitoring and user management

## Build & Commands

### Go Backend

```bash
# Build both server and client (current platform, for development)
make quick

# Or individually
make server    # → bin/supnets
make client    # → bin/supnetc

# Cross-compile all platforms (amd64, arm, arm64) — requires cross-toolchains
make local

# Build inside Docker (reliable cross-compile, no local toolchain needed)
make docker-image   # one-time
make docker         # all platforms → dist/

# Run tests
make test           # go test with cover on assets/, cmd/, client/, server/, pkg/

# Format and vet
make fmt            # go fmt ./...
make vet            # go vet ./...

# Check Go env
make env

# Embed updated web assets after frontend build
make file           # copies web/supnets/dist → assets/supnets/static

# Clean
make clean
```

Single-package test:
```bash
go test -v ./pkg/config/...
go test -race ./...
```

### Frontend (Web Dashboard)

```bash
cd web/supnets

npm install          # install deps
npm run dev          # dev server (webpack-dev-server)
npm run build        # production build → dist/
npm run lint         # eslint --fix
```

The built `dist/` is copied into `assets/supnets/static/` via `make file`, then embedded into the Go binary via Go embed.

### Linting

The project uses `golangci-lint` (see `.golangci.yml`). Key enabled linters: `gosec`, `staticcheck`, `revive`, `gocritic`, `goimports`, `gofumpt`, `gci` (with `supnet/` prefix section), `errcheck`, `unused`.

Line length limit: 160 chars.

## Architecture

### Repository Layout

```
cmd/
  supnets/     # server entry point (main.go → cobra Execute)
  supnetc/     # client entry point (main.go → sub.Execute())
license-issuer/ # vendor-side offline license issuer (Go + embedded UI)
server/        # server-side logic: Service, control, dashboard API, proxy mgmt
  control.go   # ControlManager + per-client Control
  service.go   # top-level Service struct and Run()
  dashboard_api.go  # dashboard REST API + shell/terminal API
  user_api.go       # user + role CRUD API
  machine_alias_api.go  # machine alias API
  proxy/       # server-side proxy runners (TCP, UDP, HTTP, HTTPS, STCP, SUTP, XTCP, TCPMux)
  group/       # proxy group controllers
  ports/       # port allocation manager
  visitor/     # visitor connection handling
  metrics/     # server metrics
  controller/  # resource controller (wires visitors, ports, vhosts together)
  client/      # client connection tracking
client/        # client-side logic: Service, control connection, proxy runners
  control.go   # client-side control connection
  service.go   # top-level client Service
  connector.go # transport connector (TCP/QUIC/KCP/etc.)
  admin_api.go # client local admin API
  proxy/       # client-side proxy runners
  event/       # event system
  health/      # health checks
  visitor/     # visitor side for STCP/XTCP
pkg/           # shared packages
  config/      # config types, loading, validation (v1/ current, legacy/ INI support)
  msg/         # protocol message types + MachineInfo heartbeat extension
  auth/        # auth methods (token, oidc)
  audit/       # async login + relay connection audit recorder
  database/    # GORM + SQLite init, auto-migration, seed data
  geoip/       # embedded qqwry.dat IPv4 geolocation
  license/     # .sigil parsing, SM2/SM3 verification, reference issuer
  machinecode/ # AES-256-GCM sealed .supm machine fingerprint files
  models/      # GORM models: User, Role, UserRole, MachineAlias
  services/    # business logic: UserService, MachineAliasService
  nathole/     # STUN / NAT hole punching
  transport/   # connection transport layer
  proto/       # protocol codec
  plugin/      # plugin system (server/ + client/ subdirs)
  ssh/         # SSH tunnel gateway
  metrics/     # prometheus + in-memory metrics
  sdk/         # Go SDK for programmatic use
  util/        # http, log, net, vhost, tcpmux, xlog, machine, system, version, etc.
golib/         # low-level foundational libs (control, crypto, net, msg, io, log, pool, clock)
web/supnets/   # Vue 3 frontend for server dashboard
  src/api/     # client.js, user.js, machineAlias.js
  src/pages/   # page components
  src/stores/  # Pinia stores
  src/router/  # Vue Router config
assets/        # Go embed for static web assets (supnets + supnetc)
conf/          # example config templates (full examples in TOML)
plugins/       # plugin examples for server and client
test/e2e/      # e2e test infrastructure
```

### Core Flow

1. **Control connection**: each client opens a long-lived TCP (or KCP/QUIC/WebSocket/TLS) connection to the server. The server creates a `Control` per client.
2. **Proxy registration**: client sends `NewProxy` messages; server allocates ports/resources and creates proxy runners.
3. **Data connections**: when a user connects to an exposed port on the server, the server signals the client over the control channel; the client dials back a new "work connection" which gets joined (io.Copy-style) to the user's connection.
4. **Heartbeats**: `Ping/Pong` messages keep the control connection alive. SupNet extends these with `MachineInfo` (CPU/mem/disk/network) and `MachineAlias`.

### Proxy Types

Server-side (`server/proxy/`): TCP, UDP, HTTP, HTTPS, STCP (secret TCP), SUTP (secret UDP), XTCP (P2P hole punching), TCPMux.
Client-side (`client/proxy/`): general TCP, UDP, SUTP, XTCP.

### Server Service (`server/service.go`)

`Service` is the top-level server struct holding:
- Listeners for each transport (TCP, KCP, QUIC, WebSocket, TLS, SSH tunnel)
- `ctlManager` (ControlManager) — all active client control connections
- `pxyManager` (proxy.Manager) — all proxies
- `pluginManager` — HTTP plugin hooks
- `httpVhostRouter` — HTTP/HTTPS vhost routing
- `rc` (resource controller) — coordinates port pools, vhost routers, visitors, NAT hole punching
- `webServer` — HTTP dashboard + API (gorilla/mux)
- `db` — GORM SQLite handle (default file: `supnet.db`)
- `userService` / `userAPIService` — user + role management
- `authVerifier` — per-client auth (token, OIDC)
- `sshTunnelGateway` — SSH tunnel gateway
- `shellSessions` — remote shell sessions over tunnel

Connection flow: client connects → `HandleListener` → `handleConnection` → reads first message → dispatches by type (Login, NewWorkConn, NewVisitorConn, etc.)

### Dashboard API

Router: `gorilla/mux`, served on the web server port. Auth: HTTP Basic Auth via middleware (from `webServer.user` / `webServer.password`).

Core dashboard API in `server/dashboard_api.go`:
- `GET /healthz` — health check (no auth)
- `GET /api/serverinfo` — server info + stats
- `GET /api/proxies` — list all proxies
- `GET /api/proxy/{type}` — list proxies by type
- `GET /api/proxy/{type}/{name}` — get specific proxy
- `GET /api/traffic/{name}` — traffic data
- `DELETE /api/proxies` — delete proxies
- `GET /api/clients` — list connected clients
- `POST /api/clients/{id}/disconnect` — disconnect a client
- `GET /api/getProxsByRunId` — proxies by client run ID

Shell / terminal API (tunnelled over control connection):
- `POST /api/clients/{id}/shell/exec` — exec shell command
- `GET /api/clients/{id}/shell/output` — read shell output
- `GET /api/clients/{id}/shell/sessions` — list sessions
- `POST /api/clients/{id}/shell/input` — send input
- `POST /api/clients/{id}/shell/resize` — resize TTY

Audit API in `server/audit_api.go`:
- `GET /api/audit/logins` — login audit (user, IP, qqwry location, result, time)
- `GET /api/audit/connections` — relay connection audit (source, target, protocol, relay client, traffic, time)

License API in `server/license_api.go`:
- `GET /api/license/status` — machine code, active license, quota usage
- `GET /api/license/machine-code` — export the server machine fingerprint
- `POST /api/licenses/import` — verify and import a signed `.sigil`

User management API in `server/user_api.go`:
- `GET/POST /api/users` — list/create users
- `GET/PUT/DELETE /api/users/{id}` — get/update/delete user
- `PUT /api/users/{id}/status` — set status (normal/frozen/expired)
- `GET/PUT /api/users/{id}/roles` — get/assign roles
- `GET/POST /api/roles` — list/create roles
- `GET/PUT/DELETE /api/roles/{id}` — get/update/delete role

Machine alias API in `server/machine_alias_api.go`: CRUD for machine code aliases.

Two response envelope patterns coexist:
1. `{ Code int, Msg string }` — dashboard API style, Msg is often a JSON string
2. `{ code int, msg string, data ..., total ..., page ..., pageSize ... }` — user API style

### Plugin System

- **Server plugins** (`pkg/plugin/server/`): HTTP webhook-style hooks for Login, NewProxy, CloseProxy, Ping, NewWorkConn, NewUserConn.
- **Client plugins** (`pkg/plugin/client/`): local in-process plugins that extend proxy behavior — http2http, http2https, https2http, socks5, static_file, unix_domain_socket, http_proxy.

### Database

- Engine: SQLite via `gorm.io/driver/sqlite` (modernc.org pure-Go driver + mattn cgo fallback)
- DB file: `supnet.db` (in working directory by default)
- Initialized in `pkg/database/init.go` — `InitDatabase(db)` auto-migrates and seeds
- Default admin: `admin` / `admin123` (role `admin`, 10-year validity)
- Models: `User`, `Role`, `UserRole` (many-to-many), `MachineAlias`, `License`, `LicenseSetting`, `AuditLogin`, `AuditConnection`
- Password hashing: bcrypt (`pkg/services/user_service.go`)
- Status values: 1=normal, 2=frozen, 3=expired
- Proxy/runtime state is in-memory only, not persisted

### Config System

- Current schema is `v1` (`pkg/config/v1/`) with `ServerConfig` and `ClientConfig` structs.
- TOML format (parsed via `github.com/pelletier/go-toml/v2`). YAML/JSON also supported.
- `pkg/config/load.go` handles loading + validation + template rendering (env var substitution).
- Legacy INI format is supported via `pkg/config/legacy/` (converted to v1).
- Full reference configs: `conf/supnets_full_example.toml`, `conf/supnetc_full_example.toml`.

### Message Protocol

- All protocol messages live in `pkg/msg/msg.go`; low-level codec in `golib/msg/`.
- Messages are type-tagged structs, serialized as JSON with a type byte prefix.
- Core types: `Login`, `NewProxy`, `CloseProxy`, `NewWorkConn`, `Ping`, `Pong`, `NewUserConn`, `UDPPacket`, `NatHole*`, `ProxyConfigSync`.
- Shell types: `TypeShellExecReq`, `TypeShellOutput`, `TypeShellInput`, `TypeShellResize`, `TypeShellClose`.
- SupNet extends `Ping`/`Pong` with `MachineInfo` (CPU%, cores, mem total/used/%, disk total/used/%, network interfaces, OS, arch, hostname) and `MachineAlias`.

### Frontend

Stack: Vue 3 (Options API), Vue Router 4, Pinia, Ant Design Vue v4, Axios, ECharts v6, xterm.js, Webpack 5. Language: JavaScript (not TypeScript).

Key directories under `web/supnets/src/`:
- `api/` — axios API modules (client.js, user.js, machineAlias.js)
- `pages/` — route page components
- `components/` — reusable components
- `stores/` — Pinia state stores
- `router/` — Vue Router config
- `layouts/` — layout components
- `utils/` — JS utilities
- `config/` — config constants

## Key Conventions

- Module path: `supnet` (not a GitHub URL — local module)
- Build tags: `-tags frps` for server binary, `-tags frpc` for client binary (used by `assets/` embed to include only the right static files)
- `go 1.25.0` minimum
- LDFLAGS inject `Version`, `BuildTime`, `GitCommit` into main package
- The codebase retains many FRP copyright headers from the upstream fatedier/frp project
- Copyright header is Apache 2.0, original author fatedier

## Configuration Files

- `supnets.toml` — active/dev server config
- `supnetc.toml` — active/dev client config
- `simple-supnets.toml` — minimal server example
- `conf/supnets_full_example.toml` — full server config reference
- `conf/supnetc_full_example.toml` — full client config reference
- `.golangci.yml` — linter configuration
