package routes

import (
	"net/http"
)

func Health(w http.ResponseWriter, r *http.Request) {
	// Status response: {"status":"UP"}
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	w.Write([]byte(`{"status":"UP"}`))
}
