package supnetc

import (
	"embed"

	"supnet/assets"
)

//go:embed static/*
var content embed.FS

func init() {
	assets.Register(content)
}
