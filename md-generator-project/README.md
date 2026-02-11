# AI Markdown Generator

A user-friendly web application that generates structured markdown files using AI (Ollama with gpt-oss:20b model).

## Features

- 🤖 AI-powered markdown generation using Ollama
- 📝 Template library with ready-to-use markdown documents
- ✏️ Live markdown editor with preview
- 👁️ Real-time preview of generated markdown
- 💾 Direct download of generated files
- 🎨 Beautiful, responsive user interface
- ⚡ Fast and simple to use

## Project Structure

```
md-generator-project/
├── backend/
│   ├── app.py              # Flask backend server
│   └── requirements.txt    # Python dependencies
├── frontend/
│   ├── index.html          # Main HTML interface
│   ├── style.css           # Styling
│   └── script.js           # Frontend logic
├── generated_files/        # Storage for generated markdown files
└── README.md               # This file
```

## Prerequisites

Before running this project, make sure you have:

1. **Python 3.8+** installed
2. **Ollama** installed and running
3. **gpt-oss:20b** model downloaded in Ollama

### Installing Ollama

Visit [https://ollama.ai](https://ollama.ai) and follow the installation instructions for your operating system.

### Downloading the Model

```bash
ollama pull gpt-oss:20b
```

## Installation

### 1. Install Python Dependencies

Navigate to the backend directory and install required packages:

```bash
cd backend
pip install -r requirements.txt
```

Or install manually:

```bash
pip install flask flask-cors ollama
```

## Running the Application

### Step 1: Start Ollama (if not already running)

```bash
ollama serve
```

### Step 2: Start the Backend Server

Open a new terminal and run:

```bash
cd backend
python app.py
```

The backend will start on `http://localhost:5000`

### Step 3: Start the Frontend Server

Open another terminal and run:

```bash
cd frontend
python -m http.server 8000
```

Or if you have Node.js installed:

```bash
npx serve
```

### Step 4: Access the Application

Open your web browser and navigate to:

```
http://localhost:8000
```

## Usage

### Option 1: Load a Template
1. **Select Template**: Choose from available templates in the dropdown menu (e.g., "Vercel Web Analytics")
2. **Review & Edit**: 
   - Use the "Edit" tab to modify the template content
   - Use the "Preview" tab to see how it will look rendered
3. **Download**: Enter a filename and click "Download Markdown"

### Option 2: Generate with AI
1. **Enter a Topic**: Type the main topic or title for your markdown document
2. **Add Context** (optional): Provide additional details or requirements
3. **Generate**: Click "Generate Markdown" and wait for the AI to create your document
4. **Review & Edit**: 
   - Use the "Edit" tab to modify the generated markdown
   - Use the "Preview" tab to see how it will look rendered
5. **Download**: Enter a filename and click "Download Markdown"

## Example Topics

- "Python Best Practices Guide"
- "Introduction to Machine Learning"
- "API Documentation Template"
- "Project README Structure"
- "Tutorial: Getting Started with Docker"

## API Endpoints

### GET /api/templates
Returns list of available markdown templates

**Response:**
```json
{
  "success": true,
  "templates": [
    {
      "id": "vercel-web-analytics",
      "name": "Vercel Web Analytics",
      "filename": "vercel-web-analytics.md"
    }
  ]
}
```

### GET /api/templates/:template_id
Returns content of a specific template

**Response:**
```json
{
  "success": true,
  "content": "# Template content...",
  "template_id": "vercel-web-analytics"
}
```

### POST /api/generate
Generates markdown content using Ollama

**Request:**
```json
{
  "prompt": "Topic or title",
  "context": "Additional context"
}
```

**Response:**
```json
{
  "success": true,
  "markdown": "# Generated content..."
}
```

### POST /api/save
Saves markdown content to a file

**Request:**
```json
{
  "content": "markdown content",
  "filename": "document.md"
}
```

## Troubleshooting

### Backend won't start
- Make sure Python dependencies are installed: `pip install -r requirements.txt`
- Check if port 5000 is available

### "Failed to connect to server" error
- Ensure the backend is running on port 5000
- Check your firewall settings

### Ollama connection errors
- Make sure Ollama is running: `ollama serve`
- Verify the model is installed: `ollama list`
- Try pulling the model again: `ollama pull gpt-oss:20b`

### Frontend not loading
- Make sure you're accessing the correct URL (default: `http://localhost:8000`)
- Try a different port if 8000 is occupied: `python -m http.server 8001`

## Customization

### Change the AI Model

Edit `backend/app.py` and modify the model name:

```python
response = ollama.chat(
    model='your-model-name',  # Change this
    messages=[...]
)
```

### Modify the Prompt Template

Edit the `full_prompt` variable in `backend/app.py` to customize how the AI generates markdown.

### Styling

Modify `frontend/style.css` to change colors, fonts, and layout.

## Future Enhancements

- [ ] Multiple AI model selection
- [x] Template library (README, API docs, tutorials, etc.)
- [ ] Generation history
- [ ] Dark mode
- [ ] Export to PDF
- [ ] Batch generation
- [ ] User authentication
- [ ] Cloud storage integration
- [ ] Template categories and search
- [ ] User-contributed templates

## License

MIT License - feel free to use and modify as needed.

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## Support

For issues or questions, please create an issue on the project repository.
