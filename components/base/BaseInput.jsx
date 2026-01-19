import React, { forwardRef } from 'react';

/**
 * BaseInput - Base input component with common styling
 * Other input components extend this for consistent behavior
 */

// Input sizes
const inputSizes = {
  sm: 'px-3 py-2 text-sm',
  md: 'px-4 py-3 text-base',
  lg: 'px-5 py-4 text-lg'
};

/**
 * BaseInput Component
 * 
 * @param {string} type - Input type
 * @param {string} size - Input size
 * @param {string} label - Input label
 * @param {string} error - Error message
 * @param {string} hint - Hint text
 * @param {boolean} fullWidth - Whether input takes full width
 * @param {React.ReactNode} leftIcon - Icon on left side
 * @param {React.ReactNode} rightIcon - Icon on right side
 */
const BaseInput = forwardRef(function BaseInput({
  type = 'text',
  size = 'md',
  label,
  error,
  hint,
  fullWidth = true,
  leftIcon,
  rightIcon,
  className = '',
  id,
  ...props
}, ref) {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
  
  const baseClasses = 'border rounded-xl focus:outline-none focus:ring-2 transition-colors';
  const sizeClasses = inputSizes[size] || inputSizes.md;
  const widthClasses = fullWidth ? 'w-full' : '';
  const errorClasses = error
    ? 'border-red-300 focus:ring-red-500 focus:border-red-500'
    : 'border-gray-200 focus:ring-indigo-500 focus:border-indigo-500';
  const iconPaddingLeft = leftIcon ? 'pl-10' : '';
  const iconPaddingRight = rightIcon ? 'pr-10' : '';

  const combinedClasses = [
    baseClasses,
    sizeClasses,
    widthClasses,
    errorClasses,
    iconPaddingLeft,
    iconPaddingRight,
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={fullWidth ? 'w-full' : ''}>
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}
      
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            {leftIcon}
          </div>
        )}
        
        <input
          ref={ref}
          type={type}
          id={inputId}
          className={combinedClasses}
          {...props}
        />
        
        {rightIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
            {rightIcon}
          </div>
        )}
      </div>

      {error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
      
      {hint && !error && (
        <p className="mt-1 text-sm text-gray-500">{hint}</p>
      )}
    </div>
  );
});

// Export sizes for extension
BaseInput.sizes = inputSizes;

export default BaseInput;
