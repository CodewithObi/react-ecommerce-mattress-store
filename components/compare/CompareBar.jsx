import React from 'react';
import BaseButton from '../base/BaseButton';

/**
 * CompareBar - Sticky bottom bar showing selected products for comparison
 */
function CompareBar({
  products = [],
  onRemoveProduct,
  onCompare,
  maxProducts = 4,
  className = ''
}) {
  if (products.length === 0) return null;

  return (
    <div className={`fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-30 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Left: Info and Thumbnails */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-600">
              {products.length} mattress{products.length > 1 ? 'es' : ''} selected
              {products.length < maxProducts && (
                <span className="text-gray-400 ml-1">
                  (select up to {maxProducts})
                </span>
              )}
            </span>
            
            {/* Product Thumbnails */}
            <div className="flex gap-2">
              {products.map(product => (
                <CompareBarThumbnail
                  key={product.id}
                  product={product}
                  onRemove={() => onRemoveProduct?.(product)}
                />
              ))}
            </div>
          </div>

          {/* Right: Compare Button */}
          <BaseButton
            variant="primary"
            size="md"
            onClick={onCompare}
            disabled={products.length < 2}
          >
            Compare Now
          </BaseButton>
        </div>
      </div>
    </div>
  );
}

// Thumbnail component
function CompareBarThumbnail({ product, onRemove }) {
  return (
    <div className="relative group">
      <img
        src={product.image}
        alt={product.name}
        className="w-12 h-12 object-cover rounded-lg border border-gray-200"
      />
      <button
        onClick={onRemove}
        className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
        aria-label={`Remove ${product.name}`}
      >
        ×
      </button>
    </div>
  );
}

export default CompareBar;
