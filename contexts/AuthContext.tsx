import React, { createContext, useContext, useEffect, useState } from "react";

export type User = {
  username: string;
  password: string;
};

type AuthContextType = {
  isAuthenticated: boolean;
  user: User | null;
  login: (username: string, password: string) => void;
  logOut: () => void;
  isLoading: boolean;
};

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  user: null,
  isLoading: true,
  login: () => {},
  logOut: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const isAuthenticated = user !== null;
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // İlk yüklemede loading'i false yap
    // Eğer AsyncStorage'dan veri çekilecekse burada yapılır
    setIsLoading(false);
  }, []);

  const login = (username: string, password: string) => {
    setUser({ username, password });
  };

  const logOut = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, login, logOut, isAuthenticated, isLoading }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
