import React, { createContext, useState, useContext } from 'react';
import { loginUser } from '../api/productApi';

// AuthContext menyimpan status login secara global (state & hooks)
// dan dipakai AppNavigator untuk menentukan Auth Stack atau Main Tabs
// memenuhi Ketentuan Wajib #6: wajib login sebelum akses menu utama.

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const login = async (username, password) => {
    const data = await loginUser(username, password);
    setUser(data);
    setIsLoggedIn(true);
    return data;
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth harus dipakai di dalam AuthProvider');
  }
  return ctx;
}
