generate-cert: ## Create certificate to encrypt the gRPC connection
	@echo "Creating certificate..."
	@openssl genrsa -out ca.key 4096
	@openssl req -new -x509 -key ca.key -sha256 -subj "/C=CH/ST=CH/OU=Wiremap" -days 365 -out ca.cert
	@openssl genrsa -out service.key 4096
	@openssl req -new -key service.key -out service.csr -config certificate.conf
	@openssl x509 -req -in service.csr -CA ca.cert -CAkey ca.key -CAcreateserial -out service.pem -days 365 -sha256 -extfile certificate.conf -extensions req_ext
	@mkdir -p recorder/certs
	@mkdir -p decoder/certs
	@mv ca.cert decoder/certs/ca.cert
	@mv service.pem recorder/certs/service.pem
	@mv service.key recorder/certs/service.key
	@rm ca.key
	@rm ca.srl
	@rm service.csr
	@echo "Certificate created."
