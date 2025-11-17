import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import Header from "../../components/cilent/Header";
import Footer from "../../components/cilent/Footer";
import { API_BASE_URL } from "../../config/api";

interface Product {
  id: number;
  name: string;
  price: number;
  description?: string;
  image?: string;
  img?: string;
  imageUrl?: string;
}

interface Category {
  id: number;
  name: string;
  description?: string;
}

const CategoryProduct: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [category, setCategory] = useState<Category | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sortOption, setSortOption] = useState<string>("default");

  const getImageUrl = (p: Product): string => {
    const path = p.img || p.image || p.imageUrl;
    if (!path) return "/no-image.png";
    if (path.startsWith("http")) return path;
    return `http://localhost:8080${path}`;
  };

  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        setLoading(true);
        const cateRes = await axios.get(`${API_BASE_URL}/categories/${id}`);
        setCategory(cateRes.data);

        const res = await axios.get(`${API_BASE_URL}/products/by-category/${id}`);
        setProducts(res.data);
      } catch {
        setError("Không thể tải danh sách sản phẩm");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const sortedProducts = [...products].sort((a, b) => {
    switch (sortOption) {
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "name-asc":
        return a.name.localeCompare(b.name);
      case "name-desc":
        return b.name.localeCompare(a.name);
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-indigo-50 via-white to-pink-50">
      <Header />

      {/* Banner sang trọng */}
      <section className="relative py-24 text-center text-white bg-gradient-to-r from-indigo-600 via-purple-500 to-pink-500 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/symphony.png')] opacity-20"></div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 container mx-auto px-6"
        >
          <h1 className="text-5xl font-extrabold mb-4 drop-shadow-md">
            🛍️ {category?.name || "Danh mục sản phẩm"}
          </h1>
          {category?.description && (
            <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
              {category.description}
            </p>
          )}
        </motion.div>
      </section>

      <main className="container mx-auto px-6 py-16 flex-grow">
        {/* Thanh filter/sort */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
          <h2 className="text-2xl font-bold text-gray-800">
            {products.length} sản phẩm
          </h2>
          <div className="flex items-center gap-3">
            <label className="text-gray-600 text-sm font-medium">
              Sắp xếp:
            </label>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-gray-700 bg-white shadow-sm focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            >
              <option value="default">Mặc định</option>
              <option value="price-asc">Giá thấp → cao</option>
              <option value="price-desc">Giá cao → thấp</option>
              <option value="name-asc">Tên A → Z</option>
              <option value="name-desc">Tên Z → A</option>
            </select>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center text-gray-500 h-40 flex items-center justify-center">
            Đang tải sản phẩm...
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="text-center text-red-600 bg-red-50 border border-red-200 py-4 rounded-xl">
            {error}
          </div>
        )}

        {/* Empty */}
        {!loading && !error && sortedProducts.length === 0 && (
          <div className="text-center text-gray-500 bg-white rounded-2xl shadow-md py-10">
            Không có sản phẩm nào trong danh mục này.
          </div>
        )}

        {/* Grid sản phẩm */}
        {!loading && !error && sortedProducts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {sortedProducts.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl shadow-lg hover:shadow-2xl overflow-hidden hover:-translate-y-2 transition-all duration-300 group border border-gray-100"
              >
                <Link to={`/client/product/${p.id}`}>
                  <div className="relative w-full h-60 overflow-hidden">
                    <motion.img
                      src={getImageUrl(p)}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-gray-800 line-clamp-2 mb-2 group-hover:text-indigo-600 transition">
                      {p.name}
                    </h3>
                    <p className="text-pink-600 font-bold text-lg mb-3">
                      {p.price.toLocaleString("vi-VN")} ₫
                    </p>
                    <button className="w-full bg-gradient-to-r from-pink-500 to-indigo-500 text-white py-2.5 rounded-lg font-medium hover:opacity-90 transition">
                      Xem chi tiết
                    </button>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default CategoryProduct;
