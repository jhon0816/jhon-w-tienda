import { useMemo, useState } from 'react';
import { buildWhatsAppCheckoutUrl, formatCOP } from '../services/checkout';

export function useCart() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const cartTotal = useMemo(() => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  }, [cart]);

  const cartTotalStr = useMemo(() => formatCOP(cartTotal), [cartTotal]);

  const cartCount = useMemo(() => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  }, [cart]);

  const addToCart = (product, size = 'M') => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.product.id === product.id && item.size === size);

      if (existingIndex > -1) {
        return prevCart.map((item, index) =>
          index === existingIndex ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [...prevCart, { product, size, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (itemIndex, quantity) => {
    if (quantity <= 0) {
      setCart((prevCart) => prevCart.filter((_, index) => index !== itemIndex));
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item, index) => (index === itemIndex ? { ...item, quantity } : item))
    );
  };

  const removeFromCart = (itemIndex) => {
    setCart((prevCart) => prevCart.filter((_, index) => index !== itemIndex));
  };

  const checkoutToWhatsApp = () => {
    if (cart.length === 0) return;
    window.open(buildWhatsAppCheckoutUrl(cart, cartTotalStr), '_blank');
  };

  return {
    cart,
    cartCount,
    cartTotalStr,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    updateQuantity,
    removeFromCart,
    checkoutToWhatsApp,
  };
}
