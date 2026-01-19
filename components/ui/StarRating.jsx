import React from 'react';

/**
 * StarRating - Displays star rating with visual indicators
 */

// Size configurations
const sizes = {
  sm: 'text-sm gap-0.5',
  md: 'text-base gap-1',
  lg: 'text-xl gap-1',
  xl: 'text-2xl gap-1.5'
};

/**
 * StarRating Component
 * 
 * @param {number} rating - Rating value (0-5)
 * @param {number} maxRating - Maximum rating (default 5)
 * @param {string} size - Size variant
 * @param {boolean} showValue - Whether to show numeric value
 * @param {number} reviewCount - Number of reviews to display
 * @param {boolean} interactive - Whether stars are clickable
 * @param {function} onChange - Handler when rating changes (for interactive mode)
 */
function StarRating({
  rating = 0,
  maxRating = 5,
  size = 'sm',
  showValue = false,
  reviewCount,
  interactive = false,
  onChange,
  className = ''
}) {
  const sizeClasses = sizes[size] || sizes.sm;
  
  const handleClick = (index) => {
    if (interactive && onChange) {
      onChange(index + 1);
    }
  };

  const renderStar = (index) => {
    const filled = index < Math.floor(rating);
    const halfFilled = !filled && index < rating;
    
    return (
      <span
        key={index}
        onClick={() => handleClick(index)}
        className={`${filled ? 'text-amber-400' : halfFilled ? 'text-amber-300' : 'text-gray-300'} ${interactive ? 'cursor-pointer hover:text-amber-400' : ''}`}
        role={interactive ? 'button' : 'presentation'}
        aria-label={interactive ? `Rate ${index + 1} stars` : undefined}
      >
        ★
      </span>
    );
  };

  return (
    <div className={`flex items-center ${sizeClasses} ${className}`}>
      <div className="flex items-center">
        {Array.from({ length: maxRating }, (_, i) => renderStar(i))}
      </div>
      
      {showValue && (
        <span className="ml-1 text-gray-700 font-medium">
          {rating.toFixed(1)}
        </span>
      )}
      
      {reviewCount !== undefined && (
        <span className="ml-1 text-gray-500 text-xs">
          ({reviewCount.toLocaleString()})
        </span>
      )}
    </div>
  );
}

// Export sizes for reference
StarRating.sizes = sizes;

export default StarRating;
