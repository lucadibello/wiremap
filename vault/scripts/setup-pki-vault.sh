# Initialize Vault + extract root token + unseal keys
vault operator init | grep -E "Unseal Key|Root Token"

# Unseal Vault
vault operator unseal <unseal_key_1>
vault operator unseal <unseal_key_2>
vault operator unseal <unseal_key_3>

# Login with root token
vault login <root_token>

# Now, enable PKI secrets engine (https://developer.hashicorp.com/vault/tutorials/secrets-management/pki-engine)
vault secrets enable pki

# Generate CA certificate and private key Vault will use to sign certificates.
vault write -field=certificate pki/root/generate/internal \
  common_name="localhost" \
  ttl=8760h

# Configure the CA and CRL URLs
vault write pki/config/urls \
    issuing_certificates="https://localhost:8200/v1/pki/ca" \
    crl_distribution_points="https://localhost:8200/v1/pki/crl"

# Create a role named "grpc" that will be used by gRPC clients
vault write pki/roles/grpc \
    allowed_domains="localhost" \
    allow_subdomains=true \
    max_ttl="720h"