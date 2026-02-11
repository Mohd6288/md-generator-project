#!/bin/bash
echo "Starting AI Markdown Generator Frontend..."
echo ""
echo "Frontend will be available at: http://localhost:8000"
echo ""
cd frontend
python3 -m http.server 8000
