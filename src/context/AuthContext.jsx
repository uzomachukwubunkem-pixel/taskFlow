// ============================================
// AUTH CONTEXT - Global Authentication State
// ============================================
// This context manages the current user and provides login/logout functions.
// In a real app, these functions would call a backend API (e.g., Firebase).
// For now, we use mock data to simulate authentication.

import React, { createContext, useState, useContext } from 'react';

// Named export for the context object (components need this to use useContext)
export const AuthContext = createContext(null);

// Custom hook for consuming auth context easily
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Provider component (default export)
export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // null means not logged in

  // Mock login function – replace with real API later
  const login = (email, password) => {
    // Simulate validation (any non‑empty credentials work)
    if (email && password) {
      // In a real app, you'd verify with backend and get user data
      const mockUser = {
        email,
        name: email.split('@')[0], // just for display
      };
      setUser(mockUser);
      return true; // success
    }
    return false; // failure
  };

  // Mock signup function
  const signup = (email, password, name) => {
    if (email && password && name) {
      const mockUser = { email, name };
      setUser(mockUser);
      return true;
    }
    return false;
  };

  // Logout function
  const logout = () => {
    setUser(null);
  };

  const value = {
    user,
    login,
    signup,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}