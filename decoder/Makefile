# Build application
build:
	@echo "Building decoder..."
	@go build -o bin/$(NAME) cmd/decoder/main.go
	@echo "Done!"

# Generate the GraphQL schema and resolvers
generate:
	@echo "Generating GraphQL schema..."
	@go run github.com/99designs/gqlgen
	@echo "Done!"

# Start the application
start:
	@echo "Starting decoder..."
	@go run cmd/decoder/main.go
	@echo "Done!"

# Run the build and generate commands
all: generate build