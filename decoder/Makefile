# Build application
build:
	@echo "Building decoder..."
	@go build -o bin/$(NAME) main.go
	@echo "Done!"

# Generate the GraphQL schema and resolvers
generate:
	@echo "Generating GraphQL schema..."
	@go run github.com/99designs/gqlgen
	@echo "Done!"

# Run the build and generate commands
all: generate build