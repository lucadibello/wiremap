# Ensure that docker is running + there is a container named "vault"

# Check if docker is running
if ! docker info > /dev/null 2>&1; then
    echo "Docker is not running. Please start docker and try again."
    exit 1
fi

# Check if there is a container named "vault"
if ! docker ps -a | grep -q vault; then
    echo "There is no container named 'vault'. Please create one and try again."
    exit 1
fi

# Check if there is a container named "vault" that is running
if ! docker ps | grep -q vault; then
    echo "There is no container named 'vault' that is running. Please start it and try again."
    exit 1
fi