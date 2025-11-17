import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { API_BASE_URL } from "../../config/api";

/* 🧩 Layout Components */
import Header from "../../components/cilent/Header";
import Footer from "../../components/cilent/Footer";

interface Product {
  id: number;
  name: string;
  price: number;
  img?: string;
}

interface FlashSaleItem {
  id: number;
  discountPercent: number;
  quantity: number;
  product: Product;
}

interface FlashSale {
  id: number;
  name?: string;
  title?: string;
  description?: string;
  startTime?: string;
  endTime?: string;
}

const FlashSaleDetailClient: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [flashSale, setFlashSale] = useState<FlashSale | null>(null);
  const [items, setItems] = useState<FlashSaleItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        const saleRes = await axios.get(`${API_BASE_URL}/flash-sales/${id}`, {
          withCredentials: false,
          headers: { Authorization: undefined },
        });
        setFlashSale(saleRes.data);

        const itemRes = await axios.get(
          `${API_BASE_URL}/flash-sales/${id}/items`,
          {
            withCredentials: false,
            headers: { Authorization: undefined },
          }
        );
        setItems(itemRes.data);
      } catch {
        setError("Không thể tải chi tiết Flash Sale");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Đang tải dữ liệu...
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600">
        {error}
      </div>
    );

  if (!flashSale)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Không tìm thấy chương trình Flash Sale.
      </div>
    );

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-pink-50 via-white to-indigo-50">
      {/* 🧭 Header */}
      <Header />

      <main className="flex-grow mt-16">
        {/* 🎉 Banner Flash Sale */}
        <section className="relative py-16 text-center text-white bg-gradient-to-r from-indigo-600 via-purple-500 to-pink-500 shadow-lg">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="container mx-auto px-6"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 drop-shadow-md">
              ⚡ {flashSale.title || flashSale.name}
            </h1>
            {flashSale.description && (
              <p className="text-white/90 max-w-2xl mx-auto text-lg mb-3">
                {flashSale.description}
              </p>
            )}
            {flashSale.startTime && flashSale.endTime && (
              <p className="text-sm opacity-80">
                ⏰ {new Date(flashSale.startTime).toLocaleString()} →{" "}
                {new Date(flashSale.endTime).toLocaleString()}
              </p>
            )}
          </motion.div>
        </section>

        {/* 💥 Danh sách sản phẩm */}
        <section className="container mx-auto px-6 py-12">
          {items.length === 0 ? (
            <div className="text-center text-gray-500 bg-white p-8 rounded-2xl shadow-md">
              Không có sản phẩm nào trong Flash Sale này.
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {items.map((item, i) => {
                const p = item.product;
                const finalPrice =
                  p.price - (p.price * item.discountPercent) / 100;
                const imageUrl = p.img
                  ? `http://localhost:8080${p.img}`
                  : "/no-image.png";

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.4 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-3xl shadow-md hover:shadow-2xl border border-gray-100 overflow-hidden hover:-translate-y-2 transition-all duration-300 group"
                  >
                    {/* ✅ Link sang trang ProductDetail */}
                    <Link to={`/client/flash-sale/product/${p.id}`}>
                      <div className="relative w-full h-64 overflow-hidden">
                        <img
                          src={imageUrl}
                          alt={p.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <span className="absolute top-3 left-3 bg-gradient-to-r from-pink-500 to-indigo-500 text-white text-xs px-3 py-1 rounded-full shadow-md font-semibold">
                          -{item.discountPercent}%
                        </span>
                      </div>

                      <div className="p-6">
                        <h3 className="font-semibold text-gray-800 line-clamp-2 mb-2 group-hover:text-indigo-600 transition">
                          {p.name}
                        </h3>

                        <div className="flex items-center justify-between mb-3">
                          <span className="text-pink-600 font-bold text-lg">
                            {finalPrice.toLocaleString("vi-VN")} ₫
                          </span>
                          <span className="text-gray-400 line-through text-sm">
                            {p.price.toLocaleString("vi-VN")} ₫
                          </span>
                        </div>

                        <div className="text-sm text-gray-500 flex justify-between mb-3">
                          <span>Kho: {item.quantity}</span>
                          <span>ID: {p.id}</span>
                        </div>

                        <button className="w-full bg-gradient-to-r from-pink-500 to-indigo-500 text-white py-2.5 rounded-lg font-medium shadow-sm hover:opacity-90 transition">
                          Xem chi tiết
                        </button>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </section>
      </main>

      {/* 🦶 Footer */}
      <Footer />
    </div>
  );
};

export default FlashSaleDetailClient;
