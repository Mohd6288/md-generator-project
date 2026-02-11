from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import ollama
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)

GENERATED_FILES_DIR = '../generated_files'
TEMPLATES_DIR = '../templates'

@app.route('/api/templates', methods=['GET'])
def get_templates():
    try:
        templates = []
        templates_path = os.path.join(os.path.dirname(__file__), TEMPLATES_DIR)
        
        if os.path.exists(templates_path):
            for filename in os.listdir(templates_path):
                if filename.endswith('.md'):
                    templates.append({
                        'id': filename.replace('.md', ''),
                        'name': filename.replace('.md', '').replace('-', ' ').title(),
                        'filename': filename
                    })
        
        return jsonify({
            'success': True,
            'templates': templates
        })
    
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/templates/<template_id>', methods=['GET'])
def get_template(template_id):
    try:
        templates_path = os.path.join(os.path.dirname(__file__), TEMPLATES_DIR)
        template_file = f"{template_id}.md"
        filepath = os.path.join(templates_path, template_file)
        
        if not os.path.exists(filepath):
            return jsonify({
                'success': False,
                'error': 'Template not found'
            }), 404
        
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        
        return jsonify({
            'success': True,
            'content': content,
            'template_id': template_id
        })
    
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/generate', methods=['POST'])
def generate_markdown():
    try:
        data = request.json
        prompt = data.get('prompt', '')
        context = data.get('context', '')
        
        # Construct the full prompt for Ollama
        full_prompt = f"""Generate a well-structured markdown document based on the following:

Topic/Title: {prompt}
Additional Context: {context}

Please create a comprehensive markdown document with:
- Clear heading hierarchy
- Bullet points where appropriate
- Code blocks if relevant
- Well-organized sections

Make it suitable for AI consumption and human readability."""

        # Call Ollama
        response = ollama.chat(
            model='gpt-oss:20b',
            messages=[{
                'role': 'user',
                'content': full_prompt
            }]
        )
        
        markdown_content = response['message']['content']
        
        return jsonify({
            'success': True,
            'markdown': markdown_content
        })
    
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/save', methods=['POST'])
def save_markdown():
    try:
        data = request.json
        markdown_content = data.get('content', '')
        filename = data.get('filename', f'document_{datetime.now().strftime("%Y%m%d_%H%M%S")}.md')
        
        # Ensure filename ends with .md
        if not filename.endswith('.md'):
            filename += '.md'
        
        filepath = os.path.join(GENERATED_FILES_DIR, filename)
        
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(markdown_content)
        
        return jsonify({
            'success': True,
            'filename': filename,
            'filepath': filepath
        })
    
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

if __name__ == '__main__':
    os.makedirs(GENERATED_FILES_DIR, exist_ok=True)
    app.run(debug=True, port=5000)
