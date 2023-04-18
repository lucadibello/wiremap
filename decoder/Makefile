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

# Generates JWT RSA keypair
generate-jwt-keypair:
	@echo "Generating JWT RSA keypair..."
	@ssh-keygen -t rsa -b 4096 -m PEM -f jwtRS256.key -q -N ""
	@openssl rsa -in jwtRS256.key -pubout -outform PEM -out jwtRS256.key.pub
	@mkdir -p configs/keys
	@mv jwtRS256.key configs/keys/jwtRS256.key
	@mv jwtRS256.key.pub configs/keys/jwtRS256.key.pub

# Start the application
start:
	@echo "Starting decoder..."
	@go run cmd/decoder/main.go
	@echo "Done!"

# Run the build and generate commands
all: generate build