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
      className={`md:w-64 w-72 bg-pink-50/80 backdrop-blur-md border-r border-pink-200 p-4 fixed md:static inset-y-0 left-0 z-40 transition-transform shadow-lg
      ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
    >
      <nav className="space-y-1">
        <NavLink
          to="/admin/dashboard"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-all
            ${isActive
              ? "bg-gradient-to-r from-pink-500 to-rose-400 text-white shadow-md"
              : "text-pink-700 hover:bg-pink-100"
            }`
          }
        >
          <LayoutDashboard size={18} /> Dashboard
        </NavLink>

        <NavLink
          to="/admin/users"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-all
            ${isActive
              ? "bg-gradient-to-r from-pink-500 to-rose-400 text-white shadow-md"
              : "text-pink-700 hover:bg-pink-100"
            }`
          }
        >
          <Users size={18} /> Người dùng
        </NavLink>

        <NavLink
          to="/admin/category"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-all
            ${isActive
              ? "bg-gradient-to-r from-pink-500 to-rose-400 text-white shadow-md"
              : "text-pink-700 hover:bg-pink-100"
            }`
          }
        >
          <List size={18} /> Danh mục
        </NavLink>

        <NavLink
          to="/admin/products"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-all
            ${isActive
              ? "bg-gradient-to-r from-pink-500 to-rose-400 text-white shadow-md"
              : "text-pink-700 hover:bg-pink-100"
            }`
          }
        >
          <Package size={18} /> Sản phẩm
        </NavLink>

        <NavLink
          to="/admin/banners"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-all
            ${isActive
              ? "bg-gradient-to-r from-pink-500 to-rose-400 text-white shadow-md"
              : "text-pink-700 hover:bg-pink-100"
            }`
          }
        >
          <Image size={18} /> Banner
        </NavLink>

        <NavLink
          to="/admin/flash-sales"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-all
            ${isActive
              ? "bg-gradient-to-r from-pink-500 to-rose-400 text-white shadow-md"
              : "text-pink-700 hover:bg-pink-100"
            }`
          }
        >
          <Zap size={18} /> Flash Sale
        </NavLink>

        <NavLink
          to="/admin/carts"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-all
            ${isActive
              ? "bg-gradient-to-r from-pink-500 to-rose-400 text-white shadow-md"
              : "text-pink-700 hover:bg-pink-100"
            }`
          }
        >
          <ShoppingCart size={18} /> Giỏ hàng
        </NavLink>

        <NavLink
          to="/admin/orders"
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-lg font-medium transition-all
            ${isActive
              ? "bg-gradient-to-r from-pink-500 to-rose-400 text-white shadow-md"
              : "text-pink-700 hover:bg-pink-100"
            }`
          }
        >
          <ClipboardList size={18} /> Đơn hàng
        </NavLink>
      </nav>
    </aside>
  );
}
