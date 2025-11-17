import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "../../components/cilent/Header";
import Footer from "../../components/cilent/Footer";
import { API_BASE_URL } from "../../config/api";

interface Product {
  id: number;
  name: string;
  price: number;
  img?: string;
}

interface Category {
  id: number;
  name: string;
}

interface ApiResponse {
  products: Product[];
  totalPages: number;
  currentPage: number;
  totalItems: number;
}

const ProductListClient: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [sortOption, setSortOption] = useState<string>("default");
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState<number>(0);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  // 🔹 Lấy danh mục
  useEffect(() => {
    axios.get(`${API_BASE_URL}/categories`).then((res) => setCategories(res.data));
  }, []);

  // 🔹 Gọi API filter sản phẩm
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params: any = {
        keyword: searchTerm || "",
        sort: sortOption,
        page,
        size: 12,
      };
      if (selectedCategory) params.categoryId = selectedCategory;

      const res = await axios.get<ApiResponse>(`${API_BASE_URL}/products/filter`, { params });
      setProducts(res.data.products);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, searchTerm, sortOption, page]);

  const getImageUrl = (p: Product): string =>
    p.img ? (p.img.startsWith("http") ? p.img : `http://localhost:8080${p.img}`) : "/no-image.png";

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-indigo-50 via-white to-pink-50">
      <Header />

      {/* Hero Banner */}
      <section className="py-16 text-center text-white bg-gradient-to-r from-indigo-600 via-purple-500 to-pink-500 shadow-lg">
        <h1 className="text-5xl font-extrabold mb-3">🛒 Danh sách sản phẩm</h1>
        <p className="text-white/80 max-w-2xl mx-auto">
          Khám phá sản phẩm chính hãng, giá tốt mỗi ngày.
        </p>
      </section>

      {/* Bộ lọc + sắp xếp */}
      <div className="container mx-auto px-6 py-10 flex flex-col lg:flex-row gap-8">
        {/* Sidebar danh mục */}
        <div className="lg:w-1/4 bg-white p-6 rounded-2xl shadow-md border">
          <h3 className="text-lg font-bold mb-4 text-gray-800">Danh mục</h3>
          <button
            onClick={() => setSelectedCategory(null)}
            className={`block w-full text-left px-3 py-2 rounded-lg mb-2 ${
              selectedCategory === null
                ? "bg-indigo-100 text-indigo-700 font-semibold"
                : "hover:bg-gray-50 text-gray-700"
            }`}
          >
            Tất cả sản phẩm
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCategory(c.id)}
              className={`block w-full text-left px-3 py-2 rounded-lg mb-2 ${
                selectedCategory === c.id
                  ? "bg-indigo-100 text-indigo-700 font-semibold"
                  : "hover:bg-gray-50 text-gray-700"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* Danh sách sản phẩm */}
        <div className="lg:w-3/4 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row justify-between gap-4">
            <input
              type="text"
              placeholder="🔍 Tìm kiếm sản phẩm..."
              className="w-full md:w-1/2 px-4 py-3 rounded-xl border focus:ring-2 focus:ring-indigo-400 outline-none shadow-sm"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setPage(0);
              }}
            />
            <select
              className="px-4 py-2 rounded-lg border focus:ring-2 focus:ring-indigo-400 outline-none shadow-sm"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="default">Mặc định</option>
              <option value="price-asc">Giá tăng dần</option>
              <option value="price-desc">Giá giảm dần</option>
              <option value="name-asc">Tên A → Z</option>
              <option value="name-desc">Tên Z → A</option>
              <option value="newest">Mới nhất</option>
            </select>
          </div>

          {/* Danh sách */}
          {loading ? (
            <div className="text-center py-10 text-gray-600">Đang tải sản phẩm...</div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {products.map((p) => (
                <Link key={p.id} to={`/client/product/${p.id}`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-white rounded-2xl shadow-md border hover:shadow-lg overflow-hidden transition-all"
                  >
                    <img
                      src={getImageUrl(p)}
                      alt={p.name}
                      className="h-64 w-full object-cover"
                    />
                    <div className="p-5">
                      <h3 className="font-semibold text-gray-800 line-clamp-2 mb-2">
                        {p.name}
                      </h3>
                      <p className="text-pink-600 font-bold text-lg">
                        {p.price.toLocaleString("vi-VN")} ₫
                      </p>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </motion.div>
          )}

          {/* Phân trang */}
          <div className="flex justify-center items-center mt-8 gap-3">
            <button
              disabled={page <= 0}
              onClick={() => setPage((p) => Math.max(p - 1, 0))}
              className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-indigo-100 text-gray-700 disabled:opacity-40"
            >
              ← Trước
            </button>
            <span className="font-medium">
              Trang {page + 1}/{totalPages}
            </span>
            <button
              disabled={page + 1 >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-indigo-100 text-gray-700 disabled:opacity-40"
            >
              Sau →
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductListClient;
