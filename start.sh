#!/bin/bash

# Find free ports
BACKEND_PORT=$(python3 -c "import socket; s=socket.socket(); s.bind(('',0)); print(s.getsockname()[1]); s.close()")
FRONTEND_PORT=$(python3 -c "import socket; s=socket.socket(); s.bind(('',0)); print(s.getsockname()[1]); s.close()")

echo ""
echo "Starting SimpleBot..."
echo "  Backend:  http://127.0.0.1:$BACKEND_PORT"
echo "  Frontend: http://localhost:$FRONTEND_PORT"
echo ""

# Start backend
cd backend
source .venv/bin/activate
FLASK_PORT=$BACKEND_PORT python app.py &
BACKEND_PID=$!
cd ..

# Wait for backend to be ready
sleep 2

# Start frontend with explicit port and API URL
cd frontend
PORT=$FRONTEND_PORT REACT_APP_API_URL="http://127.0.0.1:$BACKEND_PORT" npm start &
FRONTEND_PID=$!
cd ..

# Cleanup on exit
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null" EXIT

echo ""
echo "Press Ctrl+C to stop both servers"
wait
