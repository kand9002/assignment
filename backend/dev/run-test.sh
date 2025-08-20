#!/bin/bash
set -e

TEST_DB="ikea_test"
POSTGRES_CONTAINER="postgres"

# Start Postgres container if not running
if [ ! "$(docker ps -q -f name=$POSTGRES_CONTAINER)" ]; then
    if [ "$(docker ps -aq -f name=$POSTGRES_CONTAINER)" ]; then
        echo "Removing old stopped container..."
        docker rm $POSTGRES_CONTAINER
    fi
    echo "Starting new Postgres container..."
    docker run --name $POSTGRES_CONTAINER \
        -e POSTGRES_PASSWORD=postgres \
        -e POSTGRES_DB=ikea \
        -p 5432:5432 \
        -d postgres
else
    echo "Postgres container is already running."
fi

echo "Waiting for PostgreSQL to be ready..."
until docker exec $POSTGRES_CONTAINER pg_isready -U postgres > /dev/null 2>&1; do
    sleep 1
done
echo "PostgreSQL is ready."

# Create test database if it doesn't exist
echo "Checking if test database '$TEST_DB' exists..."
DB_EXISTS=$(docker exec -i $POSTGRES_CONTAINER psql -U postgres -tAc "SELECT 1 FROM pg_database WHERE datname='$TEST_DB'")
if [ "$DB_EXISTS" != "1" ]; then
    echo "Creating test database '$TEST_DB'..."
    docker exec -i $POSTGRES_CONTAINER psql -U postgres -c "CREATE DATABASE $TEST_DB;"
else
    echo "Test database '$TEST_DB' already exists."
fi

# Run tests
echo "Running tests..."
npx cross-env NODE_ENV=test node --experimental-vm-modules node_modules/jest/bin/jest.js --runInBand