package routes

import (
	"fmt"
	"net/http"

	"github.com/julienschmidt/httprouter"
)

func Upload(w http.ResponseWriter, r *http.Request, p httprouter.Params) {
	// Get JWT token from url parameter
	token := p.ByName("token")

	// Ensure that the token is a valid JWT token
	fmt.Println(token)
}
