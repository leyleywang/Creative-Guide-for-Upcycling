const RecognitionModule = {
    currentImage: null,
    
    init() {
        this.bindEvents();
    },
    
    bindEvents() {
        const uploadBtn = document.getElementById('upload-btn');
        const cameraBtn = document.getElementById('camera-btn');
        const fileInput = document.getElementById('file-input');
        
        if (uploadBtn && fileInput) {
            uploadBtn.addEventListener('click', () => {
                fileInput.click();
            });
        }
        
        if (fileInput) {
            fileInput.addEventListener('change', (e) => {
                this.handleFileSelect(e);
            });
        }
        
        if (cameraBtn) {
            cameraBtn.addEventListener('click', () => {
                this.openCamera();
            });
        }
    },
    
    handleFileSelect(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        if (!file.type.startsWith('image/')) {
            alert('请选择图片文件');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = (event) => {
            this.currentImage = event.target.result;
            this.displayImage(this.currentImage);
            this.simulateRecognition();
        };
        reader.readAsDataURL(file);
    },
    
    displayImage(imageData) {
        const preview = document.getElementById('camera-preview');
        if (preview) {
            preview.innerHTML = `<img src="${imageData}" alt="预览图片">`;
        }
    },
    
    openCamera() {
        const preview = document.getElementById('camera-preview');
        if (!preview) return;
        
        navigator.mediaDevices.getUserMedia({ video: true })
            .then((stream) => {
                const video = document.createElement('video');
                video.srcObject = stream;
                video.autoplay = true;
                video.style.width = '100%';
                video.style.height = '100%';
                video.style.objectFit = 'cover';
                
                preview.innerHTML = '';
                preview.appendChild(video);
                
                const captureBtn = document.createElement('button');
                captureBtn.className = 'btn btn-primary';
                captureBtn.style.position = 'absolute';
                captureBtn.style.bottom = '10px';
                captureBtn.style.left = '50%';
                captureBtn.style.transform = 'translateX(-50%)';
                captureBtn.textContent = '拍照识别';
                preview.appendChild(captureBtn);
                
                captureBtn.addEventListener('click', () => {
                    const canvas = document.createElement('canvas');
                    canvas.width = video.videoWidth;
                    canvas.height = video.videoHeight;
                    canvas.getContext('2d').drawImage(video, 0, 0);
                    
                    this.currentImage = canvas.toDataURL('image/jpeg');
                    
                    stream.getTracks().forEach(track => track.stop());
                    
                    this.displayImage(this.currentImage);
                    this.simulateRecognition();
                });
            })
            .catch((err) => {
                console.error('无法访问摄像头:', err);
                alert('无法访问摄像头，请检查权限设置或使用上传图片功能');
            });
    },
    
    simulateRecognition() {
        const resultArea = document.getElementById('result-area');
        if (!resultArea) return;
        
        resultArea.style.display = 'block';
        
        const itemName = document.getElementById('item-name');
        const confidence = document.getElementById('item-confidence');
        const suggestions = document.getElementById('suggestions');
        
        if (itemName) {
            itemName.textContent = '识别中...';
        }
        if (confidence) {
            confidence.textContent = '';
        }
        if (suggestions) {
            suggestions.innerHTML = '<p>正在分析改造方向...</p>';
        }
        
        setTimeout(() => {
            const randomIndex = Math.floor(Math.random() * mockData.itemTypes.length);
            const itemType = mockData.itemTypes[randomIndex];
            const confidenceValue = (85 + Math.random() * 10).toFixed(1);
            
            if (itemName) {
                itemName.textContent = itemType.icon + ' ' + itemType.name;
            }
            if (confidence) {
                confidence.textContent = `置信度: ${confidenceValue}%`;
            }
            
            if (suggestions) {
                suggestions.innerHTML = itemType.suggestions.map(s => `
                    <div class="suggestion-card">
                        <h4>${s.title}</h4>
                        <p>${s.description}</p>
                    </div>
                `).join('');
            }
        }, 1500);
    }
};
