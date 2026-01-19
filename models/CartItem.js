import Mattress from './Mattress';

/**
 * CartItem Model - Represents an item in the shopping cart
 * Composes a Product/Mattress with cart-specific data
 */
class CartItem {
  constructor(product, options = {}) {
    // Store reference to the product
    this.product = product instanceof Mattress ? product : new Mattress(product);
    
    // Cart-specific properties
    this.quantity = options.quantity || 1;
    this.selectedSize = options.selectedSize || 'Queen';
    this.addedAt = options.addedAt || new Date();
    this.id = options.id || `${this.product.id}-${this.selectedSize}-${Date.now()}`;
  }

  /**
   * Get the price for this cart item (based on selected size)
   */
  getUnitPrice() {
    return this.product.getPriceForSize(this.selectedSize);
  }

  /**
   * Get total price for this item (unit price * quantity)
   */
  getTotalPrice() {
    return this.getUnitPrice() * this.quantity;
  }

  /**
   * Get formatted unit price
   */
  getFormattedUnitPrice() {
    return `$${this.getUnitPrice().toLocaleString()}`;
  }

  /**
   * Get formatted total price
   */
  getFormattedTotalPrice() {
    return `$${this.getTotalPrice().toLocaleString()}`;
  }

  /**
   * Increment quantity
   */
  incrementQuantity() {
    this.quantity += 1;
    return this;
  }

  /**
   * Decrement quantity (minimum 1)
   */
  decrementQuantity() {
    if (this.quantity > 1) {
      this.quantity -= 1;
    }
    return this;
  }

  /**
   * Set quantity
   */
  setQuantity(quantity) {
    this.quantity = Math.max(1, quantity);
    return this;
  }

  /**
   * Check if this cart item matches another (same product and size)
   */
  matches(productId, size) {
    return this.product.id === productId && this.selectedSize === size;
  }

  /**
   * Convert to plain object for serialization
   */
  toJSON() {
    return {
      id: this.id,
      product: this.product.toJSON(),
      quantity: this.quantity,
      selectedSize: this.selectedSize,
      addedAt: this.addedAt.toISOString(),
      unitPrice: this.getUnitPrice(),
      totalPrice: this.getTotalPrice()
    };
  }

  /**
   * Create CartItem from JSON data
   */
  static fromJSON(data) {
    return new CartItem(data.product, {
      id: data.id,
      quantity: data.quantity,
      selectedSize: data.selectedSize,
      addedAt: new Date(data.addedAt)
    });
  }
}

export default CartItem;
