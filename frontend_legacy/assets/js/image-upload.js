/**
 * Image Upload Utility for T-Alquilo
 * Helper para manejar subida de imágenes
 */

class ImageUploader {
    constructor(containerId, maxFiles = 5) {
        this.container = document.getElementById(containerId);
        this.maxFiles = maxFiles;
        this.files = [];
        this.API_URL = 'https://api.talquilo.lat'; // Cambiar a la URL base de tu API

        this.init();
    }

    init() {
        this.container.innerHTML = `
            <div class="upload-area" id="dropZone">
                <i class="fas fa-cloud-upload-alt upload-icon"></i>
                <p>Arrastra tus fotos aquí o haz clic para seleccionar</p>
                <input type="file" id="fileInput" multiple accept="image/*" style="display: none;">
                <button type="button" class="btn btn-secondary btn-sm" onclick="document.getElementById('fileInput').click()">
                    Seleccionar Fotos
                </button>
            </div>
            <div class="preview-area" id="previewArea"></div>
        `;

        this.dropZone = this.container.querySelector('#dropZone');
        this.fileInput = this.container.querySelector('#fileInput');
        this.previewArea = this.container.querySelector('#previewArea');

        this.setupEvents();
        this.injectStyles();
    }

    injectStyles() {
        if (!document.getElementById('upload-styles')) {
            const style = document.createElement('style');
            style.id = 'upload-styles';
            style.textContent = `
                .upload-area {
                    border: 2px dashed #E0E6ED;
                    border-radius: 12px;
                    padding: 2rem;
                    text-align: center;
                    cursor: pointer;
                    transition: all 0.3s;
                    background: #F8F9FA;
                }
                .upload-area:hover, .upload-area.dragover {
                    border-color: #E84265;
                    background: rgba(232, 66, 101, 0.05);
                }
                .upload-icon {
                    font-size: 2.5rem;
                    color: #7F8C8D;
                    margin-bottom: 1rem;
                }
                .preview-area {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
                    gap: 1rem;
                    margin-top: 1.5rem;
                }
                .preview-item {
                    position: relative;
                    aspect-ratio: 1;
                    border-radius: 8px;
                    overflow: hidden;
                    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
                }
                .preview-img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
                .remove-btn {
                    position: absolute;
                    top: 5px;
                    right: 5px;
                    background: rgba(0,0,0,0.5);
                    color: white;
                    border: none;
                    border-radius: 50%;
                    width: 24px;
                    height: 24px;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 0.8rem;
                }
                .remove-btn:hover {
                    background: #E74C3C;
                }
            `;
            document.head.appendChild(style);
        }
    }

    setupEvents() {
        // Drag & Drop
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            this.dropZone.addEventListener(eventName, (e) => {
                e.preventDefault();
                e.stopPropagation();
            });
        });

        this.dropZone.addEventListener('dragover', () => this.dropZone.classList.add('dragover'));
        this.dropZone.addEventListener('dragleave', () => this.dropZone.classList.remove('dragover'));

        this.dropZone.addEventListener('drop', (e) => {
            this.dropZone.classList.remove('dragover');
            this.handleFiles(e.dataTransfer.files);
        });

        this.fileInput.addEventListener('change', (e) => {
            this.handleFiles(e.target.files);
        });
    }

    handleFiles(fileList) {
        const newFiles = Array.from(fileList).filter(file => file.type.startsWith('image/'));

        if (this.files.length + newFiles.length > this.maxFiles) {
            alert(`Solo puedes subir hasta ${this.maxFiles} imágenes`);
            return;
        }

        this.files = [...this.files, ...newFiles];
        this.renderPreviews();
    }

    renderPreviews() {
        this.previewArea.innerHTML = '';
        this.files.forEach((file, index) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const div = document.createElement('div');
                div.className = 'preview-item';
                div.innerHTML = `
                    <img src="${e.target.result}" class="preview-img">
                    <button class="remove-btn" type="button" onclick="uploader.removeFile(${index})">
                        <i class="fas fa-times"></i>
                    </button>
                `;
                this.previewArea.appendChild(div);
            };
            reader.readAsDataURL(file);
        });
    }

    removeFile(index) {
        this.files.splice(index, 1);
        this.renderPreviews();
    }

    async upload() {
        if (this.files.length === 0) return [];

        const formData = new FormData();
        this.files.forEach(file => {
            formData.append('files', file);
        });

        try {
            const response = await fetch(`${this.API_URL}/api/uploads/`, {
                method: 'POST',
                body: formData
            });

            if (!response.ok) throw new Error('Error al subir imágenes');

            const urls = await response.json();
            return urls.map(url => `${this.API_URL}${url}`);
        } catch (error) {
            console.error('Upload error:', error);
            throw error;
        }
    }
}
