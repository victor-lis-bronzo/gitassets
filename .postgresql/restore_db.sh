#!/bin/bash

# Load environment variables from .env if it exists
if [ -f .env ]; then
    echo "Loading variables from .env..."
    export $(grep -v '^#' .env | xargs)
fi

# Set defaults if not defined in .env
: "${POSTGRES_USER:=victorlisbro}"
: "${POSTGRES_DB:=gitcards}"

if [ -f "backup_gitcards.dump" ]; then
    echo "Restoring database from backup_gitcards.dump..."
    echo "User: $POSTGRES_USER"
    echo "Database: $POSTGRES_DB"
    
    docker exec -i -e PGPASSWORD="$POSTGRES_PASSWORD" gitcards_postgres_db pg_restore -U "$POSTGRES_USER" -d "$POSTGRES_DB" --clean --if-exists < backup_gitcards.dump
    echo "Restore complete."
else
    echo "Error: backup_gitcards.dump not found."
fi