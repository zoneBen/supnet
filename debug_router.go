package main

import (
	"net/http"
	"fmt"
	"github.com/gorilla/mux"
)

func main() {
	r := mux.NewRouter()
	subRouter := r.NewRoute().Subrouter()

	// add middleware would be here

	// our handler
	subRouter.PathPrefix("/").HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		fmt.Printf("PATH=%v\n", r.URL.Path)
		if r.URL.Path == "/" {
			fmt.Println("Redirecting")
			http.Redirect(w, r, "/static/", http.StatusMovedPermanently)
			return
		}
		fmt.Println("not redirecting")
		w.WriteHeader(200)
		w.Write([]byte("<html><body>static</body></html>"))
	})

	// test req
	req, err := http.NewRequest("GET", "/", nil)
	if err != nil {
		panic(err)
	}
	w := &mockResponseWriter{}
	
	r.ServeHTTP(w, req)
	
	fmt.Println("---")
	fmt.Printf("Status code: %v\n", w.statusCode)
	fmt.Printf("Header Location: %v\n", w.headers.Get("Location"))
}

type mockResponseWriter struct {
	http.ResponseWriter
	statusCode int
	headers    http.Header
}

func (w *mockResponseWriter) WriteHeader(code int) {
	w.statusCode = code
}

func (w *mockResponseWriter) Header() http.Header {
	if w.headers == nil {
		w.headers = http.Header{}
	}
	return w.headers
}

func (w *mockResponseWriter) Write(b []byte) (int, error) {
	return len(b), nil
}
