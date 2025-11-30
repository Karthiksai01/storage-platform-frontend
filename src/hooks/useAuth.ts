import { useState, useEffect } from 'react';

export default function useAuth() {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  useEffect(() => {
    const onStorage = () => setToken(localStorage.getItem('token'));
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);
  const login = (tokenVal: string) => {
    localStorage.setItem('token', tokenVal);
    setToken(tokenVal);
  };
  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };
  return { token, login, logout };
}
