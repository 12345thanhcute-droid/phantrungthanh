import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  List,
  Package,
  Image,
  Zap,
  ShoppingCart,
  ClipboardList,
} from "lucide-react";

export default function Sidebar({ open }: { open: boolean }) {
  return (
    <aside
      className={`md:w-64 w-72 bg-slate-900/70 border-r border-slate-800 p-4 fixed md:static inset-y-0 left-0 z-40 transition-transform ${
        open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      }`}
    >
      <nav className="space-y-1">
        <NavLink
          to="/admin/dashboard"
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "sidebar-active" : ""}`
          }
        >
          <LayoutDashboard size={18} /> Dashboard
        </NavLink>

        <NavLink
          to="/admin/users"
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "sidebar-active" : ""}`
          }
        >
          <Users size={18} /> Người dùng
        </NavLink>

        <NavLink
          to="/admin/category"
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "sidebar-active" : ""}`
          }
        >
          <List size={18} /> Danh mục
        </NavLink>

        <NavLink
          to="/admin/products"
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "sidebar-active" : ""}`
          }
        >
          <Package size={18} /> Sản phẩm
        </NavLink>

        <NavLink
          to="/admin/banners"
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "sidebar-active" : ""}`
          }
        >
          <Image size={18} /> Banner
        </NavLink>

        <NavLink
          to="/admin/flash-sales"
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "sidebar-active" : ""}`
          }
        >
          <Zap size={18} /> Flash Sale
        </NavLink>

        <NavLink
          to="/admin/carts"
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "sidebar-active" : ""}`
          }
        >
          <ShoppingCart size={18} /> Giỏ hàng
        </NavLink>

        <NavLink
          to="/admin/orders"
          className={({ isActive }) =>
            `sidebar-link ${isActive ? "sidebar-active" : ""}`
          }
        >
          <ClipboardList size={18} /> Đơn hàng
        </NavLink>
      </nav>
    </aside>
  );
}
