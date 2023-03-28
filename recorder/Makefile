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

# Generate the ent ORM schema
generate_ent:
	@echo "Generating ent schema..."
	@go generate ./ent
	@echo "Done!"
	
# Generate the GraphQL schema and resolvers
generate_graphql:
	@echo "Generating GraphQL schema..."
	@go run github.com/99designs/gqlgen
	@echo "Done!"

# Generate all
generate: generate_ent generate_graphql

# Run the build and generate commands
all: generate build