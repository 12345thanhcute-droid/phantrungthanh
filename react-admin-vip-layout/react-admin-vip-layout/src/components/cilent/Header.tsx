import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Home,
  ShoppingBag,
  Zap,
  Phone,
  Package,
  ShoppingCart,
  LogIn,
  LogOut,
} from "lucide-react"; // 🎨 icon hiện đại từ Lucide

const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const username = localStorage.getItem("username");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/client/login");
  };

  // 🌟 Xác định link đang active
  const isActive = (path: string) =>
    location.pathname === path
      ? "text-indigo-600 font-semibold"
      : "text-gray-700";

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed w-full z-50 backdrop-blur-md bg-white/70 border-b border-gray-200 shadow-sm"
    >
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        {/* 🏷 Logo */}
        <Link
          to="/client/home"
          className="text-3xl font-extrabold text-indigo-600 tracking-tight"
        >
          VIP<span className="text-pink-500">Shop</span>
        </Link>

        {/* 🌐 Menu chính */}
        <nav className="hidden md:flex space-x-8 font-medium">
          <Link
            to="/client/home"
            className={`${isActive(
              "/client/home"
            )} flex items-center gap-1 hover:text-indigo-600 transition`}
          >
            <Home size={18} /> Trang chủ
          </Link>

          <Link
            to="/client/products"
            className={`${isActive(
              "/client/products"
            )} flex items-center gap-1 hover:text-indigo-600 transition`}
          >
            <ShoppingBag size={18} /> Sản phẩm
          </Link>

          <Link
            to="/client/flashSale"
            className={`${isActive(
              "/client/flashSale"
            )} flex items-center gap-1 hover:text-indigo-600 transition`}
          >
            <Zap size={18} /> Flash Sale
          </Link>

          <Link
            to="/client/contact"
            className={`${isActive(
              "/client/contact"
            )} flex items-center gap-1 hover:text-indigo-600 transition`}
          >
            <Phone size={18} /> Liên hệ
          </Link>

          <Link
            to="/client/orders"
            className={`${isActive(
              "/client/orders"
            )} flex items-center gap-1 hover:text-indigo-600 transition`}
          >
            <Package size={18} /> Đơn hàng
          </Link>
        </nav>

        {/* 👤 Phần tài khoản & giỏ hàng */}
        <div className="flex items-center space-x-4">
          {/* 🛒 Giỏ hàng */}
          <Link
            to="/client/cart"
            className="relative flex items-center justify-center bg-gradient-to-r from-pink-500 to-indigo-500 text-white px-3 py-2 rounded-lg hover:opacity-90 transition"
            title="Giỏ hàng"
          >
            <ShoppingCart size={18} className="mr-1" />
            <span className="hidden sm:inline text-sm font-medium">
              Giỏ hàng
            </span>
          </Link>

          {/* 👋 User */}
          {username ? (
            <>
              <span className="hidden sm:inline text-gray-600">
                👋 {username}
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 bg-gradient-to-r from-indigo-600 to-pink-500 text-white px-4 py-2 rounded-lg hover:opacity-90 transition"
              >
                <LogOut size={16} /> Đăng xuất
              </button>
            </>
          ) : (
            <Link
              to="/client/login"
              className="flex items-center gap-1 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              <LogIn size={16} /> Đăng nhập
            </Link>
          )}
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
