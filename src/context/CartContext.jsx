import { createContext, useState, useEffect } from 'react';

// Create the context
export const CartContext = createContext();

// Create the provider component
export function CartProvider({ children }) {
  // State:  array of cart items
  const [cartItems, setCartItems] = useState([]);

  // Load cart from localStorage when app starts
  useEffect(() => {
    const savedCart = localStorage. getItem('cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []); // Empty array = run only once on mount

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON. stringify(cartItems));
  }, [cartItems]); // Run whenever cartItems changes

  // Add item to cart
  const addToCart = (product) => {
    // Check if item already exists
    const existingItem = cartItems.find(item => item.id === product.id);

    if (existingItem) {
      // Increase quantity
      setCartItems(cartItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      // Add new item with quantity 1
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  // Remove item from cart
  const removeFromCart = (productId) => {
    setCartItems(cartItems.filter(item => item.id !== productId));
  };

  // Update quantity
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems(cartItems. map(item =>
      item. id === productId
        ? { ...item, quantity }
        : item
    ));
  };

  // Clear entire cart
  const clearCart = () => {
    setCartItems([]);
  };

  // Calculate total price
  const getCartTotal = () => {
    return cartItems.reduce((total, item) => {
      return total + (item. price * item.quantity);
    }, 0).toFixed(2);
  };

  // Get total number of items
  const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  // Value object that will be shared
  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartCount
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}