import React, { useState } from 'react';

// Context Providers
import { CartProvider, useCart } from './context/CartContext';
import { ProductProvider, useProducts } from './context/ProductContext';

// Layout Components
import { Header, Footer, HeroSection, TrustSection } from './components/layout';

// Product Components
import { ProductGrid, ProductDetailModal } from './components/product';

// Cart Components
import { CartDrawer } from './components/cart';

// Filter Components
import { FilterSidebar } from './components/filter';

// Compare Components
import { ComparisonModal, CompareBar } from './components/compare';

/**
 * App - Main application component
 * Demonstrates composition pattern with context providers
 */
function App() {
  return (
    <ProductProvider>
      <CartProvider>
        <MattressStore />
      </CartProvider>
    </ProductProvider>
  );
}

/**
 * MattressStore - Main store layout component
 * Uses context hooks to access global state
 */
function MattressStore() {
  // Context hooks
  const cart = useCart();
  const {
    products,
    productCount,
    filters,
    filterOptions,
    updateFilters,
    resetFilters,
    toggleFirmness,
    toggleBrand,
    sortBy,
    setSortBy,
    compareList,
    toggleCompare,
    removeFromCompare,
    clearCompare
  } = useProducts();

  // Local UI state
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showCart, setShowCart] = useState(false);
  const [showCompare, setShowCompare] = useState(false);

  // Handlers
  const handleAddToCart = (product) => {
    cart.addItem(product, {
      selectedSize: product.selectedSize || 'Queen'
    });
    setShowCart(true);
  };

  const handleViewDetails = (product) => {
    setSelectedProduct(product);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header
        cartCount={cart.totalItems}
        onCartClick={() => setShowCart(true)}
        onAccountClick={() => {}}
      />

      {/* Hero Section */}
      <HeroSection />

      {/* Compare Bar (sticky bottom) */}
      <CompareBar
        products={compareList}
        onRemoveProduct={(product) => toggleCompare(product)}
        onCompare={() => setShowCompare(true)}
      />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Our Mattresses</h2>
            <p className="text-gray-500 mt-1">{productCount} results</p>
          </div>
          
          {/* Sort Dropdown */}
          <div className="flex items-center gap-3">
            <label className="text-sm text-gray-600">Sort by:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Products Layout */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filter Sidebar */}
          <FilterSidebar
            filters={filters}
            filterOptions={filterOptions}
            onUpdateFilters={updateFilters}
            onResetFilters={resetFilters}
            onToggleFirmness={toggleFirmness}
            onToggleBrand={toggleBrand}
          />

          {/* Product Grid */}
          <div className="flex-1">
            <ProductGrid
              products={products}
              compareList={compareList}
              onViewDetails={handleViewDetails}
              onAddToCart={handleAddToCart}
              onToggleCompare={toggleCompare}
              onClearFilters={resetFilters}
              emptyMessage="No mattresses match your filters"
            />
          </div>
        </div>
      </main>

      {/* Trust Section */}
      <TrustSection />

      {/* Footer */}
      <Footer />

      {/* Modals & Drawers */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <ComparisonModal
        products={compareList}
        isOpen={showCompare}
        onClose={() => setShowCompare(false)}
        onRemoveProduct={removeFromCompare}
      />

      <CartDrawer
        isOpen={showCart}
        onClose={() => setShowCart(false)}
        items={cart.items}
        onUpdateQuantity={cart.updateQuantity}
        onRemoveItem={cart.removeItem}
        onCheckout={() => alert('Checkout functionality would go here!')}
      />
    </div>
  );
}

export default App;
