import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "../../components/cilent/Header";
import Footer from "../../components/cilent/Footer";
import { API_BASE_URL } from "../../config/api";
import { Package, Clock, CheckCircle, XCircle } from "lucide-react";

interface Order {
  id: number;
  createdAt?: string;
  total?: number;
  status?: string;
}

const OrderPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    if (!token || !userId) {
      setError("Vui lòng đăng nhập để xem đơn hàng của bạn.");
      setLoading(false);
      return;
    }

    (async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/orders/user/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setOrders(res.data || []);
      } catch {
        setError("Không thể tải danh sách đơn hàng.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-indigo-50 via-white to-pink-50">
      <Header />
      <main className="container mx-auto px-6 pt-28 pb-16 flex-grow">
        <motion.h1
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-4xl font-extrabold text-gray-800 mb-8 tracking-tight text-center"
        >
          📦 Đơn hàng của bạn
        </motion.h1>

        {loading && (
          <div className="text-center text-gray-500">⏳ Đang tải đơn hàng...</div>
        )}
        {error && <p className="text-center text-red-500">{error}</p>}

        {!loading && !error && orders.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center bg-white/80 backdrop-blur-md rounded-2xl p-10 shadow-lg text-gray-500"
          >
            Bạn chưa có đơn hàng nào. Hãy mua sắm ngay nhé! 💖
          </motion.div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {orders.map((order) => {
            const date = order.createdAt
              ? new Date(order.createdAt).toLocaleString("vi-VN")
              : "Không rõ ngày";
            const icon =
              order.status === "PENDING" ? (
                <Clock className="text-yellow-500 w-5 h-5 inline-block mr-1" />
              ) : order.status === "DELIVERED" ? (
                <CheckCircle className="text-green-500 w-5 h-5 inline-block mr-1" />
              ) : order.status === "CANCELLED" ? (
                <XCircle className="text-red-500 w-5 h-5 inline-block mr-1" />
              ) : (
                <Package className="text-blue-500 w-5 h-5 inline-block mr-1" />
              );

            return (
              <motion.div
                key={order.id}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
                className="bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-white/30 shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-gray-500 text-sm">
                    Mã đơn: <b>#{order.id}</b>
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      order.status === "PENDING"
                        ? "bg-yellow-100 text-yellow-700"
                        : order.status === "DELIVERED"
                        ? "bg-green-100 text-green-700"
                        : order.status === "CANCELLED"
                        ? "bg-red-100 text-red-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {icon} {order.status}
                  </span>
                </div>

                <div className="text-gray-700 mb-2">📅 {date}</div>
                <div className="text-lg font-bold text-indigo-600 mb-4 drop-shadow">
                  {(order.total ?? 0).toLocaleString("vi-VN")} ₫
                </div>

                <Link
                  to={`/client/orders/${order.id}`}
                  className="inline-block w-full text-center bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-semibold py-2 px-4 rounded-xl shadow hover:opacity-90 transition"
                >
                  Xem chi tiết →
                </Link>
              </motion.div>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default OrderPage;
