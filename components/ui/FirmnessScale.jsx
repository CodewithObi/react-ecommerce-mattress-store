import React from 'react';

/**
 * FirmnessScale - Visual scale showing mattress firmness level
 */

/**
 * FirmnessScale Component
 * 
 * @param {number} level - Firmness level (1-10)
 * @param {number} maxLevel - Maximum level (default 10)
 * @param {boolean} showLabels - Whether to show Soft/Firm labels
 * @param {string} size - Size variant
 */
function FirmnessScale({
  level = 5,
  maxLevel = 10,
  showLabels = true,
  size = 'md',
  className = ''
}) {
  // Size configurations
  const sizeConfig = {
    sm: { box: 'w-2 h-2', gap: 'gap-0.5', text: 'text-xs' },
    md: { box: 'w-3 h-3', gap: 'gap-0.5', text: 'text-xs' },
    lg: { box: 'w-4 h-4', gap: 'gap-1', text: 'text-sm' }
  };
  
  const config = sizeConfig[size] || sizeConfig.md;

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {showLabels && (
        <span className={`${config.text} text-gray-500`}>Soft</span>
      )}
      
      <div className={`flex ${config.gap}`}>
        {Array.from({ length: maxLevel }, (_, i) => (
          <div
            key={i}
            className={`${config.box} rounded-sm transition-colors ${
              i < level ? 'bg-indigo-900' : 'bg-gray-200'
            }`}
            aria-hidden="true"
          />
        ))}
      </div>
      
      {showLabels && (
        <span className={`${config.text} text-gray-500`}>Firm</span>
      )}
      
      <span className="sr-only">Firmness level {level} out of {maxLevel}</span>
    </div>
  );
}

export default FirmnessScale;
