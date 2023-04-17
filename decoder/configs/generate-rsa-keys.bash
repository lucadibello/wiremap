# Automatically generate RSA keys for the JWT authentication
# This script is called by the Dockerfile

# Generate the private key inside "keys" folder
ssh-keygen -t rsa -b 4096 -m PEM -f jwtRS256.key -q -N ""

# Generate the public key
openssl rsa -in jwtRS256.key -pubout -outform PEM -out jwtRS256.key.pub

# Create "keys" folder if it doesn't exist
mkdir -p ./keys

# Move the keys to the "keys" folder
mv jwtRS256.key ./keys
mv jwtRS256.key.pub ./keys