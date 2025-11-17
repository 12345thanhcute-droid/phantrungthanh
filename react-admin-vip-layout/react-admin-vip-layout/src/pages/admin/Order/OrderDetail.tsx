import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

const OrderDetail: React.FC = () => {
  const { id } = useParams();
  const [order, setOrder] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/orders/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (!res.ok) throw new Error("Không thể tải chi tiết đơn hàng!");
        const data = await res.json();
        setOrder(data);
      } catch (err: any) {
        setError(err.message);
      }
    };
    fetchOrder();
  }, [id]);

  if (error) return <p className="text-red-500 text-center mt-4">{error}</p>;
  if (!order) return <p className="text-gray-400 text-center mt-4">⏳ Đang tải...</p>;

  const addr = order.shippingAddress || {};
  const payment = order.payment || {};

  return (
    <div className="max-w-5xl mx-auto bg-gradient-to-br from-gray-900 via-gray-800 to-gray-950 p-8 rounded-2xl shadow-2xl text-white">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-extrabold text-pink-400">Đơn hàng #{order.id}</h1>
        <Link
          to="/admin/orders"
          className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-lg transition"
        >
          ← Quay lại
        </Link>
      </div>

      {/* Thông tin chung */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        <div>
          <p><b>👤 Khách hàng:</b> {order.user?.username}</p>
          <p><b>💰 Tổng tiền:</b> {(order.total ?? 0).toLocaleString("vi-VN")} ₫</p>
        </div>
        <div>
          <p><b>💳 Phương thức:</b> {payment.paymentMethod || "Không rõ"}</p>
          <p><b>📅 Trạng thái:</b> {order.status}</p>
        </div>
      </div>

      <hr className="border-gray-700 mb-6" />

      {/* Địa chỉ giao hàng */}
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-pink-300 mb-2">🏠 Địa chỉ giao hàng</h2>
        <p><b>Người nhận:</b> {addr.fullName || "Không rõ"}</p>
        <p><b>SĐT:</b> {addr.phone || "Không có"}</p>
        <p>
          <b>Địa chỉ:</b> {`${addr.street || ""}, ${addr.ward || ""}, ${addr.district || ""}, ${addr.city || ""}`}
        </p>
        {addr.note && <p><b>Ghi chú:</b> {addr.note}</p>}
      </div>

      <hr className="border-gray-700 mb-6" />

      {/* Sản phẩm */}
      <div>
        <h2 className="text-2xl font-semibold text-pink-300 mb-3">🛍️ Sản phẩm</h2>
        <div className="overflow-x-auto rounded-lg border border-gray-700">
          <table className="w-full text-center text-white">
            <thead className="bg-gray-800">
              <tr>
                <th className="p-3 border-b border-gray-700">Tên sản phẩm</th>
                <th className="p-3 border-b border-gray-700">Số lượng</th>
                <th className="p-3 border-b border-gray-700">Đơn giá</th>
                <th className="p-3 border-b border-gray-700">Tạm tính</th>
              </tr>
            </thead>
            <tbody>
              {order.items?.map((item: any) => (
                <tr key={item.id} className="hover:bg-gray-700 transition">
                  <td className="p-3 border-b border-gray-700">{item.product?.name}</td>
                  <td className="p-3 border-b border-gray-700">{item.quantity}</td>
                  <td className="p-3 border-b border-gray-700">{(item.product?.price ?? 0).toLocaleString("vi-VN")} ₫</td>
                  <td className="p-3 border-b border-gray-700 text-green-400">
                    {(item.subtotal ?? item.quantity * (item.product?.price ?? 0)).toLocaleString("vi-VN")} ₫
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Button cập nhật trạng thái */}
      <div className="mt-6 flex justify-end">
        <Link
          to={`/admin/orders/${order.id}/edit`}
          className="bg-pink-500 hover:bg-pink-600 px-6 py-3 rounded-xl font-bold shadow-lg transition-transform hover:scale-105"
        >
          ✏️ Cập nhật trạng thái
        </Link>
      </div>
    </div>
  );
};

export default OrderDetail;
