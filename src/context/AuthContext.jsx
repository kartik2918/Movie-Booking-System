import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('cinema_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('cinema_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('cinema_user');
    }
  }, [user]);

  const login = (email, password) => {
    if (email === 'admin@cineticket.com' && password === 'admin123') {
      setUser({ role: 'admin', name: 'Admin User', email });
      return true;
    } else if (email && password) {
      setUser({ role: 'user', name: email.split('@')[0], email });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
