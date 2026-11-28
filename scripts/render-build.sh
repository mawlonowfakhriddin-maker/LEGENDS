#!/usr/bin/env bash
set -euo pipefail

echo "Installing dependencies..."
npm install --include=dev --legacy-peer-deps

echo "Typechecking..."
npm run lint

echo "Building frontend and server bundle for Render..."
npm run build:render

echo "Render build completed successfully."
