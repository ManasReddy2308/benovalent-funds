import { create } from "zustand";

type Role = "ADMIN" | "STAFF" | null;

interface AuthState {
  role: Role;
  isAuthenticated: boolean;
  staffApproved: boolean;

  login: (role: Role) => void;
  approveStaff: () => void;
  revokeStaff: () => void;   // ✅ ADDED
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  role: null,
  isAuthenticated: false,
  staffApproved: false,

  login: (role) =>
    set({
      role,
      isAuthenticated: true,
      staffApproved: role === "ADMIN", // admin auto approved
    }),

  approveStaff: () =>
    set({
      staffApproved: true,
    }),

  revokeStaff: () =>
    set({
      staffApproved: false,
    }),

  logout: () =>
    set({
      role: null,
      isAuthenticated: false,
      staffApproved: false,
    }),
}));
