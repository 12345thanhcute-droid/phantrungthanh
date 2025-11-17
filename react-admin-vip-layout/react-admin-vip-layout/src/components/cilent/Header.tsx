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
} from "lucide-react";

const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const username = localStorage.getItem("username");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/client/login");
  };

  const isActive = (path: string) =>
    location.pathname === path
      ? "text-yellow-400 font-semibold"
      : "text-gray-200 hover:text-yellow-300";

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed w-full z-50 backdrop-blur-md bg-black/80 border-b border-gray-800 shadow-md"
    >
      <div className="container mx-auto flex justify-between items-center py-4 px-6">

        {/* Logo */}
        <Link
          to="/client/home"
          className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-300 tracking-tight"
        >
          Tường <span className="text-pink-500">Luxury</span>
        </Link>

        {/* Menu */}
        <nav className="hidden md:flex space-x-8 font-medium">
          <Link to="/client/home" className={`flex items-center gap-1 ${isActive("/client/home")}`}>
            <Home size={18} /> Trang chủ
          </Link>

          <Link to="/client/products" className={`flex items-center gap-1 ${isActive("/client/products")}`}>
            <ShoppingBag size={18} /> Sản phẩm
          </Link>

          <Link to="/client/flashSale" className={`flex items-center gap-1 ${isActive("/client/flashSale")}`}>
            <Zap size={18} /> Flash Sale
          </Link>

          <Link to="/client/contact" className={`flex items-center gap-1 ${isActive("/client/contact")}`}>
            <Phone size={18} /> Liên hệ
          </Link>

          <Link to="/client/orders" className={`flex items-center gap-1 ${isActive("/client/orders")}`}>
            <Package size={18} /> Đơn hàng
          </Link>
        </nav>

        {/* Account & Cart */}
        <div className="flex items-center space-x-4">
          <Link
            to="/client/cart"
            className="relative flex items-center justify-center bg-gradient-to-r from-yellow-400 to-yellow-300 text-black px-3 py-2 rounded-lg hover:opacity-90 transition"
            title="Giỏ hàng"
          >
            <ShoppingCart size={18} className="mr-1" />
            <span className="hidden sm:inline text-sm font-medium">Giỏ hàng</span>
          </Link>

          {username ? (
            <>
              <span className="hidden sm:inline text-gray-200">👋 {username}</span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 bg-gradient-to-r from-yellow-400 to-yellow-300 text-black px-4 py-2 rounded-lg hover:opacity-90 transition"
              >
                <LogOut size={16} /> Đăng xuất
              </button>
            </>
          ) : (
            <Link
              to="/client/login"
              className="flex items-center gap-1 bg-yellow-400 text-black px-4 py-2 rounded-lg hover:bg-yellow-300 transition"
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
