import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "../../config/api";

interface Category {
  id: number;
  name: string;
  description?: string;
}

const CategorySection: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/categories`);
        setCategories(res.data);
      } catch (e) {
        setError("Không thể tải danh mục sản phẩm");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <section className="py-20 bg-gradient-to-b from-black via-neutral-900 to-black">
      <div className="container mx-auto px-6">

        {/* Title */}
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500 drop-shadow">
            👑 Tường Luxury — Danh Mục Thời Trang
          </h2>

          <span className="text-sm text-gray-300 hidden sm:block">
            Vuốt ngang để xem thêm →
          </span>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center items-center h-32 text-gray-400">
            Đang tải danh mục...
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="text-red-500 bg-red-50 border border-red-200 py-3 rounded-lg">
            {error}
          </div>
        )}

        {/* Empty */}
        {!loading && !error && categories.length === 0 && (
          <p className="text-gray-400">Chưa có danh mục nào.</p>
        )}

        {/* Category List */}
        {!loading && !error && categories.length > 0 && (
          <motion.div
            className="flex gap-6 overflow-x-auto pb-3 hide-scrollbar"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {categories.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06 }}
                viewport={{ once: true }}
              >
                <Link
                  to={`/client/category/${cat.id}`}
                  className="min-w-[170px] bg-neutral-900 border border-neutral-700 rounded-2xl px-6 py-5 
                  shadow-[0_0_15px_rgba(255,215,0,0.15)] hover:shadow-[0_0_25px_rgba(255,215,0,0.35)]
                  hover:-translate-y-2 transition-all flex flex-col items-center text-center"
                >
                  {/* Icon gold từ chữ cái */}
                  <div className="w-14 h-14 flex items-center justify-center rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 text-black text-2xl font-extrabold shadow-lg mb-3">
                    {cat.name.charAt(0).toUpperCase()}
                  </div>

                  {/* Category name */}
                  <h3 className="font-semibold text-yellow-300 text-lg mb-1 tracking-wide">
                    {cat.name}
                  </h3>

                  {/* Description */}
                  {cat.description && (
                    <p className="text-sm text-gray-400 line-clamp-2">
                      {cat.description}
                    </p>
                  )}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default CategorySection;
