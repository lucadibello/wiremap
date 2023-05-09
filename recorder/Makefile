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
	@rm ./internal/graph/schemas/ent.graphql
	@go generate .
	@echo "Done!"
	@make composer
	@echo "All generated."

# Run the build and generate commands
all: generate build