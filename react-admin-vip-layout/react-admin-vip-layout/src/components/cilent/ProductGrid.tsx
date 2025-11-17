import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../config/api";

interface Product {
  id: number;
  name: string;
  price: number;
  img?: string;
  image?: string;
  imageUrl?: string;
  description?: string;
  discountPrice?: number;
  isFlashSale?: boolean;
}

const ProductGrid: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/products`);
        setProducts(res.data);
      } catch {
        setError("Không thể tải danh sách sản phẩm.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const getImageUrl = (p: Product): string => {
    const path = p.img || p.image || p.imageUrl;
    if (!path) return "/no-image.png";
    return path.startsWith("http") ? path : `http://localhost:8080${path}`;
  };

  // ⚡ Mua ngay (chuyển sang checkout, không thêm vào giỏ)
  const handleBuyNow = (product: Product) => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("⚠️ Bạn cần đăng nhập để mua hàng!");
      navigate("/client/login");
      return;
    }

    navigate("/client/checkout", {
      state: {
        buyNow: true,
        product: {
          id: product.id,
          name: product.name,
          price: product.price,
          discountPrice: product.discountPrice,
          isFlashSale: product.isFlashSale,
          img: product.img,
        },
      },
    });
  };

  return (
    <section className="py-16 bg-gradient-to-br from-white to-indigo-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
          🔥 Sản phẩm nổi bật
        </h2>

        {loading && (
          <div className="flex justify-center items-center h-32 text-gray-500">
            Đang tải sản phẩm...
          </div>
        )}

        {!loading && error && (
          <div className="text-red-600 bg-red-50 border border-red-200 py-3 rounded-lg text-center">
            {error}
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <p className="text-center text-gray-500">
            Hiện chưa có sản phẩm nào.
          </p>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((p, idx) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl overflow-hidden border border-gray-100 hover:-translate-y-1 transition"
              >
                <Link to={`/client/product/${p.id}`}>
                  <div className="relative w-full h-56 bg-gray-50 flex items-center justify-center overflow-hidden">
                    <img
                      src={getImageUrl(p)}
                      alt={p.name}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </div>
                </Link>

                <div className="p-5 flex flex-col gap-3">
                  <Link
                    to={`/client/product/${p.id}`}
                    className="font-semibold text-gray-800 line-clamp-2 hover:text-indigo-600 transition"
                  >
                    {p.name}
                  </Link>

                  <p className="text-indigo-600 font-bold text-lg">
                    {(p.discountPrice ?? p.price).toLocaleString("vi-VN")} ₫
                  </p>

                  <div className="flex gap-2 mt-1">
                    <Link
                      to={`/client/product/${p.id}`}
                      className="flex-1 text-center border-2 border-indigo-500 text-indigo-600 py-2 rounded-lg font-medium hover:bg-indigo-50 transition"
                    >
                      Xem chi tiết
                    </Link>

                    <button
                      onClick={() => handleBuyNow(p)}
                      className="flex-1 text-center bg-gradient-to-r from-pink-500 to-indigo-500 text-white py-2 rounded-lg font-medium hover:opacity-90 transition"
                    >
                      ⚡ Mua ngay
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;
