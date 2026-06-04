#!/bin/bash
# Start the AIMSight landing page locally (macOS / Linux)
cd "$(dirname "$0")"
PORT="${1:-8080}"
echo ""
echo "  AIMSight landing page"
echo "  Open: http://localhost:${PORT}"
echo "  Stop:  Ctrl+C"
echo ""
python3 -m http.server "$PORT"
