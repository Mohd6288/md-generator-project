# Quick Start Guide

## Step-by-Step Setup

### 1. Install Prerequisites

**Install Ollama:**
- Visit https://ollama.ai and download for your OS
- Follow the installation instructions

**Download the AI Model:**
```bash
ollama pull gpt-oss:20b
```

**Install Python Dependencies:**
```bash
cd backend
pip install -r requirements.txt
```

### 2. Start the Application

**Option A: Using Start Scripts (Recommended)**

**Windows:**
1. Double-click `start-backend.bat` (or run in terminal)
2. Open a new terminal and double-click `start-frontend.bat`
3. Open browser to http://localhost:8000

**Linux/Mac:**
1. Open terminal and run: `./start-backend.sh`
2. Open new terminal and run: `./start-frontend.sh`
3. Open browser to http://localhost:8000

**Option B: Manual Start**

Terminal 1 - Start Ollama (if not running):
```bash
ollama serve
```

Terminal 2 - Start Backend:
```bash
cd backend
python app.py
```

Terminal 3 - Start Frontend:
```bash
cd frontend
python -m http.server 8000
```

### 3. Use the Application

1. Open http://localhost:8000 in your browser
2. Enter a topic (e.g., "Python Best Practices")
3. Add optional context
4. Click "Generate Markdown"
5. Edit if needed
6. Download your file

## Troubleshooting

**"Connection refused" error:**
- Make sure Ollama is running: `ollama serve`
- Check backend is running on port 5000

**"Model not found" error:**
- Pull the model: `ollama pull gpt-oss:20b`
- Verify: `ollama list`

**Port already in use:**
- Change port in start scripts or run manually with different port
- Frontend: `python -m http.server 8001`

## Tips

- Use descriptive topics for better results
- Add context for more specific outputs
- You can edit the generated markdown before downloading
- Generated files are saved in the `generated_files/` folder when using the save API

## Need Help?

Check the main README.md file for detailed documentation.
