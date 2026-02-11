const API_URL = 'http://localhost:5000/api';

const elements = {
    generateBtn: document.getElementById('generateBtn'),
    downloadBtn: document.getElementById('downloadBtn'),
    topicInput: document.getElementById('topic'),
    contextInput: document.getElementById('context'),
    previewSection: document.getElementById('previewSection'),
    markdownEditor: document.getElementById('markdownEditor'),
    markdownPreview: document.getElementById('markdownPreview'),
    filenameInput: document.getElementById('filename'),
    tabBtns: document.querySelectorAll('.tab-btn'),
    editTab: document.getElementById('editTab'),
    previewTab: document.getElementById('previewTab'),
    templateSelect: document.getElementById('templateSelect')
};

// Load available templates on page load
async function loadTemplates() {
    try {
        const response = await fetch(`${API_URL}/templates`);
        const data = await response.json();
        
        if (data.success && data.templates.length > 0) {
            data.templates.forEach(template => {
                const option = document.createElement('option');
                option.value = template.id;
                option.textContent = template.name;
                elements.templateSelect.appendChild(option);
            });
        }
    } catch (error) {
        console.error('Failed to load templates:', error);
    }
}

// Handle template selection
elements.templateSelect.addEventListener('change', async (e) => {
    const templateId = e.target.value;
    
    if (!templateId) {
        return;
    }
    
    try {
        const response = await fetch(`${API_URL}/templates/${templateId}`);
        const data = await response.json();
        
        if (data.success) {
            elements.markdownEditor.value = data.content;
            updatePreview();
            elements.previewSection.style.display = 'block';
            elements.previewSection.scrollIntoView({ behavior: 'smooth' });
            
            // Set filename based on template
            elements.filenameInput.value = `${templateId}.md`;
        } else {
            alert('Error loading template: ' + data.error);
        }
    } catch (error) {
        alert('Failed to load template: ' + error.message);
    }
});

// Initialize templates on load
loadTemplates();

// Generate markdown
elements.generateBtn.addEventListener('click', async () => {
    const topic = elements.topicInput.value.trim();
    const context = elements.contextInput.value.trim();

    if (!topic) {
        alert('Please enter a topic!');
        return;
    }

    // Show loading state
    elements.generateBtn.disabled = true;
    elements.generateBtn.querySelector('.btn-text').textContent = 'Generating...';
    elements.generateBtn.querySelector('.spinner').style.display = 'inline';

    try {
        const response = await fetch(`${API_URL}/generate`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ prompt: topic, context })
        });

        const data = await response.json();

        if (data.success) {
            elements.markdownEditor.value = data.markdown;
            updatePreview();
            elements.previewSection.style.display = 'block';
            elements.previewSection.scrollIntoView({ behavior: 'smooth' });
            
            // Auto-generate filename from topic
            const sanitizedTopic = topic.toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)/g, '');
            elements.filenameInput.value = `${sanitizedTopic}.md`;
        } else {
            alert('Error: ' + data.error);
        }
    } catch (error) {
        alert('Failed to connect to server: ' + error.message + '\n\nMake sure the backend server is running on port 5000.');
    } finally {
        // Reset button state
        elements.generateBtn.disabled = false;
        elements.generateBtn.querySelector('.btn-text').textContent = 'Generate Markdown';
        elements.generateBtn.querySelector('.spinner').style.display = 'none';
    }
});

// Update preview when editing
elements.markdownEditor.addEventListener('input', updatePreview);

function updatePreview() {
    const markdown = elements.markdownEditor.value;
    elements.markdownPreview.innerHTML = marked.parse(markdown);
}

// Tab switching
elements.tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        
        elements.tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        if (tab === 'edit') {
            elements.editTab.classList.add('active');
            elements.previewTab.classList.remove('active');
        } else {
            elements.editTab.classList.remove('active');
            elements.previewTab.classList.add('active');
            updatePreview();
        }
    });
});

// Download markdown
elements.downloadBtn.addEventListener('click', () => {
    const content = elements.markdownEditor.value;
    let filename = elements.filenameInput.value.trim();

    if (!filename) {
        filename = 'document.md';
    }

    if (!filename.endsWith('.md')) {
        filename += '.md';
    }

    // Create blob and download
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    alert(`Downloaded: ${filename}`);
});

// Allow Enter key to submit in topic field
elements.topicInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        elements.generateBtn.click();
    }
});
