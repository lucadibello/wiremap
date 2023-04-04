# Build supergraph
build:
	@echo "[!] Building the supergraph..."
	rover supergraph compose --config ./supergraph.yaml --output wiremap-supergraph.graphql
	@echo "[!] Supergraph built!"

# Start the router
start:
	@echo "[!] Starting the router in production mode..."
	./router --supergraph wiremap-supergraph.graphql
	@echo "[!] Router stopped!"

# Start the router in development mode
dev:
	@echo "[!] Starting the router in development mode..."
	./router --dev --supergraph wiremap-supergraph.graphql
	@echo "[!] Router stopped!"



# Build + start the router
run: build start
