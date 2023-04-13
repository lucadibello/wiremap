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

composer:
	@echo "Composing GraphQL schemas..."
	@go run cmd/composer/main.go
	@echo "Done!"

# Generate all
generate:
	@echo "Generating..."
	@go generate .
	@echo "Done!"
	@make composer
	@echo "All generated."

# Generate gRPC code from proto files
generate-grpc:
	@echo "Generating gRPC code..."
	@protoc --go_out=. \
		--go_opt=paths=source_relative \
		--go-grpc_out=. \
		--go-grpc_opt=paths=source_relative \
		./internal/grpc/recorder/recorder.proto
	@echo "Done!"

# Run the build and generate commands
all: generate build