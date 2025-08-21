#!/bin/bash
set -e

echo "Installing dependencies..."
npm install

#  Start client
echo "Starting client..."
npm run dev