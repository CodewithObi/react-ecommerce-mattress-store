import CartItem from '../models/CartItem';

/**
 * CartService - Singleton service for managing shopping cart operations
 * Encapsulates all cart business logic
 */
class CartService {
  static instance = null;

  constructor() {
    if (CartService.instance) {
      return CartService.instance;
    }
    
    this.items = [];
    this.listeners = [];
    CartService.instance = this;
  }

  /**
   * Get singleton instance
   */
  static getInstance() {
    if (!CartService.instance) {
      CartService.instance = new CartService();
    }
    return CartService.instance;
  }

  /**
   * Subscribe to cart changes
   */
  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  /**
   * Notify all listeners of changes
   */
  notify() {
    this.listeners.forEach(listener => listener(this.getState()));
  }

  /**
   * Get current cart state
   */
  getState() {
    return {
      items: [...this.items],
      itemCount: this.getItemCount(),
      totalItems: this.getTotalItems(),
      subtotal: this.getSubtotal(),
      formattedSubtotal: this.getFormattedSubtotal()
    };
  }

  /**
   * Add item to cart
   */
  addItem(product, options = {}) {
    const size = options.selectedSize || 'Queen';
    const existingItem = this.items.find(item => 
      item.matches(product.id, size)
    );

    if (existingItem) {
      existingItem.incrementQuantity();
    } else {
      const cartItem = new CartItem(product, {
        selectedSize: size,
        quantity: options.quantity || 1
      });
      this.items.push(cartItem);
    }

    this.notify();
    return this.getState();
  }

  /**
   * Remove item from cart by index
   */
  removeItem(index) {
    if (index >= 0 && index < this.items.length) {
      this.items.splice(index, 1);
      this.notify();
    }
    return this.getState();
  }

  /**
   * Remove item by ID
   */
  removeItemById(itemId) {
    this.items = this.items.filter(item => item.id !== itemId);
    this.notify();
    return this.getState();
  }

  /**
   * Update item quantity
   */
  updateQuantity(index, quantity) {
    if (index >= 0 && index < this.items.length) {
      if (quantity <= 0) {
        this.removeItem(index);
      } else {
        this.items[index].setQuantity(quantity);
        this.notify();
      }
    }
    return this.getState();
  }

  /**
   * Clear all items from cart
   */
  clearCart() {
    this.items = [];
    this.notify();
    return this.getState();
  }

  /**
   * Get number of unique items in cart
   */
  getItemCount() {
    return this.items.length;
  }

  /**
   * Get total number of items (including quantities)
   */
  getTotalItems() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  /**
   * Get cart subtotal
   */
  getSubtotal() {
    return this.items.reduce((sum, item) => sum + item.getTotalPrice(), 0);
  }

  /**
   * Get formatted subtotal
   */
  getFormattedSubtotal() {
    return `$${this.getSubtotal().toLocaleString()}`;
  }

  /**
   * Get monthly payment for cart total
   */
  getMonthlyPayment(months = 24) {
    return Math.round(this.getSubtotal() / months);
  }

  /**
   * Check if cart is empty
   */
  isEmpty() {
    return this.items.length === 0;
  }

  /**
   * Check if product is in cart
   */
  hasProduct(productId, size = null) {
    return this.items.some(item => 
      item.product.id === productId && 
      (size === null || item.selectedSize === size)
    );
  }

  /**
   * Get all items as JSON
   */
  toJSON() {
    return this.items.map(item => item.toJSON());
  }

  /**
   * Load cart from JSON data
   */
  fromJSON(data) {
    this.items = data.map(itemData => CartItem.fromJSON(itemData));
    this.notify();
    return this.getState();
  }

  /**
   * Save cart to localStorage
   */
  saveToStorage() {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('dreamwell_cart', JSON.stringify(this.toJSON()));
    }
  }

  /**
   * Load cart from localStorage
   */
  loadFromStorage() {
    if (typeof localStorage !== 'undefined') {
      const data = localStorage.getItem('dreamwell_cart');
      if (data) {
        try {
          this.fromJSON(JSON.parse(data));
        } catch (e) {
          console.error('Failed to load cart from storage:', e);
        }
      }
    }
    return this.getState();
  }
}

export default CartService;
