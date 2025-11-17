import React from "react";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-pink-50/60 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between text-pink-700">
        
        {/* Tên shop */}
        <p className="flex items-center gap-1 font-medium text-sm md:text-base">
          © 2025 
          <span className="font-semibold text-pink-600">Tường Luxury</span> 
          — Shop Thời Trang Cao Cấp
        </p>

        {/* Phiên bản + Icon */}
        <div className="flex items-center gap-2 text-pink-500 text-sm mt-2 md:mt-0">
          <Heart size={16} className="fill-pink-500 text-pink-500" />
          <span>Phiên bản v1.0 – Pink Elegant</span>
        </div>
      </div>
    </footer>
  );
}
