import Mattress from '../models/Mattress';
import { mattressData } from '../data/products';

/**
 * ProductService - Service for managing product data and operations
 * Follows the Repository pattern
 */
class ProductService {
  static instance = null;

  constructor() {
    if (ProductService.instance) {
      return ProductService.instance;
    }
    
    // Initialize products from data
    this.products = mattressData.map(data => new Mattress(data));
    ProductService.instance = this;
  }

  /**
   * Get singleton instance
   */
  static getInstance() {
    if (!ProductService.instance) {
      ProductService.instance = new ProductService();
    }
    return ProductService.instance;
  }

  /**
   * Get all products
   */
  getAll() {
    return [...this.products];
  }

  /**
   * Get product by ID
   */
  getById(id) {
    return this.products.find(p => p.id === id) || null;
  }

  /**
   * Get products by brand
   */
  getByBrand(brand) {
    return this.products.filter(p => p.brand === brand);
  }

  /**
   * Get all unique brands
   */
  getBrands() {
    return [...new Set(this.products.map(p => p.brand))];
  }

  /**
   * Get all unique firmness levels
   */
  getFirmnessLevels() {
    return [...new Set(this.products.map(p => p.firmness))];
  }

  /**
   * Get all available sizes across all products
   */
  getAllSizes() {
    const sizes = new Set();
    this.products.forEach(p => p.sizes.forEach(s => sizes.add(s)));
    return Array.from(sizes);
  }

  /**
   * Get price range
   */
  getPriceRange() {
    const prices = this.products.map(p => p.price);
    return {
      min: Math.min(...prices),
      max: Math.max(...prices)
    };
  }

  /**
   * Filter products
   */
  filter(filters) {
    return this.products.filter(p => p.matchesFilters(filters));
  }

  /**
   * Sort products
   */
  sort(products, sortBy) {
    const sorted = [...products];
    
    switch (sortBy) {
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case 'reviews':
        sorted.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case 'name':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'featured':
      default:
        // Keep original order for featured
        break;
    }
    
    return sorted;
  }

  /**
   * Filter and sort products
   */
  filterAndSort(filters, sortBy = 'featured') {
    const filtered = this.filter(filters);
    return this.sort(filtered, sortBy);
  }

  /**
   * Search products by name or description
   */
  search(query) {
    const searchTerm = query.toLowerCase().trim();
    if (!searchTerm) return this.getAll();
    
    return this.products.filter(p => 
      p.name.toLowerCase().includes(searchTerm) ||
      p.description.toLowerCase().includes(searchTerm) ||
      p.brand.toLowerCase().includes(searchTerm)
    );
  }

  /**
   * Get related products (same brand or firmness)
   */
  getRelated(productId, limit = 4) {
    const product = this.getById(productId);
    if (!product) return [];

    return this.products
      .filter(p => p.id !== productId)
      .filter(p => p.brand === product.brand || p.firmness === product.firmness)
      .slice(0, limit);
  }

  /**
   * Get top rated products
   */
  getTopRated(limit = 4) {
    return this.sort(this.products, 'rating').slice(0, limit);
  }

  /**
   * Get best sellers (most reviews)
   */
  getBestSellers(limit = 4) {
    return this.sort(this.products, 'reviews').slice(0, limit);
  }

  /**
   * Get products on sale
   */
  getOnSale() {
    return this.products.filter(p => p.isOnSale());
  }

  /**
   * Compare multiple products
   */
  compare(productIds) {
    return productIds
      .map(id => this.getById(id))
      .filter(p => p !== null);
  }
}

export default ProductService;
