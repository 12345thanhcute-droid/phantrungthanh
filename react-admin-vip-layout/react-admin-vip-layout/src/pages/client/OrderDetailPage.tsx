import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useParams, Link } from "react-router-dom";
import Header from "../../components/cilent/Header";
import Footer from "../../components/cilent/Footer";
import { API_BASE_URL } from "../../config/api";
import { CreditCard, MapPin, Package } from "lucide-react";

interface Product {
  id: number;
  name: string;
  price?: number;
  img?: string;
}
interface OrderItem {
  id: number;
  quantity?: number;
  subtotal?: number;
  product?: Product;
}
interface Payment {
  paymentMethod?: string;
  status?: string;
  amount?: number;
}
interface ShippingAddress {
  fullName?: string;
  phone?: string;
  addressLine?: string;
  city?: string;
  district?: string;
  ward?: string;
}
interface Order {
  id: number;
  createdAt?: string;
  total?: number;
  status?: string;
  items?: OrderItem[];
  payment?: Payment;
  shippingAddress?: ShippingAddress;
}

const OrderDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const token = localStorage.getItem("token");

  const getImageUrl = (p?: Product) => {
    if (!p?.img) return "/no-image.png";
    if (p.img.startsWith("http")) return p.img;
    return `http://localhost:8080${p.img}`;
  };

  useEffect(() => {
    if (!id || !token) {
      setError("Không thể xem chi tiết đơn hàng.");
      setLoading(false);
      return;
    }
    (async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/orders/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = res.data;
        data.items = (data.items || []).map((i: any) => ({
          ...i,
          subtotal: i.subtotal ?? i.quantity * (i.product?.price ?? 0),
        }));
        setOrder(data);
      } catch {
        setError("Không thể tải chi tiết đơn hàng.");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500 text-lg">
        Đang tải chi tiết đơn hàng...
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500 text-lg">
        {error}
      </div>
    );

  if (!order)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Không tìm thấy đơn hàng.
      </div>
    );

  const addr = order.shippingAddress || {};
  const pay = order.payment || {};

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-indigo-50 via-white to-pink-50">
      <Header />
      <main className="container mx-auto px-6 pt-28 pb-16 flex-grow">
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/30"
        >
          <h1 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <Package className="text-indigo-600" /> Đơn hàng #{order.id}
          </h1>

          <div className="grid md:grid-cols-2 gap-8">
            {/* 🔹 Thanh toán */}
            <div className="bg-gradient-to-r from-indigo-200 via-indigo-100 to-white rounded-xl p-5 shadow-md hover:scale-105 transition-transform">
              <div className="flex items-center gap-2 mb-2">
                <CreditCard className="text-indigo-600" />
                <h2 className="font-semibold text-gray-800">
                  Phương thức thanh toán
                </h2>
              </div>
              <p className="text-gray-700">{pay.paymentMethod || "Không rõ phương thức"}</p>
              <span
                className={`inline-block mt-2 px-3 py-1 rounded-full text-sm font-semibold ${
                  pay.status === "SUCCESS"
                    ? "bg-green-200 text-green-800"
                    : pay.status === "PENDING"
                    ? "bg-yellow-200 text-yellow-800"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                {pay.status || "Chưa cập nhật"}
              </span>
            </div>

            {/* 🔹 Địa chỉ */}
            <div className="bg-gradient-to-r from-pink-100 via-pink-50 to-white rounded-xl p-5 shadow-md hover:scale-105 transition-transform">
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="text-pink-500" />
                <h2 className="font-semibold text-pink-600 text-lg tracking-wide">
                  Địa chỉ giao hàng
                </h2>
              </div>

              {addr.fullName ? (
                <>
                  <p className="text-gray-700">
                    <b className="text-pink-600">Người nhận:</b> {addr.fullName}
                  </p>
                  <p className="text-gray-700">
                    <b className="text-pink-600">SĐT:</b> {addr.phone}
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    <b className="text-pink-600">Địa chỉ:</b>{" "}
                    {addr.addressLine || addr.city || addr.district
                      ? `${addr.addressLine ?? ""}${
                          addr.ward ? ", " + addr.ward : ""
                        }${addr.district ? ", " + addr.district : ""}${
                          addr.city ? ", " + addr.city : ""
                        }`
                      : "Không có thông tin"}
                  </p>
                </>
              ) : (
                <p className="text-gray-500 italic">Không có thông tin giao hàng.</p>
              )}
            </div>
          </div>

          {/* 🛍️ Sản phẩm */}
          <h2 className="text-xl font-semibold text-gray-800 mt-10 mb-4">
            🛍️ Sản phẩm trong đơn hàng
          </h2>
          <div className="divide-y divide-slate-200">
            {order.items?.map((i) => (
              <div
                key={i.id}
                className="flex items-center justify-between py-4 rounded-lg px-2 hover:bg-white/50 transition-all duration-200 shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={getImageUrl(i.product)}
                    alt={i.product?.name}
                    className="w-16 h-16 rounded-lg object-cover border"
                  />
                  <div>
                    <p className="font-semibold text-gray-800">{i.product?.name}</p>
                    <p className="text-gray-500 text-sm">
                      {i.quantity} × {(i.product?.price ?? 0).toLocaleString("vi-VN")} ₫
                    </p>
                  </div>
                </div>
                <p className="font-bold text-indigo-600">{(i.subtotal ?? 0).toLocaleString("vi-VN")} ₫</p>
              </div>
            ))}
          </div>

          {/* Tổng cộng */}
          <div className="flex justify-end mt-8">
            <div className="text-right">
              <p className="text-gray-500">Tổng cộng</p>
              <p className="text-3xl font-extrabold text-indigo-600 drop-shadow-lg">
                {(order.total ?? 0).toLocaleString("vi-VN")} ₫
              </p>
            </div>
          </div>

          <div className="mt-8 text-right">
            <Link
              to="/client/orders"
              className="text-indigo-600 hover:text-pink-500 font-medium transition-colors"
            >
              ← Quay lại danh sách đơn hàng
            </Link>
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
};

export default OrderDetailPage;
