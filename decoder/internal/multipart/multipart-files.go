package multipart

import (
	"io"
	"mime/multipart"
	"os"
	"path/filepath"
)

func ExtractFile(file multipart.File, dst string, namePattern string, header *multipart.FileHeader, progressCallback func(float32)) (*os.File, error) {
	// Save file in queue directory with a unique name
	ext := filepath.Ext(header.Filename)
	tempFile, err := os.CreateTemp(dst, namePattern+ext)
	if err != nil {
		return nil, err
	}
	defer tempFile.Close()

	// Create counter + buffer of 1MB
	remainingBytes := header.Size
	buffer := make([]byte, 1024*1024)

	// Read file in chunks of 1MB
	for remainingBytes > 0 {
		if remainingBytes < 1024*1024 {
			buffer = make([]byte, remainingBytes)
		}

		// Read chunk + update remaining bytes
		_, err := file.Read(buffer)
		if err != nil {
			if err == io.EOF {
				break
			}
			return nil, err
		}
		remainingBytes -= int64(len(buffer))

		// Write chunk to file
		_, err = tempFile.Write(buffer)
		if err != nil {
			return nil, err
		}

		// Call progress callback
		if progressCallback != nil {
			// Compute decimal progress
			progressCallback(float32(header.Size-remainingBytes) / float32(header.Size))
		}
	}

	// Return file
	return tempFile, nil
}
