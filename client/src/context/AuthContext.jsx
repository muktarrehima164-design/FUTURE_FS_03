import { createContext, useContext, useMemo, useState } from 'react';
import api from '../services/api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => api.getToken());
  const [admin, setAdmin] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('teqwa_admin') || 'null');
    } catch {
      return null;
    }
  });

  const login = async (credentials) => {
    const result = await api.loginAdmin(credentials);
    const nextToken = result.data?.token;
    const nextAdmin = result.data?.admin;

    api.setToken(nextToken);
    localStorage.setItem('teqwa_admin', JSON.stringify(nextAdmin || {}));

    setToken(nextToken);
    setAdmin(nextAdmin || {});
    return result;
  };

  const logout = () => {
    api.clearToken();
    localStorage.removeItem('teqwa_admin');
    setToken(null);
    setAdmin(null);
  };

  const value = useMemo(
    () => ({
      token,
      admin,
      isAuthenticated: Boolean(token),
      login,
      logout
    }),
    [token, admin]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider.');
  return context;
}
