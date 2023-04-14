package grpc

import (
	"sync"
)

type recorderServer struct {
	mu sync.Mutex
}
