const TutorialsModule = {
    filteredTutorials: [],
    
    init() {
        this.filteredTutorials = [...mockData.tutorials];
        this.renderTutorials();
        this.bindEvents();
    },
    
    bindEvents() {
        const categoryFilter = document.getElementById('category-filter');
        const searchInput = document.getElementById('tutorial-search');
        
        if (categoryFilter) {
            categoryFilter.addEventListener('change', () => {
                this.filterTutorials();
            });
        }
        
        if (searchInput) {
            searchInput.addEventListener('input', () => {
                this.filterTutorials();
            });
        }
    },
    
    filterTutorials() {
        const categoryFilter = document.getElementById('category-filter');
        const searchInput = document.getElementById('tutorial-search');
        
        const category = categoryFilter ? categoryFilter.value : 'all';
        const searchText = searchInput ? searchInput.value.toLowerCase() : '';
        
        this.filteredTutorials = mockData.tutorials.filter(tutorial => {
            const matchesCategory = category === 'all' || tutorial.category === category;
            const matchesSearch = !searchText || 
                tutorial.title.toLowerCase().includes(searchText) ||
                tutorial.description.toLowerCase().includes(searchText) ||
                tutorial.tags.some(tag => tag.toLowerCase().includes(searchText));
            
            return matchesCategory && matchesSearch;
        });
        
        this.renderTutorials();
    },
    
    renderTutorials() {
        const grid = document.getElementById('tutorial-grid');
        if (!grid) return;
        
        if (this.filteredTutorials.length === 0) {
            grid.innerHTML = '<p style="text-align: center; color: #666; grid-column: 1 / -1;">没有找到相关教程</p>';
            return;
        }
        
        grid.innerHTML = this.filteredTutorials.map(tutorial => `
            <div class="tutorial-card" data-id="${tutorial.id}">
                <div class="tutorial-image">${tutorial.icon}</div>
                <div class="tutorial-content">
                    <h3>${tutorial.title}</h3>
                    <div class="tutorial-meta">
                        <span>⏱️ ${tutorial.time}</span>
                        <span class="tutorial-difficulty difficulty-${tutorial.difficulty}">
                            ${this.getDifficultyText(tutorial.difficulty)}
                        </span>
                    </div>
                    <p style="color: #666; font-size: 0.9rem; margin-top: 0.5rem;">${tutorial.description}</p>
                    <div style="margin-top: 0.5rem;">
                        ${tutorial.tags.slice(0, 2).map(tag => `<span class="tutorial-tag">${tag}</span>`).join('')}
                    </div>
                </div>
            </div>
        `).join('');
        
        grid.querySelectorAll('.tutorial-card').forEach(card => {
            card.addEventListener('click', () => {
                const id = parseInt(card.dataset.id);
                this.showTutorialDetail(id);
            });
        });
    },
    
    getDifficultyText(difficulty) {
        const map = {
            'easy': '简单',
            'medium': '中等',
            'hard': '困难'
        };
        return map[difficulty] || difficulty;
    },
    
    showTutorialDetail(id) {
        const tutorial = mockData.tutorials.find(t => t.id === id);
        if (!tutorial) return;
        
        const modal = document.getElementById('tutorial-modal');
        const detail = document.getElementById('tutorial-detail');
        
        if (!modal || !detail) return;
        
        detail.innerHTML = `
            <div class="tutorial-detail">
                <h2>${tutorial.title}</h2>
                <div class="tutorial-meta" style="margin-bottom: 1rem;">
                    <span>⏱️ ${tutorial.time}</span>
                    <span class="tutorial-difficulty difficulty-${tutorial.difficulty}">
                        ${this.getDifficultyText(tutorial.difficulty)}
                    </span>
                </div>
                <div style="margin-bottom: 1rem;">
                    ${tutorial.tags.map(tag => `<span class="tutorial-tag">${tag}</span>`).join('')}
                </div>
                <div class="tutorial-detail-image">${tutorial.icon}</div>
                <p style="color: #666; font-size: 1rem; line-height: 1.8;">${tutorial.description}</p>
                
                <div style="margin-top: 1.5rem; padding: 1rem; background: #f8f9fa; border-radius: 8px;">
                    <h4 style="margin-bottom: 0.5rem;">所需材料：</h4>
                    <ul style="color: #666; padding-left: 1.5rem;">
                        ${tutorial.materialsNeeded.map(m => `<li>${m}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="tutorial-steps">
                    <h3>步骤说明</h3>
                    ${tutorial.steps.map((step, index) => `
                        <div class="step-item">
                            <div class="step-number">${index + 1}</div>
                            <div class="step-content">
                                <h4>${step.title}</h4>
                                <p>${step.content}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        
        modal.style.display = 'flex';
    }
};
