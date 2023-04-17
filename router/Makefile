# Build supergraph
build:
	@echo "[!] Building the supergraph..."
	rover supergraph compose --config ./supergraph.yaml --output wiremap-supergraph.graphql
	@echo "[!] Supergraph built!"

# Start the router
start:
	@echo "[!] Starting the router in production mode..."
	./router --config config.prod.yaml  --supergraph wiremap-supergraph.graphql --anonymous-telemetry-disabled
	@echo "[!] Router stopped!"

# Start the router in development mode
dev:
	@echo "[!] Starting the router in development mode..."
	./router --dev --config config.dev.yaml --supergraph wiremap-supergraph.graphql --anonymous-telemetry-disabled
	@echo "[!] Router stopped!"



# Build + start the router
run: build start
