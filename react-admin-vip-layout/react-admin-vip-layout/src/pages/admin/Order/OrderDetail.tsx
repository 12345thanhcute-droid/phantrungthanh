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

  if (error) return <p className="text-red-500">{error}</p>;
  if (!order) return <p className="text-gray-400">⏳ Đang tải...</p>;

  const addr = order.shippingAddress || {};
  const payment = order.payment || {};

  return (
    <div className="max-w-4xl mx-auto bg-slate-900 text-white p-8 rounded-lg shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">Đơn hàng #{order.id}</h1>
        <Link
          to="/admin/orders"
          className="bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded-md"
        >
          ← Quay lại
        </Link>
      </div>

      <p><b>👤 Khách hàng:</b> {order.user?.username}</p>
      <p><b>💰 Tổng tiền:</b> {(order.total ?? 0).toLocaleString("vi-VN")} ₫</p>
      <p><b>💳 Phương thức:</b> {payment.paymentMethod || "Không rõ"}</p>
      <p><b>📅 Trạng thái:</b> {order.status}</p>

      <hr className="my-4 border-slate-700" />

      <h2 className="text-xl font-semibold mb-2">🏠 Địa chỉ giao hàng</h2>
      <p><b>Người nhận:</b> {addr.fullName || "Không rõ"}</p>
      <p><b>SĐT:</b> {addr.phone || "Không có"}</p>
      <p>
        <b>Địa chỉ:</b> {`${addr.addressLine || ""}, ${addr.ward || ""}, ${addr.district || ""}, ${addr.city || ""}`}
      </p>
      {addr.note && <p><b>Ghi chú:</b> {addr.note}</p>}

      <hr className="my-4 border-slate-700" />

      <h2 className="text-xl font-semibold mb-2">🛍️ Sản phẩm</h2>
      <table className="w-full border border-slate-700 text-center rounded-lg overflow-hidden">
        <thead className="bg-slate-800 text-slate-200">
          <tr>
            <th className="border p-2">Tên sản phẩm</th>
            <th className="border p-2">Số lượng</th>
            <th className="border p-2">Đơn giá</th>
            <th className="border p-2">Tạm tính</th>
          </tr>
        </thead>
        <tbody>
          {order.items?.map((item: any) => (
            <tr key={item.id} className="hover:bg-slate-800 transition">
              <td className="border p-2">{item.product?.name}</td>
              <td className="border p-2">{item.quantity}</td>
              <td className="border p-2">
                {(item.product?.price ?? 0).toLocaleString("vi-VN")} ₫
              </td>
              <td className="border p-2 text-green-400">
                {(item.subtotal ?? item.quantity * (item.product?.price ?? 0)).toLocaleString("vi-VN")} ₫
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-6 flex justify-end">
        <Link
          to={`/admin/orders/${order.id}/edit`}
          className="bg-indigo-600 hover:bg-indigo-700 px-5 py-2 rounded-md text-white"
        >
          ✏️ Cập nhật trạng thái
        </Link>
      </div>
    </div>
  );
};

export default OrderDetail;
