package auth

import (
	"errors"
	"time"

	"github.com/golang-jwt/jwt/v5"
)

type UserContext struct {
	UserID      string
	LoginName   string
	Roles       []string
	Permissions []string
}

func (u *UserContext) HasPermission(code string) bool {
	for _, p := range u.Permissions {
		if p == code {
			return true
		}
	}
	return false
}

func (u *UserContext) HasAnyPermission(codes []string) bool {
	for _, code := range codes {
		if u.HasPermission(code) {
			return true
		}
	}
	return false
}

type Claims struct {
	UserID      string   `json:"userId"`
	LoginName   string   `json:"loginName"`
	Roles       []string `json:"roles"`
	Permissions []string `json:"permissions"`
	jwt.RegisteredClaims
}

var jwtSecret []byte
var tokenExpiry = 24 * time.Hour

func InitJWT(secret string) {
	if secret == "" {
		secret = generateDefaultSecret()
	}
	jwtSecret = []byte(secret)
}

func generateDefaultSecret() string {
	return "supnet-default-jwt-secret-key-change-in-production"
}

func GenerateToken(userCtx *UserContext) (string, error) {
	claims := Claims{
		UserID:      userCtx.UserID,
		LoginName:   userCtx.LoginName,
		Roles:       userCtx.Roles,
		Permissions: userCtx.Permissions,
		RegisteredClaims: jwt.RegisteredClaims{
			ExpiresAt: jwt.NewNumericDate(time.Now().Add(tokenExpiry)),
			IssuedAt:  jwt.NewNumericDate(time.Now()),
			Issuer:    "supnet",
		},
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	return token.SignedString(jwtSecret)
}

func ParseToken(tokenString string) (*UserContext, error) {
	token, err := jwt.ParseWithClaims(tokenString, &Claims{}, func(token *jwt.Token) (interface{}, error) {
		if _, ok := token.Method.(*jwt.SigningMethodHMAC); !ok {
			return nil, errors.New("unexpected signing method")
		}
		return jwtSecret, nil
	})

	if err != nil {
		return nil, err
	}

	if claims, ok := token.Claims.(*Claims); ok && token.Valid {
		return &UserContext{
			UserID:      claims.UserID,
			LoginName:   claims.LoginName,
			Roles:       claims.Roles,
			Permissions: claims.Permissions,
		}, nil
	}

	return nil, errors.New("invalid token")
}
