package logger

import (
	"io"
	"log"
	"os"
	"github.com/lucadibello/Wiremap/recorder/internal/config"
)

func New(config config.Config) *log.Logger {
	// Create logger
	logger := log.New(os.Stdout, config.Logger.Prefix+" ", log.LstdFlags)

	// Check if the log file is set
	if config.Logger.LogFilePath != "" {
		// Create file
		file, err := os.OpenFile(config.Logger.LogFilePath, os.O_CREATE|os.O_APPEND|os.O_WRONLY, 0644)
		if err != nil {
			// Print error
			logger.Println(err)
		}

		// Create multi writer (log both to file and stdout)
		mw := io.MultiWriter(os.Stdout, file)

		// Set output to file
		logger.SetOutput(mw)
	}

	// Return the logger
	return logger
}
