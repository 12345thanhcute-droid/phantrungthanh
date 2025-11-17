import { create } from "zustand";

export type Role = "ADMIN" | "USER" ;

export interface User {
  id: number;
  username: string;
  email: string;
  role: Role;
  phone?: string;
  address?: string;
  created?: string;
  updated?: string;
}

const AUTH_TOKEN = "token";
const AUTH_ROLE = "userRole";
const AUTH_USER = "userEmail";

type Store = {
  // Auth
  isLoggedIn: boolean;
  userInfo?: { username: string; role: Role; token: string };
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;

  // Users CRUD
  users: User[];
  fetchUsers: () => Promise<void>;
  getUser: (id: number) => Promise<User | null>;
  addUser: (user: Partial<User>) => Promise<void>;
  updateUser: (id: number, patch: Partial<User>) => Promise<void>;
  removeUser: (id: number) => Promise<void>;
};

export const useAppStore = create<Store>((set, get) => ({
  // Auth
  isLoggedIn:
    !!localStorage.getItem(AUTH_TOKEN) &&
    localStorage.getItem(AUTH_ROLE) === "ADMIN",

  userInfo: localStorage.getItem(AUTH_USER)
    ? {
        username: localStorage.getItem(AUTH_USER)!,
        role: (localStorage.getItem(AUTH_ROLE)! as Role) || "USER",
        token: localStorage.getItem(AUTH_TOKEN)!,
      }
    : undefined,

  login: async (email, password) => {
    try {
      const res = await fetch("http://localhost:8080/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: email, password }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Đăng nhập thất bại!");
      if (data.role !== "ADMIN") throw new Error("Bạn không có quyền ADMIN!");

      localStorage.setItem(AUTH_TOKEN, data.token);
      localStorage.setItem(AUTH_USER, data.username);
      localStorage.setItem(AUTH_ROLE, data.role);

      set({
        isLoggedIn: true,
        userInfo: { username: data.username, role: data.role, token: data.token },
      });

      return true;
    } catch (err) {
      console.error("Lỗi đăng nhập:", err);
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem(AUTH_TOKEN);
    localStorage.removeItem(AUTH_ROLE);
    localStorage.removeItem(AUTH_USER);
    set({ isLoggedIn: false, userInfo: undefined });
  },

  // User CRUD
  users: [],

  fetchUsers: async () => {
    try {
      const token = localStorage.getItem(AUTH_TOKEN);
      const res = await fetch("http://localhost:8080/api/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Không tải được danh sách người dùng!");
      const data = await res.json();
      set({ users: data });
    } catch (err) {
      console.error("Lỗi tải users:", err);
    }
  },

  getUser: async (id) => {
    try {
      const token = localStorage.getItem(AUTH_TOKEN);
      const res = await fetch(`http://localhost:8080/api/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Không tìm thấy user!");
      return await res.json();
    } catch (err) {
      console.error("Lỗi lấy user:", err);
      return null;
    }
  },

  addUser: async (user) => {
    try {
      const token = localStorage.getItem(AUTH_TOKEN);
      const res = await fetch("http://localhost:8080/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(user),
      });
      if (!res.ok) throw new Error("Không thêm được user!");
      await get().fetchUsers();
    } catch (err) {
      console.error("Lỗi thêm user:", err);
    }
  },

  updateUser: async (id, patch) => {
    try {
      const token = localStorage.getItem(AUTH_TOKEN);
      const res = await fetch(`http://localhost:8080/api/users/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(patch),
      });
      if (!res.ok) throw new Error("Không cập nhật được user!");
      await get().fetchUsers();
    } catch (err) {
      console.error("Lỗi cập nhật user:", err);
    }
  },

  removeUser: async (id) => {
    try {
      const token = localStorage.getItem(AUTH_TOKEN);
      const res = await fetch(`http://localhost:8080/api/users/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Không xoá được user!");
      await get().fetchUsers();
    } catch (err) {
      console.error("Lỗi xoá user:", err);
    }
  },
}));
