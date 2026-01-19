import React, { createContext, useContext, useReducer, useCallback } from 'react';
import CartService from '../services/CartService';

/**
 * Cart Context - Provides global cart state management
 * Uses Context API with useReducer for predictable state updates
 */

// Action types
const CartActions = {
  ADD_ITEM: 'ADD_ITEM',
  REMOVE_ITEM: 'REMOVE_ITEM',
  UPDATE_QUANTITY: 'UPDATE_QUANTITY',
  CLEAR_CART: 'CLEAR_CART',
  SET_CART: 'SET_CART'
};

// Initial state
const initialState = {
  items: [],
  itemCount: 0,
  totalItems: 0,
  subtotal: 0,
  isOpen: false
};

// Reducer function
function cartReducer(state, action) {
  const cartService = CartService.getInstance();
  
  switch (action.type) {
    case CartActions.ADD_ITEM: {
      const newState = cartService.addItem(action.payload.product, action.payload.options);
      return { ...state, ...newState };
    }
    case CartActions.REMOVE_ITEM: {
      const newState = cartService.removeItem(action.payload.index);
      return { ...state, ...newState };
    }
    case CartActions.UPDATE_QUANTITY: {
      const newState = cartService.updateQuantity(action.payload.index, action.payload.quantity);
      return { ...state, ...newState };
    }
    case CartActions.CLEAR_CART: {
      const newState = cartService.clearCart();
      return { ...state, ...newState };
    }
    case CartActions.SET_CART: {
      return { ...state, ...action.payload };
    }
    default:
      return state;
  }
}

// Create context
const CartContext = createContext(null);

/**
 * CartProvider - Wraps app to provide cart state
 */
export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Action creators
  const addItem = useCallback((product, options = {}) => {
    dispatch({ type: CartActions.ADD_ITEM, payload: { product, options } });
  }, []);

  const removeItem = useCallback((index) => {
    dispatch({ type: CartActions.REMOVE_ITEM, payload: { index } });
  }, []);

  const updateQuantity = useCallback((index, quantity) => {
    dispatch({ type: CartActions.UPDATE_QUANTITY, payload: { index, quantity } });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: CartActions.CLEAR_CART });
  }, []);

  // Calculate derived values
  const getMonthlyPayment = useCallback((months = 24) => {
    return Math.round(state.subtotal / months);
  }, [state.subtotal]);

  const value = {
    ...state,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getMonthlyPayment,
    isEmpty: state.items.length === 0
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

/**
 * useCart - Custom hook to access cart context
 */
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

export default CartContext;
