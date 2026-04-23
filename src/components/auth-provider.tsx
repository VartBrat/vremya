"use client";

import { createContext, useContext, useMemo, useState } from "react";

type LocalUser = {
  name: string;
  email: string;
  password: string;
  phone?: string;
  address?: string;
};

type AuthUser = {
  name: string;
  email: string;
  phone?: string;
  address?: string;
};

type AuthContextValue = {
  user: AuthUser | null;
  login: (email: string, password: string) => { ok: boolean; message: string };
  register: (name: string, email: string, password: string) => { ok: boolean; message: string };
  updateProfile: (payload: { name: string; phone: string; address: string }) => {
    ok: boolean;
    message: string;
  };
  logout: () => void;
};

const USERS_KEY = "vremya-users";
const AUTH_KEY = "vremya-auth-user";

const AuthContext = createContext<AuthContextValue | null>(null);

function readUsers(): LocalUser[] {
  if (typeof window === "undefined") return [];

  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as LocalUser[];
  } catch {
    return [];
  }
}

function saveUsers(users: LocalUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const raw = localStorage.getItem(AUTH_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as AuthUser;
    } catch {
      return null;
    }
  });

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      login(email, password) {
        const users = readUsers();
        const match = users.find((item) => item.email.toLowerCase() === email.toLowerCase());

        if (!match || match.password !== password) {
          return { ok: false, message: "Неверный email или пароль." };
        }

        const authUser = {
          name: match.name,
          email: match.email,
          phone: match.phone,
          address: match.address,
        };
        localStorage.setItem(AUTH_KEY, JSON.stringify(authUser));
        setUser(authUser);
        return { ok: true, message: "Вход выполнен." };
      },
      register(name, email, password) {
        const users = readUsers();
        const exists = users.some((item) => item.email.toLowerCase() === email.toLowerCase());
        if (exists) {
          return { ok: false, message: "Этот email уже зарегистрирован." };
        }

        const next = [...users, { name, email, password, phone: "", address: "" }];
        saveUsers(next);

        const authUser = { name, email, phone: "", address: "" };
        localStorage.setItem(AUTH_KEY, JSON.stringify(authUser));
        setUser(authUser);
        return { ok: true, message: "Аккаунт создан." };
      },
      updateProfile(payload) {
        if (!user) {
          return { ok: false, message: "Требуется авторизация." };
        }

        const users = readUsers();
        const updatedUsers = users.map((item) =>
          item.email.toLowerCase() === user.email.toLowerCase()
            ? {
                ...item,
                name: payload.name,
                phone: payload.phone,
                address: payload.address,
              }
            : item,
        );

        saveUsers(updatedUsers);

        const updatedAuthUser: AuthUser = {
          ...user,
          name: payload.name,
          phone: payload.phone,
          address: payload.address,
        };
        localStorage.setItem(AUTH_KEY, JSON.stringify(updatedAuthUser));
        setUser(updatedAuthUser);

        return { ok: true, message: "Профиль обновлен." };
      },
      logout() {
        localStorage.removeItem(AUTH_KEY);
        setUser(null);
      },
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider.");
  }

  return context;
}
