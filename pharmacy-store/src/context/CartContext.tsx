import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product } from '../data/products';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';

interface CartItem extends Product {
  cartQuantity: number;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartCount: () => number;
  getTaxAmount: () => number;
  getShippingCost: () => number;
  getFinalTotal: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { t } = useTranslation();

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('pharmacy_cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('pharmacy_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product: Product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        const updatedItems = prevItems.map(item =>
          item.id === product.id
            ? { ...item, cartQuantity: Math.min(item.cartQuantity + 1, item.quantity) }
            : item
        );
        toast.success(t('addedToCart'), {
          position: 'bottom-center',
          style: {
            background: '#10b981',
            color: 'white',
          },
        });
        return updatedItems;
      } else {
        toast.success(t('addedToCart'), {
          position: 'bottom-center',
          style: {
            background: '#10b981',
            color: 'white',
          },
        });
        return [...prevItems, { ...product, cartQuantity: 1 }];
      }
    });
  };

  const removeFromCart = (productId: string) => {
    setCartItems(prevItems => {
      toast.error(t('removedFromCart'), {
        position: 'bottom-center',
        style: {
          background: '#ef4444',
          color: 'white',
        },
      });
      return prevItems.filter(item => item.id !== productId);
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId
          ? { ...item, cartQuantity: Math.min(quantity, item.quantity) }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('pharmacy_cart');
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.cartQuantity), 0);
  };

  const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.cartQuantity, 0);
  };

  const getTaxAmount = () => {
    return getCartTotal() * 0.15; // 15% VAT
  };

  const getShippingCost = () => {
    const subtotal = getCartTotal();
    if (subtotal === 0) return 0;
    return subtotal >= 100 ? 0 : 15; // Free shipping for orders over 100 SAR
  };

  const getFinalTotal = () => {
    return getCartTotal() + getTaxAmount() + getShippingCost();
  };

  const value: CartContextType = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartCount,
    getTaxAmount,
    getShippingCost,
    getFinalTotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};