#!/bin/bash
trap "kill 0" EXIT

echo "Starting Backend (Port 5328)..."
./backend/venv/bin/python3 backend/app.py &

echo "Starting Frontend (Port 3000)..."
npm run dev &

wait