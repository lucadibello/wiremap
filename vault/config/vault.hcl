ui = true
default_lease_ttl = "168h"
max_lease_ttl = "720h"
disable_mlock = true

storage "file" {
  path = "/vault/data"
}

listener "tcp" {
  address = "localhost:8200"
  tls_cert_file = "/certs/service.pem"
  tls_key_file = "/certs/service.key"
}