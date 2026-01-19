import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';
import ProductService from '../services/ProductService';

/**
 * Product Context - Provides global product state and filtering
 */

// Create context
const ProductContext = createContext(null);

// Default filter state
const defaultFilters = {
  minPrice: '',
  maxPrice: '',
  size: '',
  firmness: [],
  brands: []
};

/**
 * ProductProvider - Wraps app to provide product state
 */
export function ProductProvider({ children }) {
  const productService = ProductService.getInstance();
  
  // State
  const [filters, setFilters] = useState(defaultFilters);
  const [sortBy, setSortBy] = useState('featured');
  const [compareList, setCompareList] = useState([]);

  // Get filtered and sorted products
  const products = useMemo(() => {
    return productService.filterAndSort(filters, sortBy);
  }, [filters, sortBy]);

  // Get all products (unfiltered)
  const allProducts = useMemo(() => {
    return productService.getAll();
  }, []);

  // Get filter options
  const filterOptions = useMemo(() => ({
    brands: productService.getBrands(),
    firmnesses: productService.getFirmnessLevels(),
    sizes: productService.getAllSizes(),
    priceRange: productService.getPriceRange()
  }), []);

  // Filter actions
  const updateFilters = useCallback((newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(defaultFilters);
  }, []);

  const toggleFirmness = useCallback((firmness) => {
    setFilters(prev => ({
      ...prev,
      firmness: prev.firmness.includes(firmness)
        ? prev.firmness.filter(f => f !== firmness)
        : [...prev.firmness, firmness]
    }));
  }, []);

  const toggleBrand = useCallback((brand) => {
    setFilters(prev => ({
      ...prev,
      brands: prev.brands.includes(brand)
        ? prev.brands.filter(b => b !== brand)
        : [...prev.brands, brand]
    }));
  }, []);

  // Compare actions
  const addToCompare = useCallback((product) => {
    setCompareList(prev => {
      if (prev.find(p => p.id === product.id)) return prev;
      if (prev.length >= 4) return prev;
      return [...prev, product];
    });
  }, []);

  const removeFromCompare = useCallback((productId) => {
    setCompareList(prev => prev.filter(p => p.id !== productId));
  }, []);

  const toggleCompare = useCallback((product) => {
    setCompareList(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) {
        return prev.filter(p => p.id !== product.id);
      }
      if (prev.length >= 4) return prev;
      return [...prev, product];
    });
  }, []);

  const clearCompare = useCallback(() => {
    setCompareList([]);
  }, []);

  const isInCompare = useCallback((productId) => {
    return compareList.some(p => p.id === productId);
  }, [compareList]);

  // Product lookups
  const getProductById = useCallback((id) => {
    return productService.getById(id);
  }, []);

  const getRelatedProducts = useCallback((productId, limit = 4) => {
    return productService.getRelated(productId, limit);
  }, []);

  const value = {
    // Products
    products,
    allProducts,
    productCount: products.length,
    
    // Filters
    filters,
    filterOptions,
    updateFilters,
    resetFilters,
    toggleFirmness,
    toggleBrand,
    
    // Sorting
    sortBy,
    setSortBy,
    
    // Compare
    compareList,
    addToCompare,
    removeFromCompare,
    toggleCompare,
    clearCompare,
    isInCompare,
    
    // Lookups
    getProductById,
    getRelatedProducts
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
}

/**
 * useProducts - Custom hook to access product context
 */
export function useProducts() {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
}

export default ProductContext;
