import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product, ProductColor } from './types';

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, color: ProductColor, quantity: number) => void;
  removeFromCart: (productId: string, colorName: string) => void;
  updateQuantity: (productId: string, colorName: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem('makary_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('makary_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product, color: ProductColor, quantity: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedColor.name === color.name);
      if (existing) {
        return prev.map(item => 
          (item.id === product.id && item.selectedColor.name === color.name)
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { 
        id: product.id, 
        name: product.name, 
        price: product.price, 
        quantity, 
        image: product.images[0], 
        selectedColor: color,
        category: product.category
      }];
    });
  };

  const removeFromCart = (productId: string, colorName: string) => {
    setCart(prev => prev.filter(item => !(item.id === productId && item.selectedColor.name === colorName)));
  };

  const updateQuantity = (productId: string, colorName: string, quantity: number) => {
    if (quantity < 1) return;
    setCart(prev => prev.map(item => 
      (item.id === productId && item.selectedColor.name === colorName)
        ? { ...item, quantity }
        : item
    ));
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
