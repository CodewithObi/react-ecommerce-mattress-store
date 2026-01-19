import React from 'react';

/**
 * Badge - Small label component for tags, status, etc.
 */

// Badge variants
const variants = {
  primary: 'bg-indigo-100 text-indigo-700',
  secondary: 'bg-gray-100 text-gray-700',
  success: 'bg-emerald-100 text-emerald-700',
  warning: 'bg-amber-100 text-amber-700',
  danger: 'bg-rose-100 text-rose-700',
  sale: 'bg-rose-500 text-white',
  new: 'bg-indigo-600 text-white',
  info: 'bg-blue-100 text-blue-700'
};

// Badge sizes
const sizes = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-xs',
  lg: 'px-3 py-1.5 text-sm'
};

/**
 * Badge Component
 * 
 * @param {string} variant - Badge color variant
 * @param {string} size - Badge size
 * @param {boolean} pill - Whether badge has pill shape
 * @param {React.ReactNode} children - Badge content
 */
function Badge({
  variant = 'primary',
  size = 'md',
  pill = true,
  children,
  className = ''
}) {
  const baseClasses = 'inline-flex items-center font-semibold';
  const variantClasses = variants[variant] || variants.primary;
  const sizeClasses = sizes[size] || sizes.md;
  const shapeClasses = pill ? 'rounded-full' : 'rounded';

  const combinedClasses = [
    baseClasses,
    variantClasses,
    sizeClasses,
    shapeClasses,
    className
  ].filter(Boolean).join(' ');

  return (
    <span className={combinedClasses}>
      {children}
    </span>
  );
}

// Preset badges for common use cases
Badge.Sale = ({ amount }) => (
  <Badge variant="sale" size="sm">
    Save ${amount}
  </Badge>
);

Badge.New = () => (
  <Badge variant="new" size="sm">
    New
  </Badge>
);

Badge.Verified = () => (
  <Badge variant="success" size="sm">
    ✓ Verified Purchase
  </Badge>
);

// Export variants and sizes
Badge.variants = variants;
Badge.sizes = sizes;

export default Badge;
