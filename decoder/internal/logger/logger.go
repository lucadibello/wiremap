package logger

import (
	"decoder/internal/config"
	"log"
	"os"
)

func New(config config.Config) *log.Logger {
	// Create logger
	logger := log.New(os.Stdout, "", log.LstdFlags)

	// Check if the log file is set
	if config.Logger.LogFilePath != "" {
		// Create file
		file, err := os.OpenFile(config.Logger.LogFilePath, os.O_CREATE|os.O_APPEND|os.O_WRONLY, 0644)
		if err != nil {
			// Print error
			logger.Println(err)
		}

		// Set output to file
		logger.SetOutput(file)
	}

	// Return the logger
	return logger
}
