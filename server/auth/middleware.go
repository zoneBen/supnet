package auth

import (
	"context"
	"encoding/json"
	"net/http"
	"strings"
)

type contextKey string

const userContextKey contextKey = "user"

func Middleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Cache-Control", "no-store, no-cache, must-revalidate")
		w.Header().Set("Pragma", "no-cache")

		authHeader := r.Header.Get("Authorization")
		if authHeader == "" {
			writeUnauthorized(w, "未提供认证令牌")
			return
		}

		parts := strings.SplitN(authHeader, " ", 2)
		if len(parts) != 2 || !strings.EqualFold(parts[0], "Bearer") {
			writeUnauthorized(w, "认证令牌格式错误")
			return
		}

		userCtx, err := ParseToken(parts[1])
		if err != nil {
			writeUnauthorized(w, "认证令牌无效或已过期")
			return
		}

		ctx := context.WithValue(r.Context(), userContextKey, userCtx)
		next.ServeHTTP(w, r.WithContext(ctx))
	})
}

func GetUserFromContext(r *http.Request) (*UserContext, bool) {
	userCtx, ok := r.Context().Value(userContextKey).(*UserContext)
	return userCtx, ok
}

func RequirePermission(w http.ResponseWriter, r *http.Request, code string) bool {
	userCtx, ok := GetUserFromContext(r)
	if !ok {
		writeForbidden(w, "未登录")
		return false
	}
	if !userCtx.HasPermission(code) {
		writeForbidden(w, "无操作权限")
		return false
	}
	return true
}

type apiError struct {
	Code int    `json:"code"`
	Msg  string `json:"msg"`
}

func writeUnauthorized(w http.ResponseWriter, msg string) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusUnauthorized)
	_ = json.NewEncoder(w).Encode(apiError{Code: 401, Msg: msg})
}

func writeForbidden(w http.ResponseWriter, msg string) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusForbidden)
	_ = json.NewEncoder(w).Encode(apiError{Code: 403, Msg: msg})
}
