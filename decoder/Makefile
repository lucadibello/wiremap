# Makefile to simplify the build process
build:
	@echo "Building..."
	@go build -o bin/$(NAME) main.go
	@echo "Done!"
generate:
	@echo "Generating..."
	@go run github.com/99designs/gqlgen
	@echo "Done!"