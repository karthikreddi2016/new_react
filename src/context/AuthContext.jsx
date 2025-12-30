import { createContext, useState, useEffect } from 'react';

// Create the context
export const AuthContext = createContext();

// Create the provider component
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Load user from localStorage on app start
  useEffect(() => {
    const savedUser = localStorage. getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }
  }, []);

  // Login function (fake authentication)
  const login = (email, password) => {
    // In a real app, you'd call an API here
    // For now, we'll accept any email/password
    
    if (email && password) {
      const userData = {
        id: 1,
        name: email. split('@')[0], // Use part before @ as name
        email: email
      };
      
      setUser(userData);
      setIsAuthenticated(true);
      localStorage. setItem('user', JSON.stringify(userData));
      return { success: true };
    }
    
    return { success: false, error: 'Please enter email and password' };
  };

  // Logout function
  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('user');
  };

  // Value to share
  const value = {
    user,
    isAuthenticated,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}