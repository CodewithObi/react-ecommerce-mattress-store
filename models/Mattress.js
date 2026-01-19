import Product from './Product';

/**
 * Mattress Model - Extends Product with mattress-specific properties
 * Demonstrates inheritance in OOP
 */
class Mattress extends Product {
  // Size price multipliers
  static SIZE_MULTIPLIERS = {
    'Twin': 0.7,
    'Full': 0.85,
    'Queen': 1,
    'King': 1.3,
    'Cal King': 1.35
  };

  // Firmness levels mapping
  static FIRMNESS_LEVELS = {
    'Soft': 3,
    'Medium-Soft': 4,
    'Medium': 5,
    'Medium-Firm': 6,
    'Firm': 8
  };

  constructor(data = {}) {
    super(data);
    
    // Mattress-specific properties
    this.sizes = data.sizes || ['Twin', 'Full', 'Queen', 'King'];
    this.firmness = data.firmness || 'Medium';
    this.firmnessLevel = data.firmnessLevel || Mattress.FIRMNESS_LEVELS[this.firmness] || 5;
    this.profile = data.profile || '12"';
    this.trialPeriod = data.trialPeriod || 365;
  }

  /**
   * Get price adjusted for size
   */
  getPriceForSize(size) {
    const multiplier = Mattress.SIZE_MULTIPLIERS[size] || 1;
    return Math.round(this.price * multiplier);
  }

  /**
   * Get monthly financing payment
   */
  getMonthlyPayment(size = 'Queen', months = 24) {
    const price = this.getPriceForSize(size);
    return Math.round(price / months);
  }

  /**
   * Check if size is available
   */
  hasSize(size) {
    return this.sizes.includes(size);
  }

  /**
   * Get all available sizes with prices
   */
  getSizesWithPrices() {
    return this.sizes.map(size => ({
      size,
      price: this.getPriceForSize(size),
      available: true
    }));
  }

  /**
   * Get firmness as percentage (for display)
   */
  getFirmnessPercentage() {
    return (this.firmnessLevel / 10) * 100;
  }

  /**
   * Check if mattress matches filter criteria
   */
  matchesFilters(filters) {
    const { minPrice, maxPrice, size, firmness, brands } = filters;

    if (minPrice && this.price < Number(minPrice)) return false;
    if (maxPrice && this.price > Number(maxPrice)) return false;
    if (size && !this.hasSize(size)) return false;
    if (firmness?.length && !firmness.includes(this.firmness)) return false;
    if (brands?.length && !brands.includes(this.brand)) return false;

    return true;
  }

  /**
   * Override toJSON to include mattress-specific properties
   */
  toJSON() {
    return {
      ...super.toJSON(),
      sizes: this.sizes,
      firmness: this.firmness,
      firmnessLevel: this.firmnessLevel,
      profile: this.profile,
      trialPeriod: this.trialPeriod
    };
  }
}

export default Mattress;
