import React from 'react';

/**
 * BaseButton - Base button component with common styling
 * Other button components extend this for consistent behavior
 */

// Button variants configuration
const variants = {
  primary: 'bg-indigo-900 text-white hover:bg-indigo-800 shadow-lg shadow-indigo-900/25',
  secondary: 'border-2 border-gray-200 text-gray-700 hover:border-indigo-900 hover:text-indigo-900',
  outline: 'border-2 border-indigo-900 text-indigo-900 hover:bg-indigo-50',
  ghost: 'text-gray-600 hover:bg-gray-100',
  danger: 'bg-red-500 text-white hover:bg-red-600',
  link: 'text-indigo-600 hover:text-indigo-800 underline'
};

// Button sizes
const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-8 py-3 text-base',
  xl: 'px-10 py-4 text-lg'
};

/**
 * BaseButton Component
 * 
 * @param {string} variant - Button style variant
 * @param {string} size - Button size
 * @param {boolean} fullWidth - Whether button takes full width
 * @param {boolean} disabled - Whether button is disabled
 * @param {boolean} loading - Whether button is in loading state
 * @param {React.ReactNode} children - Button content
 * @param {string} className - Additional CSS classes
 * @param {function} onClick - Click handler
 */
function BaseButton({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  loading = false,
  children,
  className = '',
  onClick,
  type = 'button',
  ...props
}) {
  const baseClasses = 'rounded-xl font-medium transition-all duration-200 inline-flex items-center justify-center';
  const variantClasses = variants[variant] || variants.primary;
  const sizeClasses = sizes[size] || sizes.md;
  const widthClasses = fullWidth ? 'w-full' : '';
  const disabledClasses = disabled || loading ? 'opacity-50 cursor-not-allowed' : '';

  const combinedClasses = [
    baseClasses,
    variantClasses,
    sizeClasses,
    widthClasses,
    disabledClasses,
    className
  ].filter(Boolean).join(' ');

  return (
    <button
      type={type}
      className={combinedClasses}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {loading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}
      {children}
    </button>
  );
}

// Export variants and sizes for extension
BaseButton.variants = variants;
BaseButton.sizes = sizes;

export default BaseButton;
