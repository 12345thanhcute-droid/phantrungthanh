import React from "react";

const NavBar: React.FC = () => {
  const categories = [
    "Áo sơ mi",
    "Quần jeans",
    "Đầm",
    "Giày dép",
    "Phụ kiện",
    "Túi xách",
  ];

  return (
    <div className="bg-black/90 py-3 mt-16 shadow-md">
      <div className="container mx-auto flex justify-center flex-wrap gap-4 text-white font-semibold">
        {categories.map((cat) => (
          <button
            key={cat}
            className="relative px-4 py-2 rounded-lg transition-all overflow-hidden group"
          >
            <span className="relative z-10">{cat}</span>
            {/* Hiệu ứng hover gradient sang trọng */}
            <span className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-500 opacity-0 group-hover:opacity-20 rounded-lg transition-all"></span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default NavBar;
