import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

interface AuthContextType {
  userEmail: string | null;
  userName: string | null;
  userToken: string | null;
  login: (token: string, email: string, name: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [userName, setUserName] = useState<string | null>(null);
  const [userToken, setUserToken] = useState<string | null>(null);

  // Cargar del localStorage al iniciar
  useEffect(() => {
    const savedEmail = localStorage.getItem('cerrajeria_user_email');
    const savedName = localStorage.getItem('cerrajeria_user_name');
    const savedToken = localStorage.getItem('cerrajeria_user_token');
    
    if (savedEmail && savedToken) {
      setUserEmail(savedEmail);
      setUserName(savedName);
      setUserToken(savedToken);
    }
  }, []);

  const login = (token: string, email: string, name: string) => {
    setUserToken(token);
    setUserEmail(email);
    setUserName(name);
    localStorage.setItem('cerrajeria_user_email', email);
    localStorage.setItem('cerrajeria_user_name', name);
    localStorage.setItem('cerrajeria_user_token', token);
  };

  const logout = () => {
    setUserToken(null);
    setUserEmail(null);
    setUserName(null);
    localStorage.removeItem('cerrajeria_user_email');
    localStorage.removeItem('cerrajeria_user_name');
    localStorage.removeItem('cerrajeria_user_token');
  };

  return (
    <AuthContext.Provider
      value={{
        userEmail,
        userName,
        userToken,
        login,
        logout,
        isAuthenticated: !!userToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
