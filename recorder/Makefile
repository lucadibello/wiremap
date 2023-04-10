# Build application
build:
	@echo "Building recorder..."
	@go build -o bin/$(NAME) cmd/recorder/main.go
	@echo "Done!"

# Start the application
start:
	@echo "Starting recorder..."
	@go run cmd/recorder/main.go
	@echo "Done!"

# Generate all
generate:
	@echo "Generating..."
	@go generate .
	@echo "Done!"

# Run the build and generate commands
all: generate build