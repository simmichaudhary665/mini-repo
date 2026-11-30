#!/usr/bin/env bash
# One-command start script: ./start-dev.sh
# Creates .env from .env.example if missing, then builds and starts all containers.
set -e
cd "$(dirname "$0")"

if ! docker info >/dev/null 2>&1; then
  echo "Docker is not running. Please start Docker Desktop and try again."
  exit 1
fi

if [ ! -f .env ]; then
  echo "No .env found - creating one from .env.example"
  cp .env.example .env
fi

echo "Starting MiniShop -> open http://localhost:5173"
docker compose up --build
