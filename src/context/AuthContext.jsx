import React, { createContext, useContext, useEffect, useState } from "react";
import { loginUser, registerUser, getMe } from "../api/auth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("pw_user");
    const token = localStorage.getItem("pw_token");
    if (storedUser && token) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const persist = (data) => {
    const { token, ...rest } = data;
    localStorage.setItem("pw_token", token);
    localStorage.setItem("pw_user", JSON.stringify(rest));
    setUser(rest);
  };

  const login = async (email, password) => {
    const res = await loginUser({ email, password });
    persist(res.data.data);
    return res.data.data;
  };

  const register = async (payload) => {
    const res = await registerUser(payload);
    persist(res.data.data);
    return res.data.data;
  };

  // Re-pulls the current user from the API (used after profile edits) and
  // refreshes what's cached in localStorage, keeping the existing token.
  const refreshUser = async () => {
    const res = await getMe();
    const token = localStorage.getItem("pw_token");
    const fresh = { ...res.data.data, token };
    persist(fresh);
    return fresh;
  };

  const logout = () => {
    localStorage.removeItem("pw_token");
    localStorage.removeItem("pw_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
