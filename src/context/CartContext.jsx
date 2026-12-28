import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'shopease_cart_v1';

// Helper function to load saved cart safely from localStorage
function loadInitialCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(loadInitialCart);
  const [toast, setToast] = useState(null);

  // Persist cart changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [cartItems]);

  // Auto-hide toast notification after 2.6 seconds
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  };

  // Add item to cart (demonstrates find(), map(), destructuring & spread operator)
  const addToCart = (product, quantity = 1) => {
    const safeQty = Math.max(1, Number(quantity) || 1);

    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);

      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + safeQty }
            : item
        );
      }

      const { id, title, price, image, category } = product;
      return [...prevItems, { id, title, price, image, category, quantity: safeQty }];
    });

    showToast(`Added "${product.title.slice(0, 28)}${product.title.length > 28 ? '...' : ''}" to cart.`);
  };

  // Update quantity of a specific cart item
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // Remove item from cart using filter()
  const removeFromCart = (productId) => {
    const target = cartItems.find((item) => item.id === productId);
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));

    if (target) {
      showToast('Item removed from cart.', 'info');
    }
  };

  // Clear entire cart
  const clearCart = (notify = false) => {
    setCartItems([]);
    if (notify) {
      showToast('Cart cleared.', 'info');
    }
  };

  // Derived cart totals
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = subtotal === 0 || subtotal >= 100 ? 0 : 8.99;
  const tax = subtotal * 0.05;
  const totalAmount = subtotal + shippingFee + tax;

  const value = {
    cartItems,
    totalItems,
    subtotal,
    shippingFee,
    tax,
    totalAmount,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    toast,
    clearToast: () => setToast(null)
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// Custom hook to consume CartContext cleanly
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider.');
  }
  return context;
}
