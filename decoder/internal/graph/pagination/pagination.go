package pagination

import (
	"encoding/base64"
	"fmt"
)

const (
	// CursorFormat is the format of the cursor
	cursorFormat = "gid://wiremap/Packet/%s"
)

// NewCursor returns a base64 encoded cursor for the given string index
func NewCursor(index string) string {
	return base64.StdEncoding.EncodeToString([]byte(fmt.Sprintf(cursorFormat, index)))
}
