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
        const res = await axios.get(`${API_BASE_URL}/categories`, {
          withCredentials: false,
          headers: { Authorization: undefined },
        });
        setCategories(res.data);
      } catch (e: any) {
        setError("Không thể tải danh mục sản phẩm");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <section className="py-16 bg-gradient-to-b from-indigo-50 via-white to-pink-50">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-extrabold text-gray-800">
            🛍️ Danh Mục Nổi Bật
          </h2>
          <span className="text-sm text-gray-500 hidden sm:block">
            Vuốt ngang để xem thêm →
          </span>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center items-center h-32 text-gray-500">
            Đang tải danh mục...
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="text-red-600 bg-red-50 border border-red-200 py-3 rounded-lg">
            {error}
          </div>
        )}

        {/* Empty */}
        {!loading && !error && categories.length === 0 && (
          <p className="text-gray-500">Chưa có danh mục nào.</p>
        )}

        {/* Category Slider */}
        {!loading && !error && categories.length > 0 && (
          <motion.div
            className="flex gap-4 overflow-x-auto pb-3 hide-scrollbar"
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
                transition={{ delay: idx * 0.05 }}
                viewport={{ once: true }}
              >
                <Link
                  to={`/client/category/${cat.id}`}
                  className="flex flex-col justify-center items-center bg-white border border-gray-200 rounded-xl px-6 py-4 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all min-w-[150px]"
                >
                  <div className="text-indigo-600 text-2xl font-bold mb-2">
                    {cat.name.charAt(0).toUpperCase()}
                  </div>
                  <h3 className="font-semibold text-gray-800 text-sm sm:text-base mb-1 text-center">
                    {cat.name}
                  </h3>
                  {cat.description && (
                    <p className="text-xs text-gray-500 text-center line-clamp-2">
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
