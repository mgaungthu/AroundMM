import React, { createContext, useContext, useEffect, useState } from "react";
import { getAuth, clearAuth, saveAuth, saveUserInfo } from "@/utills/secureStore";
import { User } from "@/types";
import { getProfile, logout } from "@/api/auth";





type AuthContextType = {
  isLoggedIn: boolean;
  user: User | null;
  MakeLogin: (token: string) => Promise<void>;
  MakeLogout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<any | null>(null);


  useEffect(() => {
    getAuth().then(({ token, user }) => {
      setIsLoggedIn(!!token)
      setUser(user)
    });
  }, []);

  const MakeLogin = async (token: string) => {
    await saveAuth(token);
    const {profile} = await getProfile();
    
    await saveUserInfo(profile)
    setUser(profile);
    setIsLoggedIn(true);
  };

  const MakeLogout = async () => {
    await logout();
    await clearAuth();
    setIsLoggedIn(false);
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, MakeLogin, MakeLogout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};