import React from 'react';

/**
 * PriceDisplay - Displays price with optional original price and financing
 */

/**
 * PriceDisplay Component
 * 
 * @param {number} price - Current price
 * @param {number} originalPrice - Original price (for sale display)
 * @param {boolean} showFinancing - Whether to show financing option
 * @param {number} financingMonths - Number of months for financing calculation
 * @param {string} size - Size variant
 * @param {string} currency - Currency symbol
 */
function PriceDisplay({
  price,
  originalPrice,
  showFinancing = false,
  financingMonths = 24,
  size = 'md',
  currency = '$',
  className = ''
}) {
  const monthlyPayment = Math.round(price / financingMonths);
  
  // Size configurations
  const sizeConfig = {
    sm: { price: 'text-lg', original: 'text-xs', financing: 'text-xs' },
    md: { price: 'text-2xl', original: 'text-sm', financing: 'text-sm' },
    lg: { price: 'text-3xl', original: 'text-base', financing: 'text-base' }
  };
  
  const config = sizeConfig[size] || sizeConfig.md;

  const formatPrice = (amount) => {
    return `${currency}${amount.toLocaleString()}`;
  };

  return (
    <div className={className}>
      <div className="flex items-baseline gap-2">
        <span className={`${config.price} font-bold text-indigo-900`}>
          {formatPrice(price)}
        </span>
        
        {originalPrice && originalPrice > price && (
          <span className={`${config.original} text-gray-400 line-through`}>
            {formatPrice(originalPrice)}
          </span>
        )}
      </div>
      
      {showFinancing && (
        <p className={`${config.financing} text-emerald-600 mt-1`}>
          or {formatPrice(monthlyPayment)}/mo with 0% APR financing
        </p>
      )}
    </div>
  );
}

export default PriceDisplay;
