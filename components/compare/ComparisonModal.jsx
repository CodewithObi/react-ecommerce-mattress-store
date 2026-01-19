import React from 'react';
import BaseModal from '../base/BaseModal';
import StarRating from '../ui/StarRating';

/**
 * ComparisonModal - Side-by-side product comparison
 * Extends BaseModal with comparison-specific functionality
 */
function ComparisonModal({
  products = [],
  isOpen,
  onClose,
  onRemoveProduct
}) {
  if (products.length === 0) return null;

  // Comparison attributes
  const comparisonAttributes = [
    { key: 'price', label: 'Price', render: (p) => <span className="font-bold text-indigo-900">${p.price}</span> },
    { key: 'rating', label: 'Rating', render: (p) => (
      <div className="flex justify-center items-center gap-1">
        <StarRating rating={Math.round(p.rating)} />
        <span className="text-sm text-gray-500">{p.rating}</span>
      </div>
    )},
    { key: 'firmness', label: 'Firmness', render: (p) => <span className="text-gray-700">{p.firmness}</span> },
    { key: 'sizes', label: 'Sizes', render: (p) => <span className="text-sm text-gray-600">{p.sizes.join(', ')}</span> },
    { key: 'warranty', label: 'Warranty', render: (p) => <span className="text-sm text-gray-600">{p.warranty}</span> },
    { key: 'features', label: 'Key Features', render: (p) => (
      <span className="text-sm text-gray-600">{p.features.slice(0, 3).join(' • ')}</span>
    )}
  ];

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      title="Compare Mattresses"
    >
      <div className="p-6 overflow-x-auto">
        <table className="w-full min-w-[600px]">
          {/* Product Headers */}
          <thead>
            <tr>
              <th className="text-left p-3 text-sm font-medium text-gray-500 w-32" />
              {products.map(product => (
                <th key={product.id} className="p-3 text-center">
                  <ComparisonProductHeader
                    product={product}
                    onRemove={() => onRemoveProduct?.(product.id)}
                  />
                </th>
              ))}
            </tr>
          </thead>

          {/* Comparison Rows */}
          <tbody>
            {comparisonAttributes.map((attr, index) => (
              <tr
                key={attr.key}
                className={`border-t border-gray-100 ${index % 2 === 1 ? 'bg-gray-50' : ''}`}
              >
                <td className="p-3 text-sm font-medium text-gray-500">
                  {attr.label}
                </td>
                {products.map(product => (
                  <td key={product.id} className="p-3 text-center">
                    {attr.render(product)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </BaseModal>
  );
}

// Product header in comparison table
function ComparisonProductHeader({ product, onRemove }) {
  return (
    <div className="relative">
      <button
        onClick={onRemove}
        className="absolute -top-2 -right-2 w-6 h-6 bg-red-100 rounded-full text-red-500 text-xs flex items-center justify-center hover:bg-red-200 transition-colors"
        aria-label={`Remove ${product.name} from comparison`}
      >
        ×
      </button>
      <img
        src={product.image}
        alt={product.name}
        className="w-32 h-20 object-cover rounded-lg mx-auto mb-2"
      />
      <p className="font-semibold text-gray-900">{product.name}</p>
      <p className="text-sm text-indigo-600">{product.brand}</p>
    </div>
  );
}

export default ComparisonModal;
