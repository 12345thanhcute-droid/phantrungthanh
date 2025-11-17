import React from "react";
import { Facebook, Instagram, Twitter } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-8 mt-10">
      <div className="container mx-auto px-6 grid md:grid-cols-4 gap-10">

        {/* Logo + mô tả */}
        <div>
          <h2 className="text-2xl font-bold text-yellow-400">Tường Luxury</h2>
          <p className="mt-3 text-gray-400 text-sm">
            Shop quần áo cao cấp – Phong cách và chất lượng hàng đầu.
          </p>
        </div>

        {/* Về chúng tôi */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-300 mb-3">về chúng tôi</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition">Giới thiệu</a></li>
            <li><a href="#" className="hover:text-white transition">Liên hệ</a></li>
            <li><a href="#" className="hover:text-white transition">Tuyển dụng</a></li>
          </ul>
        </div>

        {/* Chính sách */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-300 mb-3">Chính sách</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition">Bảo hành</a></li>
            <li><a href="#" className="hover:text-white transition">Giao hàng</a></li>
            <li><a href="#" className="hover:text-white transition">Đổi trả</a></li>
          </ul>
        </div>

        {/* Mạng xã hội */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-300 mb-3">Theo dõi chúng tôi</h3>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition"><Facebook size={22} /></a>
            <a href="#" className="hover:text-white transition"><Instagram size={22} /></a>
            <a href="#" className="hover:text-white transition"><Twitter size={22} /></a>
          </div>
        </div>
      </div>

      {/* Line + Copyright */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Tường Luxury. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
