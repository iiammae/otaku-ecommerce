import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import type { Product } from '../repositories/productRepository';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { isAuthenticated } = useAuth();

  // Load cart from localStorage only if authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      setCartItems([]);
      localStorage.removeItem('otakubox_cart');
      return;
    }

    const saved = localStorage.getItem('otakubox_cart');
    if (saved) {
      try {
        setCartItems(JSON.parse(saved));
      } catch {}
    }
  }, [isAuthenticated]);

  // Persist cart items only if authenticated
  useEffect(() => {
    if (isAuthenticated && cartItems.length > 0) {
      localStorage.setItem('otakubox_cart', JSON.stringify(cartItems));
    } else if (isAuthenticated && cartItems.length === 0) {
      localStorage.removeItem('otakubox_cart');
    }
  }, [cartItems, isAuthenticated]);

  const addToCart = (product: Product) => {
    if (!isAuthenticated) return;
    
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    // Trigger success toast when item is added
    toast.success(`Successfully added ${product.name} to your cart`);
  };

  const removeFromCart = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    setCartItems(prev => prev.map(item => 
      item.product.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item
    ));
  };

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const cartTotal = useMemo(() => {
    return cartItems.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  }, [cartItems]);

  const itemCount = useMemo(() => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  }, [cartItems]);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, itemCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
