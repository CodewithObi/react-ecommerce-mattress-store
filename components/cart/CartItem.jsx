import React from 'react';

/**
 * CartItem - Individual item in the shopping cart
 */
function CartItem({
  item,
  onUpdateQuantity,
  onRemove,
  className = ''
}) {
  const { product, quantity, selectedSize } = item;
  const unitPrice = item.getUnitPrice ? item.getUnitPrice() : item.adjustedPrice || product.price;
  const totalPrice = item.getTotalPrice ? item.getTotalPrice() : unitPrice * quantity;

  return (
    <div className={`flex gap-4 p-4 bg-gray-50 rounded-xl ${className}`}>
      {/* Product Image */}
      <img
        src={product.image}
        alt={product.name}
        className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
      />

      {/* Product Info */}
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-gray-900 truncate">{product.name}</h4>
        <p className="text-sm text-gray-500">{selectedSize || 'Queen'}</p>
        <p className="text-indigo-900 font-semibold">${unitPrice}</p>

        {/* Quantity Controls */}
        <div className="flex items-center gap-2 mt-2">
          <QuantityButton
            onClick={() => onUpdateQuantity?.(Math.max(0, quantity - 1))}
            disabled={quantity <= 1}
          >
            −
          </QuantityButton>
          
          <span className="w-8 text-center text-sm font-medium">
            {quantity}
          </span>
          
          <QuantityButton
            onClick={() => onUpdateQuantity?.(quantity + 1)}
          >
            +
          </QuantityButton>

          <button
            onClick={onRemove}
            className="ml-auto text-red-500 text-sm hover:text-red-600 transition-colors"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

// Quantity button sub-component
function QuantityButton({ children, onClick, disabled = false }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-7 h-7 bg-white border border-gray-200 rounded-lg flex items-center justify-center text-gray-500 transition-colors ${
        disabled
          ? 'opacity-50 cursor-not-allowed'
          : 'hover:bg-gray-100 hover:border-gray-300'
      }`}
    >
      {children}
    </button>
  );
}

export default CartItem;
