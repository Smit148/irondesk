"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { UserRole } from "@/lib/types";

interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  gymName: string;
  gymId: string;
}

interface AuthContextType {
  user: AuthUser | null;
  role: UserRole;
  setRole: (role: UserRole) => void;
  isAuthenticated: boolean;
  login: (role: UserRole) => void;
  logout: () => void;
  hasPermission: (requiredRoles: UserRole[]) => boolean;
}

const DEMO_USERS: Record<UserRole, AuthUser> = {
  owner: {
    id: "u1",
    name: "Rajesh Malhotra",
    email: "rajesh@irondesk.com",
    phone: "9876543200",
    role: "owner",
    gymName: "Iron Paradise Gym",
    gymId: "gym1",
  },
  receptionist: {
    id: "u2",
    name: "Pooja Verma",
    email: "pooja@irondesk.com",
    phone: "9876543201",
    role: "receptionist",
    gymName: "Iron Paradise Gym",
    gymId: "gym1",
  },
  trainer: {
    id: "u3",
    name: "Vikram Singh",
    email: "vikram@irondesk.com",
    phone: "9898989801",
    role: "trainer",
    gymName: "Iron Paradise Gym",
    gymId: "gym1",
  },
  member: {
    id: "u4",
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    phone: "9876543210",
    role: "member",
    gymName: "Iron Paradise Gym",
    gymId: "gym1",
  },
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(DEMO_USERS.owner);
  const [role, setRoleState] = useState<UserRole>("owner");

  const setRole = useCallback((newRole: UserRole) => {
    setRoleState(newRole);
    setUser(DEMO_USERS[newRole]);
  }, []);

  const login = useCallback((loginRole: UserRole) => {
    setRoleState(loginRole);
    setUser(DEMO_USERS[loginRole]);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setRoleState("owner");
  }, []);

  const hasPermission = useCallback(
    (requiredRoles: UserRole[]) => {
      if (!user) return false;
      return requiredRoles.includes(role);
    },
    [user, role]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        setRole,
        isAuthenticated: !!user,
        login,
        logout,
        hasPermission,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
