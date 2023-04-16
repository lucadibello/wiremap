generate_certs: ## Create certificates to encrypt the gRPC connection
	@echo "Creating certificates..."
	@openssl genrsa -out ca.key 4096
	@openssl req -new -x509 -key ca.key -sha256 -subj "/C=CH/ST=CH/OU=Wiremap" -days 365 -out ca.cert
	@openssl genrsa -out service.key 4096
	@openssl req -new -key service.key -out service.csr -config certificate.conf
	@openssl x509 -req -in service.csr -CA ca.cert -CAkey ca.key -CAcreateserial -out service.pem -days 365 -sha256 -extfile certificate.conf -extensions req_ext
	@mkdir -p certs
	@mv ca.cert certs/ca.cert
	@mv service.pem certs/service.pem
	@mv service.key certs/service.key
	@rm ca.key
	@rm ca.srl
	@rm service.csr
	@echo "Certificates created."

start_vault: ## Start a local Vault server
	@echo "Starting Vault..."
	@docker run \
		--name vault \
		--detach \
		--cap-add=IPC_LOCK \
		--volume $(PWD)/certs:/certs \
		-e 'VAULT_LOCAL_CONFIG={"ui":true,"default_lease_ttl":"168h","max_lease_ttl":"720h","disable_mlock":true,"storage":{"file":{"path":"/vault/data"}},"listener":[{"tcp":{"address":"localhost:8200","tls_cert_file":"/certs/service.pem","tls_key_file":"/certs/service.key"}}]}' \
		-e 'VAULT_DEV_ROOT_TOKEN_ID=Wiremap' \
		-e 'VAULT_ROOT_TOKEN=Wiremap'
		-e 'VAULT_ADDR=https://localhost:8200' \
		-e 'VAULT_CACERT=/certs/ca.cert'
		-e 'VAULT_CAPATH=/certs/ca.cert' \
		-e 'VAULT_SKIP_VERIFY=true' \
		-p 8200:8200 \
		hashicorp/vault server
	@echo "Vault started."

reset_vault: ## Reset the Vault server
	@echo "Resetting Vault..."
	@docker stop vault
	@docker rm vault
	@echo "Vault reset."

vault_health_check:
	@echo "Checking Vault health..."
	@curl --cacert './certs/ca.cert' -H "X-Vault-Request: true" https://0.0.0.0:8200/v1/sys/seal-status --verbose --no-alpn
	@echo "Vault health checked."

test_vault:
	curl \
    --cacert ca.cert \
    --header "X-Vault-Token: Wiremap" \
    --request POST \
    --data @config/vault-cn.json \
    https://localhost:8200/v1/pki/issue/grpc

start: start_vault setup_vault ## Start the Vault server and setup the PKI engine