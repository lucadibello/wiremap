# Generate gRPC code from proto files
generate:
	@echo "Generating gRPC code..."
	@protoc --go_out=. \
		--go_opt=paths=source_relative \
		--go-grpc_out=. \
		--go-grpc_opt=paths=source_relative \
		./services/recorder/recorder.proto
	@echo "Done!"