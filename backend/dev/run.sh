#!/bin/bash

# Install dependencies
npm install

# Start Postgres if not already running
if [ ! "$(docker ps -q -f name=postgres)" ]; then
    if [ "$(docker ps -aq -f name=postgres)" ]; then
        # Cleanup old stopped container
        docker rm postgres
    fi
    docker run --name postgres \
        -e POSTGRES_PASSWORD=postgres \
        -e POSTGRES_DB=ikea \
        -p 5432:5432 \
        -d postgres
fi

echo "Waiting for PostgreSQL to be ready..."
until docker exec postgres pg_isready -U postgres > /dev/null 2>&1; do
    sleep 1
done
echo "PostgreSQL is ready on port 5432"

# Prisma setup and apply migrations
npx prisma migrate deploy
npx prisma generate
npx prisma db seed

# Start the application
npm run dev