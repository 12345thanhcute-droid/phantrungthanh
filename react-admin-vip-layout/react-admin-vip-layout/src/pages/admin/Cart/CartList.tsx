import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

export default function CartList() {
  const [carts, setCarts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCarts = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/carts`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Không thể tải danh sách giỏ hàng!");
      const data = await res.json();
      setCarts(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCarts();
  }, []);

  if (loading)
    return (
      <p className="text-center mt-8 text-pink-500">⏳ Đang tải...</p>
    );

  if (error)
    return (
      <p className="text-red-500 text-center mt-8">{error}</p>
    );

  return (
    <div className="max-w-4xl mx-auto mt-8 bg-pink-100 text-pink-800 p-7 rounded-3xl shadow-xl border border-pink-300">
      <h1 className="text-3xl font-extrabold mb-6 text-center text-pink-500">
        🛒 Danh sách Giỏ hàng
      </h1>

      <table className="w-full border border-pink-300 rounded-lg overflow-hidden text-center">
        <thead className="bg-pink-200 text-pink-700">
          <tr>
            <th className="border border-pink-300 p-3">ID</th>
            <th className="border border-pink-300 p-3">Người dùng</th>
            <th className="border border-pink-300 p-3">Số sản phẩm</th>
            <th className="border border-pink-300 p-3">Hành động</th>
          </tr>
        </thead>

        <tbody>
          {carts.map((cart) => (
            <tr
              key={cart.id}
              className="hover:bg-pink-200 transition duration-150 even:bg-pink-50"
            >
              <td className="border border-pink-300 p-3">{cart.id}</td>
              <td className="border border-pink-300 p-3">
                {cart.user?.username ?? "Ẩn danh"}
              </td>
              <td className="border border-pink-300 p-3">
                {cart.items?.length ?? 0}
              </td>
              <td className="border border-pink-300 p-3">
                <Link
                  to={`/admin/carts/${cart.id}`}
                  className="inline-block px-4 py-2 bg-gradient-to-r from-pink-500 to-yellow-400 text-black font-semibold rounded-xl hover:scale-105 transition shadow"
                >
                  👁️ Xem chi tiết
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
