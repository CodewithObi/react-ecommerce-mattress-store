import React from 'react';
import BaseCard from '../base/BaseCard';
import BaseButton from '../base/BaseButton';
import StarRating from '../ui/StarRating';
import FirmnessScale from '../ui/FirmnessScale';
import PriceDisplay from '../ui/PriceDisplay';
import Badge from '../ui/Badge';

/**
 * ProductCard - Product display card extending BaseCard
 * Demonstrates composition and inheritance patterns
 */
function ProductCard({
  product,
  onViewDetails,
  onAddToCart,
  onToggleCompare,
  isInCompare = false,
  className = ''
}) {
  const {
    id,
    name,
    brand,
    price,
    originalPrice,
    image,
    description,
    rating,
    reviewCount,
    firmnessLevel
  } = product;

  // Calculate savings
  const savings = originalPrice ? originalPrice - price : 0;

  return (
    <BaseCard
      variant="interactive"
      padding="none"
      className={`group ${className}`}
    >
      {/* Image Section */}
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-700"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {savings > 0 && <Badge.Sale amount={savings} />}
        </div>
        
        {/* Compare Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleCompare?.(product);
          }}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all ${
            isInCompare 
              ? 'bg-indigo-900 text-white' 
              : 'bg-white/90 text-gray-600 hover:bg-indigo-900 hover:text-white'
          }`}
          aria-label={isInCompare ? 'Remove from compare' : 'Add to compare'}
        >
          <CompareIcon />
        </button>
      </div>

      {/* Content Section */}
      <div className="p-5">
        {/* Header */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-indigo-600 uppercase tracking-wider">
            {brand}
          </span>
          <StarRating rating={Math.round(rating)} reviewCount={reviewCount} />
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{name}</h3>

        {/* Description */}
        <p className="text-sm text-gray-500 mb-3 line-clamp-2">{description}</p>

        {/* Firmness */}
        <div className="mb-4">
          <FirmnessScale level={firmnessLevel} />
        </div>

        {/* Price */}
        <PriceDisplay
          price={price}
          originalPrice={originalPrice}
          showFinancing
        />

        {/* Actions */}
        <div className="flex gap-2 mt-4">
          <BaseButton
            variant="outline"
            size="md"
            fullWidth
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails?.(product);
            }}
          >
            View Details
          </BaseButton>
          <BaseButton
            variant="primary"
            size="md"
            fullWidth
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart?.(product);
            }}
          >
            Add to Cart
          </BaseButton>
        </div>
      </div>
    </BaseCard>
  );
}

// Compare icon component
function CompareIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
    </svg>
  );
}

export default ProductCard;
