/**
 * Product Model - Base class for all product types
 * Encapsulates product data and business logic
 */
class Product {
  constructor(data = {}) {
    this.id = data.id || null;
    this.name = data.name || '';
    this.brand = data.brand || '';
    this.price = data.price || 0;
    this.originalPrice = data.originalPrice || null;
    this.description = data.description || '';
    this.image = data.image || '';
    this.rating = data.rating || 0;
    this.reviewCount = data.reviewCount || 0;
    this.features = data.features || [];
    this.materials = data.materials || [];
    this.warranty = data.warranty || '';
  }

  /**
   * Calculate discount percentage
   */
  getDiscountPercentage() {
    if (!this.originalPrice) return 0;
    return Math.round(((this.originalPrice - this.price) / this.originalPrice) * 100);
  }

  /**
   * Calculate savings amount
   */
  getSavingsAmount() {
    if (!this.originalPrice) return 0;
    return this.originalPrice - this.price;
  }

  /**
   * Check if product is on sale
   */
  isOnSale() {
    return this.originalPrice && this.originalPrice > this.price;
  }

  /**
   * Get formatted price
   */
  getFormattedPrice() {
    return `$${this.price.toLocaleString()}`;
  }

  /**
   * Get formatted original price
   */
  getFormattedOriginalPrice() {
    return this.originalPrice ? `$${this.originalPrice.toLocaleString()}` : null;
  }

  /**
   * Convert to plain object
   */
  toJSON() {
    return {
      id: this.id,
      name: this.name,
      brand: this.brand,
      price: this.price,
      originalPrice: this.originalPrice,
      description: this.description,
      image: this.image,
      rating: this.rating,
      reviewCount: this.reviewCount,
      features: this.features,
      materials: this.materials,
      warranty: this.warranty
    };
  }
}

export default Product;
