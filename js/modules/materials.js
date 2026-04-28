const MaterialsModule = {
    filteredMaterials: [],
    cart: [],
    
    init() {
        this.filteredMaterials = [...mockData.materials];
        this.renderMaterials();
        this.bindEvents();
        this.loadCart();
    },
    
    bindEvents() {
        const categoryFilter = document.getElementById('material-category');
        const viewCartBtn = document.getElementById('view-cart-btn');
        
        if (categoryFilter) {
            categoryFilter.addEventListener('change', () => {
                this.filterMaterials();
            });
        }
        
        if (viewCartBtn) {
            viewCartBtn.addEventListener('click', () => {
                this.showCart();
            });
        }
    },
    
    filterMaterials() {
        const categoryFilter = document.getElementById('material-category');
        const category = categoryFilter ? categoryFilter.value : 'all';
        
        this.filteredMaterials = mockData.materials.filter(material => {
            return category === 'all' || material.category === category;
        });
        
        this.renderMaterials();
    },
    
    renderMaterials() {
        const grid = document.getElementById('materials-grid');
        if (!grid) return;
        
        if (this.filteredMaterials.length === 0) {
            grid.innerHTML = '<p style="text-align: center; color: #666; grid-column: 1 / -1;">没有找到相关材料</p>';
            return;
        }
        
        grid.innerHTML = this.filteredMaterials.map(material => {
            const inCart = this.cart.find(item => item.id === material.id);
            return `
                <div class="material-card">
                    <div class="material-image">${material.icon}</div>
                    <div class="material-content">
                        <h3>${material.name}</h3>
                        <div class="material-price">¥${material.price.toFixed(2)}</div>
                        <div class="material-desc">${material.description}</div>
                        <div class="material-stock">${material.stock} · ${material.unit}</div>
                        <div class="material-actions">
                            <button class="btn btn-primary add-to-cart" data-id="${material.id}">
                                ${inCart ? `已加入 (${inCart.quantity})` : '加入购物车'}
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
        
        grid.querySelectorAll('.add-to-cart').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = parseInt(btn.dataset.id);
                this.addToCart(id);
            });
        });
    },
    
    addToCart(materialId) {
        const material = mockData.materials.find(m => m.id === materialId);
        if (!material) return;
        
        const existingItem = this.cart.find(item => item.id === materialId);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            this.cart.push({
                id: material.id,
                name: material.name,
                icon: material.icon,
                price: material.price,
                quantity: 1
            });
        }
        
        this.saveCart();
        this.updateCartCount();
        this.renderMaterials();
    },
    
    removeFromCart(materialId) {
        const index = this.cart.findIndex(item => item.id === materialId);
        if (index > -1) {
            this.cart.splice(index, 1);
            this.saveCart();
            this.updateCartCount();
            this.showCart();
            this.renderMaterials();
        }
    },
    
    updateQuantity(materialId, change) {
        const item = this.cart.find(i => i.id === materialId);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                this.removeFromCart(materialId);
            } else {
                this.saveCart();
                this.updateCartCount();
                this.showCart();
                this.renderMaterials();
            }
        }
    },
    
    getCartTotal() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    },
    
    getCartCount() {
        return this.cart.reduce((count, item) => count + item.quantity, 0);
    },
    
    updateCartCount() {
        const cartCount = document.getElementById('cart-count');
        if (cartCount) {
            cartCount.textContent = `购物车: ${this.getCartCount()} 件`;
        }
    },
    
    saveCart() {
        try {
            localStorage.setItem('upcycling_cart', JSON.stringify(this.cart));
        } catch (e) {
            console.log('无法保存到localStorage');
        }
    },
    
    loadCart() {
        try {
            const saved = localStorage.getItem('upcycling_cart');
            if (saved) {
                this.cart = JSON.parse(saved);
            }
        } catch (e) {
            this.cart = [];
        }
        this.updateCartCount();
    },
    
    showCart() {
        const modal = document.getElementById('cart-modal');
        const cartItems = document.getElementById('cart-items');
        const cartTotal = document.getElementById('cart-total-price');
        const checkoutBtn = document.getElementById('checkout-btn');
        
        if (!modal || !cartItems || !cartTotal) return;
        
        if (this.cart.length === 0) {
            cartItems.innerHTML = '<p style="text-align: center; color: #999; padding: 2rem;">购物车是空的</p>';
        } else {
            cartItems.innerHTML = this.cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-image">${item.icon}</div>
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <div class="cart-item-price">¥${item.price.toFixed(2)}</div>
                    </div>
                    <div class="cart-item-quantity">
                        <button class="decrease-quantity" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button class="increase-quantity" data-id="${item.id}">+</button>
                    </div>
                </div>
            `).join('');
            
            cartItems.querySelectorAll('.decrease-quantity').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = parseInt(btn.dataset.id);
                    this.updateQuantity(id, -1);
                });
            });
            
            cartItems.querySelectorAll('.increase-quantity').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = parseInt(btn.dataset.id);
                    this.updateQuantity(id, 1);
                });
            });
        }
        
        cartTotal.textContent = `¥${this.getCartTotal().toFixed(2)}`;
        
        if (checkoutBtn) {
            checkoutBtn.onclick = () => {
                if (this.cart.length === 0) {
                    alert('购物车是空的');
                    return;
                }
                alert(`结算成功！共 ${this.getCartCount()} 件商品，总计 ¥${this.getCartTotal().toFixed(2)}`);
                this.cart = [];
                this.saveCart();
                this.updateCartCount();
                this.renderMaterials();
                modal.style.display = 'none';
            };
        }
        
        modal.style.display = 'flex';
    }
};
