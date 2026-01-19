import React from 'react';

/**
 * BaseCard - Base card component with common styling
 * Other card components extend this for consistent appearance
 */

// Card variants
const cardVariants = {
  default: 'bg-white border border-gray-100',
  elevated: 'bg-white shadow-lg',
  outlined: 'bg-white border-2 border-gray-200',
  filled: 'bg-gray-50',
  interactive: 'bg-white border border-gray-100 hover:shadow-xl hover:border-gray-200 cursor-pointer'
};

// Card padding sizes
const paddingSizes = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8'
};

/**
 * BaseCard Component
 * 
 * @param {string} variant - Card style variant
 * @param {string} padding - Card padding size
 * @param {boolean} rounded - Whether card has rounded corners
 * @param {React.ReactNode} children - Card content
 * @param {React.ReactNode} header - Card header content
 * @param {React.ReactNode} footer - Card footer content
 * @param {React.ReactNode} image - Card image (rendered at top)
 * @param {function} onClick - Click handler (makes card interactive)
 */
function BaseCard({
  variant = 'default',
  padding = 'md',
  rounded = true,
  children,
  header,
  footer,
  image,
  onClick,
  className = '',
  ...props
}) {
  const baseClasses = 'transition-all duration-300';
  const variantClasses = onClick ? cardVariants.interactive : (cardVariants[variant] || cardVariants.default);
  const roundedClasses = rounded ? 'rounded-2xl overflow-hidden' : '';
  const paddingClasses = paddingSizes[padding] || paddingSizes.md;

  const combinedClasses = [
    baseClasses,
    variantClasses,
    roundedClasses,
    className
  ].filter(Boolean).join(' ');

  const Component = onClick ? 'button' : 'div';

  return (
    <Component
      className={combinedClasses}
      onClick={onClick}
      {...props}
    >
      {/* Image */}
      {image && (
        <div className="relative">
          {image}
        </div>
      )}

      {/* Header */}
      {header && (
        <div className={`border-b border-gray-100 ${paddingClasses}`}>
          {header}
        </div>
      )}

      {/* Content */}
      <div className={!header && !footer ? paddingClasses : `${paddingClasses} ${header ? 'pt-0' : ''} ${footer ? 'pb-0' : ''}`}>
        {children}
      </div>

      {/* Footer */}
      {footer && (
        <div className={`border-t border-gray-100 ${paddingClasses}`}>
          {footer}
        </div>
      )}
    </Component>
  );
}

// Sub-components for composition
BaseCard.Header = function CardHeader({ children, className = '' }) {
  return <div className={`mb-4 ${className}`}>{children}</div>;
};

BaseCard.Title = function CardTitle({ children, className = '' }) {
  return <h3 className={`text-lg font-semibold text-gray-900 ${className}`}>{children}</h3>;
};

BaseCard.Subtitle = function CardSubtitle({ children, className = '' }) {
  return <p className={`text-sm text-gray-500 ${className}`}>{children}</p>;
};

BaseCard.Body = function CardBody({ children, className = '' }) {
  return <div className={className}>{children}</div>;
};

BaseCard.Footer = function CardFooter({ children, className = '' }) {
  return <div className={`mt-4 pt-4 border-t border-gray-100 ${className}`}>{children}</div>;
};

// Export variants for extension
BaseCard.variants = cardVariants;
BaseCard.paddingSizes = paddingSizes;

export default BaseCard;
