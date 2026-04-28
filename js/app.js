const App = {
    currentSection: 'home',
    
    init() {
        this.bindNavigation();
        this.initModules();
    },
    
    bindNavigation() {
        const navButtons = document.querySelectorAll('.nav-btn');
        navButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const sectionId = btn.dataset.section;
                this.switchToSection(sectionId);
            });
        });
        
        const featureCards = document.querySelectorAll('.feature-card');
        featureCards.forEach(card => {
            card.addEventListener('click', () => {
                const sectionId = card.dataset.section;
                if (sectionId) {
                    this.switchToSection(sectionId);
                }
            });
        });
        
        const closeButtons = document.querySelectorAll('.close-modal');
        closeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                this.closeAllModals();
            });
        });
        
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeAllModals();
                }
            });
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeAllModals();
            }
        });
    },
    
    switchToSection(sectionId) {
        const sections = document.querySelectorAll('.section');
        sections.forEach(section => {
            section.classList.remove('active');
        });
        
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
        }
        
        const navButtons = document.querySelectorAll('.nav-btn');
        navButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.section === sectionId) {
                btn.classList.add('active');
            }
        });
        
        this.currentSection = sectionId;
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    
    closeAllModals() {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            modal.style.display = 'none';
        });
    },
    
    initModules() {
        if (typeof RecognitionModule !== 'undefined') {
            RecognitionModule.init();
        }
        if (typeof TutorialsModule !== 'undefined') {
            TutorialsModule.init();
        }
        if (typeof CommunityModule !== 'undefined') {
            CommunityModule.init();
        }
        if (typeof MaterialsModule !== 'undefined') {
            MaterialsModule.init();
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
