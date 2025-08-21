#!/bin/bash
set -e

echo "Installing dependencies..."
npm install

COMPOSE_FILE="docker-compose.dev.yaml"
DB_CONTAINER="postgres"
DB_USER="postgres"
DB_PORT=5432

#  Start Docker Compose services
docker compose -f "$COMPOSE_FILE" up -d

#  Wait for PostgreSQL to be ready
echo "Waiting for PostgreSQL to be ready on port $DB_PORT..."
until docker exec "$DB_CONTAINER" pg_isready -U "$DB_USER" > /dev/null 2>&1; do
    echo "PostgreSQL not ready yet, retrying..."
    sleep 2
done
echo "PostgreSQL is ready on port $DB_PORT"

#  Prisma migrations
echo "Applying Prisma migrations and generating client..."
npx prisma migrate deploy
npx prisma generate --no-hints

#  Start the backend
echo "Starting the application..."
npm run dev
