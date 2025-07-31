
"use client";

import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useToast } from "@/components/ui/use-toast";

interface User {
  name: string;
  email: string;
  role: 'admin' | 'user';
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      if(parsedUser.role === 'admin') {
        setUser(parsedUser);
      }
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (email: string, pass: string) => {
    // Mock authentication
    if (email === 'admin@example.com' && pass === 'password') {
      const userData: User = { name: 'Admin Kullanıcısı', email, role: 'admin' };
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      router.push('/dashboard');
    } else {
      toast({
        variant: "destructive",
        title: "Giriş Başarısız",
        description: "Geçersiz e-posta veya şifre.",
      })
      throw new Error('Invalid credentials');
    }
  }, [router, toast]);

  const logout = useCallback(() => {
    localStorage.removeItem('user');
    setUser(null);
    router.push('/login');
  }, [router]);
  
  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth bir AuthProvider içinde kullanılmalıdır');
  }
  return context;
}
