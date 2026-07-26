"use client";

import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [toast, setToast] = useState({ show: false, message: "" });

  const addToCart = (product) => {
    setCartItems((prev) => [...prev, { ...product, cartId: Date.now() }]);
    setToast({ show: true, message: `${product.name} added to cart!` });
  };

  const removeFromCart = (cartId) => {
    setCartItems((prev) => prev.filter(item => item.cartId !== cartId));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const cartCount = cartItems.length;

  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast({ show: false, message: "" });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  return (
    <CartContext.Provider value={{ cartItems, cartCount, addToCart, removeFromCart, clearCart, toast, isMenuOpen, setIsMenuOpen }}>
      {children}
      
      {/* Toast Notification */}
      <div className={`fixed bottom-0 right-0 p-8 z-[200] transition-all duration-500 transform ${toast.show ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
        <div className="glass bg-white/90 px-8 py-4 rounded-2xl shadow-2xl border-neon-blue flex items-center gap-4">
          <div className="w-2 h-2 rounded-full bg-neon-blue neon-glow-blue animate-pulse" />
          <span className="font-bold tracking-tight text-foreground">{toast.message}</span>
        </div>
      </div>
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
