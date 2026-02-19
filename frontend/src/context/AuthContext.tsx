"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { apiRequest } from "../lib/api";

type User = {
  id: string;
  name: string;
  email: string;
  role: "student" | "admin";
};

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token =
      typeof window !== "undefined"
        ? localStorage.getItem("csehub-token")
        : null;
    if (!token) {
      setLoading(false);
      return;
    }

    apiRequest<{ user: User }>("/auth/me")
      .then((data) => setUser(data.user))
      .catch(() => {
        localStorage.removeItem("csehub-token");
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  async function login(email: string, password: string) {
    const res = await apiRequest<{ token: string; user: User }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    if (typeof window !== "undefined") {
      localStorage.setItem("csehub-token", res.token);
    }
    setUser(res.user);
  }

  async function signup(name: string, email: string, password: string) {
    const res = await apiRequest<{ token: string; user: User }>("/auth/signup", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    });
    if (typeof window !== "undefined") {
      localStorage.setItem("csehub-token", res.token);
    }
    setUser(res.user);
  }

  function logout() {
    if (typeof window !== "undefined") {
      localStorage.removeItem("csehub-token");
    }
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}

