import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

// Create Context
const AppContext = createContext();

// Provider
export const AppProvider = ({ children }) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [user, setUser] = useState(null);

  // Persist cart items in localStorage
  const [cartItems, setCartItems] = useState(() => {
    const storedCart = localStorage.getItem("cartItems");
    return storedCart ? JSON.parse(storedCart) : [];
  });

  // Fetch user profile
  useEffect(() => {
    const fetchUserProfile = async () => {
      if (token) {
        try {
          const res = await axios.get(`${backendUrl}/api/users/profile`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setUser(res.data);
        } catch (error) {
          console.error("Error fetching user profile:", error);
        }
      }
    };

    fetchUserProfile();
  }, [token, backendUrl]);

  // Update localStorage when cartItems change
  useEffect(() => {
    if (cartItems.length > 0) {
      localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }
  }, [cartItems]);

  // Add to Cart
  const addToCart = (foodItem) => {
    const exists = cartItems.find(item => item._id === foodItem._id);
    if (exists) {
      setCartItems(cartItems.map(item =>
        item._id === foodItem._id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCartItems([...cartItems, { ...foodItem, quantity: 1 }]);
    }
  };

  // Remove from Cart
  const removeFromCart = (foodId) => {
    setCartItems(cartItems.filter(item => item._id !== foodId));
  };

  // Increase Quantity
  const increaseQuantity = (foodId) => {
    setCartItems(cartItems.map(item =>
      item._id === foodId ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  // Decrease Quantity
  const decreaseQuantity = (foodId) => {
    setCartItems(cartItems.map(item =>
      item._id === foodId
        ? { ...item, quantity: Math.max(1, item.quantity - 1) }
        : item
    ));
  };

  return (
    <AppContext.Provider value={{
      token, setToken,
      user, setUser,
      cartItems, setCartItems,
      addToCart, removeFromCart,
      increaseQuantity, decreaseQuantity
    }}>
      {children}
    </AppContext.Provider>
  );
};

// Custom Hook to use context
export const useAppContext = () => useContext(AppContext);
