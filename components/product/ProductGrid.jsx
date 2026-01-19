import React from 'react';
import ProductCard from './ProductCard';

/**
 * ProductGrid - Grid layout for displaying products
 * Handles empty state and loading states
 */
function ProductGrid({
  products,
  onViewDetails,
  onAddToCart,
  onToggleCompare,
  compareList = [],
  loading = false,
  emptyMessage = 'No products found',
  onClearFilters,
  columns = 3,
  className = ''
}) {
  // Column class mapping
  const columnClasses = {
    2: 'sm:grid-cols-2',
    3: 'sm:grid-cols-2 xl:grid-cols-3',
    4: 'sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
  };

  const gridClasses = columnClasses[columns] || columnClasses[3];

  // Loading state
  if (loading) {
    return (
      <div className={`grid gap-6 ${gridClasses} ${className}`}>
        {Array.from({ length: 6 }, (_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  // Empty state
  if (products.length === 0) {
    return (
      <EmptyState
        message={emptyMessage}
        onClearFilters={onClearFilters}
      />
    );
  }

  // Products grid
  return (
    <div className={`grid gap-6 ${gridClasses} ${className}`}>
      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          onViewDetails={onViewDetails}
          onAddToCart={onAddToCart}
          onToggleCompare={onToggleCompare}
          isInCompare={compareList.some(p => p.id === product.id)}
        />
      ))}
    </div>
  );
}

// Empty state component
function EmptyState({ message, onClearFilters }) {
  return (
    <div className="text-center py-16">
      <svg
        className="w-16 h-16 text-gray-300 mx-auto mb-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <p className="text-gray-500 mb-4">{message}</p>
      {onClearFilters && (
        <button
          onClick={onClearFilters}
          className="text-indigo-600 font-medium hover:text-indigo-800 transition-colors"
        >
          Clear all filters
        </button>
      )}
    </div>
  );
}

// Loading skeleton for product card
function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 animate-pulse">
      <div className="h-52 bg-gray-200" />
      <div className="p-5">
        <div className="flex justify-between mb-3">
          <div className="h-3 w-16 bg-gray-200 rounded" />
          <div className="h-3 w-20 bg-gray-200 rounded" />
        </div>
        <div className="h-5 w-3/4 bg-gray-200 rounded mb-2" />
        <div className="h-3 w-full bg-gray-200 rounded mb-1" />
        <div className="h-3 w-2/3 bg-gray-200 rounded mb-4" />
        <div className="h-4 w-full bg-gray-200 rounded mb-4" />
        <div className="h-6 w-24 bg-gray-200 rounded mb-2" />
        <div className="h-3 w-32 bg-gray-200 rounded mb-4" />
        <div className="flex gap-2">
          <div className="flex-1 h-10 bg-gray-200 rounded-xl" />
          <div className="flex-1 h-10 bg-gray-200 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

// Export sub-components
ProductGrid.EmptyState = EmptyState;
ProductGrid.Skeleton = ProductCardSkeleton;

export default ProductGrid;
