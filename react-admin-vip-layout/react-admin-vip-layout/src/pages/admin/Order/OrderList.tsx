import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

const OrderList: React.FC = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/orders`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (!res.ok) throw new Error("Không thể tải danh sách đơn hàng!");
        const data = await res.json();
        setOrders(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <p className="text-gray-400">⏳ Đang tải...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="bg-slate-900 text-white p-6 rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold mb-4">📦 Danh sách đơn hàng</h1>

      <table className="w-full border border-slate-700 text-center rounded-lg overflow-hidden">
        <thead className="bg-slate-800 text-slate-200">
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Khách hàng</th>
            <th className="border p-2">Tổng tiền</th>
            <th className="border p-2">Trạng thái</th>
            <th className="border p-2">Ngày đặt</th>
            <th className="border p-2">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id} className="hover:bg-slate-800 transition">
              <td className="border p-2">{o.id}</td>
              <td className="border p-2">{o.user?.username}</td>
              <td className="border p-2 text-green-400">
                {(o.total ?? 0).toLocaleString("vi-VN")} ₫
              </td>
              <td className="border p-2">
                <span
                  className={`px-3 py-1 rounded-lg text-sm ${
                    o.status === "PENDING"
                      ? "bg-yellow-600"
                      : o.status === "DELIVERED"
                      ? "bg-green-600"
                      : o.status === "CANCELLED"
                      ? "bg-red-600"
                      : "bg-blue-600"
                  }`}
                >
                  {o.status}
                </span>
              </td>
              <td className="border p-2 text-gray-300">
                {new Date(o.createdAt).toLocaleString("vi-VN")}
              </td>
              <td className="border p-2">
                <Link
                  to={`/admin/orders/${o.id}`}
                  className="bg-indigo-600 hover:bg-indigo-700 px-3 py-1 rounded-md text-white"
                >
                  👁️ Xem
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrderList;
