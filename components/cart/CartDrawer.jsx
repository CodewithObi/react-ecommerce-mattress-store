import React from 'react';
import BaseButton from '../base/BaseButton';
import CartItem from './CartItem';

/**
 * CartDrawer - Slide-out cart panel
 * Uses composition with CartItem component
 */
function CartDrawer({
  isOpen,
  onClose,
  items = [],
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  className = ''
}) {
  // Calculate totals
  const subtotal = items.reduce((sum, item) => {
    const price = item.getTotalPrice ? item.getTotalPrice() : 
      (item.adjustedPrice || item.product.price) * item.quantity;
    return sum + price;
  }, 0);
  
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const monthlyPayment = Math.round(subtotal / 24);

  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? 'visible' : 'invisible'}`}>
      {/* Overlay */}
      <div
        className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div
        className={`absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } ${className}`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <CartDrawerHeader
            itemCount={items.length}
            onClose={onClose}
          />

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <CartEmptyState />
            ) : (
              <div className="space-y-4">
                {items.map((item, index) => (
                  <CartItem
                    key={item.id || index}
                    item={item}
                    onUpdateQuantity={(qty) => onUpdateQuantity?.(index, qty)}
                    onRemove={() => onRemoveItem?.(index)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <CartDrawerFooter
              subtotal={subtotal}
              monthlyPayment={monthlyPayment}
              onCheckout={onCheckout}
            />
          )}
        </div>
      </div>
    </div>
  );
}

// Header sub-component
function CartDrawerHeader({ itemCount, onClose }) {
  return (
    <div className="p-6 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
      <h2 className="text-xl font-bold text-gray-900">
        Your Cart ({itemCount})
      </h2>
      <button
        onClick={onClose}
        className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:text-gray-800 hover:bg-gray-200 transition-colors"
        aria-label="Close cart"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}

// Empty state sub-component
function CartEmptyState() {
  return (
    <div className="text-center py-12">
      <svg
        className="w-16 h-16 text-gray-300 mx-auto mb-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
        />
      </svg>
      <p className="text-gray-500">Your cart is empty</p>
      <p className="text-sm text-gray-400 mt-2">
        Add some mattresses to get started!
      </p>
    </div>
  );
}

// Footer sub-component
function CartDrawerFooter({ subtotal, monthlyPayment, onCheckout }) {
  return (
    <div className="p-6 border-t border-gray-100 bg-gray-50 flex-shrink-0">
      <div className="flex items-center justify-between mb-4">
        <span className="text-gray-600">Subtotal</span>
        <span className="text-2xl font-bold text-gray-900">
          ${subtotal.toLocaleString()}
        </span>
      </div>
      
      <p className="text-sm text-emerald-600 mb-4">
        ✓ Free shipping & returns included
      </p>
      
      <BaseButton
        variant="primary"
        size="lg"
        fullWidth
        onClick={onCheckout}
      >
        Checkout
      </BaseButton>
      
      <p className="text-xs text-center text-gray-500 mt-3">
        or ${monthlyPayment}/mo with 0% APR financing
      </p>
    </div>
  );
}

// Export sub-components
CartDrawer.Header = CartDrawerHeader;
CartDrawer.EmptyState = CartEmptyState;
CartDrawer.Footer = CartDrawerFooter;

export default CartDrawer;
