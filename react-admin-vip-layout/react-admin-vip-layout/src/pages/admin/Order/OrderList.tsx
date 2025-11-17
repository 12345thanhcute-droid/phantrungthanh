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

  if (loading)
    return <p className="text-center mt-4 text-pink-500">⏳ Đang tải...</p>;

  if (error)
    return <p className="text-red-500 text-center mt-4">{error}</p>;

  return (
    <div className="bg-pink-100 text-pink-800 p-8 rounded-3xl shadow-xl border border-pink-300 mt-6">
      <h1 className="text-4xl font-extrabold text-pink-600 mb-6 text-center">
        📦 Danh sách đơn hàng
      </h1>

      <div className="overflow-x-auto rounded-xl border border-pink-300 shadow-lg">
        <table className="w-full text-center">
          <thead className="bg-pink-200 text-pink-700 font-semibold">
            <tr>
              <th className="p-3 border-b border-pink-300">ID</th>
              <th className="p-3 border-b border-pink-300">Khách hàng</th>
              <th className="p-3 border-b border-pink-300">Tổng tiền</th>
              <th className="p-3 border-b border-pink-300">Trạng thái</th>
              <th className="p-3 border-b border-pink-300">Ngày đặt</th>
              <th className="p-3 border-b border-pink-300">Hành động</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((o) => (
              <tr
                key={o.id}
                className="transition hover:bg-pink-200 even:bg-pink-50"
              >
                <td className="p-3 border-b border-pink-300">{o.id}</td>

                <td className="p-3 border-b border-pink-300">
                  {o.user?.username ?? "—"}
                </td>

                <td className="p-3 border-b border-pink-300 text-pink-700 font-semibold">
                  {(o.total ?? 0).toLocaleString("vi-VN")} ₫
                </td>

                <td className="p-3 border-b border-pink-300">
                  <span
                    className={`px-3 py-1 rounded-xl text-sm font-semibold shadow ${
                      o.status === "PENDING"
                        ? "bg-yellow-300 text-yellow-800"
                        : o.status === "DELIVERED"
                        ? "bg-green-300 text-green-800"
                        : o.status === "CANCELLED"
                        ? "bg-red-300 text-red-800"
                        : "bg-blue-300 text-blue-800"
                    }`}
                  >
                    {o.status}
                  </span>
                </td>

                <td className="p-3 border-b border-pink-300">
                  {new Date(o.createdAt).toLocaleString("vi-VN")}
                </td>

                <td className="p-3 border-b border-pink-300">
                  <Link
                    to={`/admin/orders/${o.id}`}
                    className="px-4 py-2 bg-gradient-to-r from-pink-500 to-yellow-400 text-black font-semibold rounded-xl shadow hover:scale-105 transition"
                  >
                    👁️ Xem
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default OrderList;
