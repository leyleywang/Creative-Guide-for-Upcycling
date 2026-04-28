const CommunityModule = {
    posts: [],
    currentPostId: 5,
    
    init() {
        this.posts = [...mockData.samplePosts];
        this.renderPosts();
        this.bindEvents();
    },
    
    bindEvents() {
        const createPostBtn = document.getElementById('create-post-btn');
        const cancelPostBtn = document.getElementById('cancel-post');
        const postForm = document.getElementById('post-form');
        
        if (createPostBtn) {
            createPostBtn.addEventListener('click', () => {
                const postCreate = document.getElementById('post-create');
                if (postCreate) {
                    postCreate.style.display = 'block';
                    createPostBtn.style.display = 'none';
                }
            });
        }
        
        if (cancelPostBtn) {
            cancelPostBtn.addEventListener('click', () => {
                this.hidePostForm();
            });
        }
        
        if (postForm) {
            postForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.submitPost();
            });
        }
    },
    
    hidePostForm() {
        const postCreate = document.getElementById('post-create');
        const createPostBtn = document.getElementById('create-post-btn');
        const postForm = document.getElementById('post-form');
        
        if (postCreate) {
            postCreate.style.display = 'none';
        }
        if (createPostBtn) {
            createPostBtn.style.display = 'inline-block';
        }
        if (postForm) {
            postForm.reset();
        }
    },
    
    submitPost() {
        const title = document.getElementById('post-title')?.value.trim();
        const itemType = document.getElementById('post-item-type')?.value;
        const description = document.getElementById('post-description')?.value.trim();
        const imageInput = document.getElementById('post-image');
        
        if (!title) {
            alert('请输入作品标题');
            return;
        }
        if (!itemType) {
            alert('请选择改造物品类型');
            return;
        }
        if (!description) {
            alert('请输入作品描述');
            return;
        }
        
        let imageData = null;
        if (imageInput && imageInput.files[0]) {
            const reader = new FileReader();
            reader.onload = (e) => {
                imageData = e.target.result;
                this.createNewPost(title, itemType, description, imageData);
            };
            reader.readAsDataURL(imageInput.files[0]);
        } else {
            this.createNewPost(title, itemType, description, null);
        }
    },
    
    createNewPost(title, itemType, description, imageData) {
        const newPost = {
            id: this.currentPostId++,
            title: title,
            itemType: itemType,
            image: imageData,
            description: description,
            author: '匿名用户',
            date: new Date().toISOString().split('T')[0],
            likes: 0,
            comments: []
        };
        
        this.posts.unshift(newPost);
        this.renderPosts();
        this.hidePostForm();
        alert('发布成功！');
    },
    
    renderPosts() {
        const grid = document.getElementById('posts-grid');
        if (!grid) return;
        
        if (this.posts.length === 0) {
            grid.innerHTML = '<p style="text-align: center; color: #666; grid-column: 1 / -1;">暂无分享作品，快来发布第一个作品吧！</p>';
            return;
        }
        
        const categoryIcons = {
            'wood': '🪑',
            'textile': '👕',
            'glass': '🍶',
            'plastic': '🧴',
            'metal': '🥫'
        };
        
        const categoryNames = {
            'wood': '木质家具',
            'textile': '纺织品',
            'glass': '玻璃制品',
            'plastic': '塑料制品',
            'metal': '金属制品'
        };
        
        grid.innerHTML = this.posts.map(post => `
            <div class="post-card" data-id="${post.id}">
                <div class="post-image">
                    ${post.image ? `<img src="${post.image}" alt="${post.title}">` : (categoryIcons[post.itemType] || '🎨')}
                </div>
                <div class="post-content">
                    <h3>${post.title}</h3>
                    <p>${post.description}</p>
                    <div class="post-meta">
                        <span>${post.author} · ${post.date}</span>
                        <div class="post-stats">
                            <span class="post-stat">❤️ ${post.likes}</span>
                            <span class="post-stat">💬 ${post.comments.length}</span>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
        
        grid.querySelectorAll('.post-card').forEach(card => {
            card.addEventListener('click', () => {
                const id = parseInt(card.dataset.id);
                this.showPostDetail(id);
            });
        });
    },
    
    showPostDetail(id) {
        const post = this.posts.find(p => p.id === id);
        if (!post) return;
        
        const modal = document.getElementById('post-modal');
        const detail = document.getElementById('post-detail');
        
        if (!modal || !detail) return;
        
        const categoryIcons = {
            'wood': '🪑',
            'textile': '👕',
            'glass': '🍶',
            'plastic': '🧴',
            'metal': '🥫'
        };
        
        const categoryNames = {
            'wood': '木质家具',
            'textile': '纺织品',
            'glass': '玻璃制品',
            'plastic': '塑料制品',
            'metal': '金属制品'
        };
        
        detail.innerHTML = `
            <div class="post-detail">
                <h2>${post.title}</h2>
                <div class="post-detail-meta">
                    <span>👤 ${post.author}</span>
                    <span>📅 ${post.date}</span>
                    <span>🏷️ ${categoryNames[post.itemType] || post.itemType}</span>
                </div>
                <div class="post-detail-image">
                    ${post.image ? `<img src="${post.image}" alt="${post.title}">` : (categoryIcons[post.itemType] || '🎨')}
                </div>
                <div class="post-detail-content">${post.description}</div>
                <div style="display: flex; gap: 1rem; margin-bottom: 2rem;">
                    <button id="like-btn" class="btn btn-secondary" data-id="${post.id}">
                        ❤️ 点赞 (${post.likes})
                    </button>
                </div>
                
                <div class="comments-section">
                    <h3>评论 (${post.comments.length})</h3>
                    <div class="comment-input">
                        <input type="text" id="comment-input" placeholder="写下你的评论...">
                        <button id="submit-comment-btn" class="btn btn-primary" data-id="${post.id}">发送</button>
                    </div>
                    <div id="comments-list">
                        ${post.comments.length === 0 ? 
                            '<p style="color: #999; text-align: center;">暂无评论，快来抢沙发吧！</p>' :
                            post.comments.map(comment => `
                                <div class="comment-item">
                                    <div class="comment-author">${comment.author}</div>
                                    <div class="comment-date">${comment.date}</div>
                                    <div class="comment-text">${comment.text}</div>
                                </div>
                            `).join('')
                        }
                    </div>
                </div>
            </div>
        `;
        
        modal.style.display = 'flex';
        
        const likeBtn = document.getElementById('like-btn');
        if (likeBtn) {
            likeBtn.addEventListener('click', () => {
                const postId = parseInt(likeBtn.dataset.id);
                this.likePost(postId);
            });
        }
        
        const submitCommentBtn = document.getElementById('submit-comment-btn');
        const commentInput = document.getElementById('comment-input');
        if (submitCommentBtn && commentInput) {
            submitCommentBtn.addEventListener('click', () => {
                const postId = parseInt(submitCommentBtn.dataset.id);
                this.submitComment(postId, commentInput.value.trim());
            });
            
            commentInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    const postId = parseInt(submitCommentBtn.dataset.id);
                    this.submitComment(postId, commentInput.value.trim());
                }
            });
        }
    },
    
    likePost(postId) {
        const post = this.posts.find(p => p.id === postId);
        if (post) {
            post.likes++;
            this.showPostDetail(postId);
            this.renderPosts();
        }
    },
    
    submitComment(postId, text) {
        if (!text) {
            alert('请输入评论内容');
            return;
        }
        
        const post = this.posts.find(p => p.id === postId);
        if (post) {
            post.comments.push({
                author: '匿名用户',
                text: text,
                date: new Date().toISOString().split('T')[0]
            });
            this.showPostDetail(postId);
            this.renderPosts();
        }
    }
};
