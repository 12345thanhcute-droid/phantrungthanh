import React from "react";

const NavBar: React.FC = () => {
  const categories = [
    "Điện thoại",
    "Laptop",
    "Phụ kiện",
    "Thời trang",
    "Mỹ phẩm",
    "Đồ gia dụng",
  ];

  return (
    <div className="bg-gradient-to-r from-indigo-500 to-pink-500 py-3 mt-16">
      <div className="container mx-auto flex justify-center flex-wrap gap-4 text-white font-medium">
        {categories.map((cat) => (
          <button
            key={cat}
            className="hover:scale-105 hover:bg-white/20 px-4 py-2 rounded-lg transition"
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
};

export default NavBar;
