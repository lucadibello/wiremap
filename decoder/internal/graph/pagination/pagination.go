package pagination

import (
	"encoding/base64"
	"fmt"
	"strconv"
	"strings"
)

type Cursor struct {
	Index  string
	FlowID int64
}

const (
	// CursorFormat is the format of the cursor
	cursorFormat = "wiremap|%s|%s"
)

// NewCursor returns a base64 encoded cursor for the given string index
func NewCursor(index string, timestamp string) string {
	return base64.StdEncoding.EncodeToString([]byte(fmt.Sprintf(cursorFormat, index, timestamp)))
}

// DecodeCursor decodes the given cursor and returns the index
func DecodeCursor(cursor *string) (*Cursor, error) {
	// Decode the cursor
	decoded, err := base64.StdEncoding.DecodeString(*cursor)
	if err != nil {
		return nil, err
	}

	// Print decoded cursor
	fmt.Println(string(decoded))

	// Split the cursor
	split := strings.Split(string(decoded), "|")
	if len(split) != 3 {
		return nil, fmt.Errorf("invalid cursor format")
	}

	// Convert split[2] to int64
	flowId, err := strconv.ParseInt(split[2], 10, 64)
	if err != nil {
		return nil, fmt.Errorf("invalid cursor format")
	}
	// Return the index
	return &Cursor{
		Index:  split[1],
		FlowID: flowId,
	}, nil
}
