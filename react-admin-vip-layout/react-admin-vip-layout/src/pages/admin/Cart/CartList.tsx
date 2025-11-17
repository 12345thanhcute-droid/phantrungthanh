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

  if (loading) return <p>⏳ Đang tải...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">🛒 Danh sách giỏ hàng</h1>

      <table className="w-full border border-slate-700 text-center">
        <thead className="bg-slate-800 text-slate-200">
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Người dùng</th>
            <th className="border p-2">Số sản phẩm</th>
            <th className="border p-2">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {carts.map((cart) => (
            <tr key={cart.id} className="hover:bg-slate-700 transition">
              <td className="border p-2">{cart.id}</td>
              <td className="border p-2">{cart.user?.username ?? "Ẩn danh"}</td>
              <td className="border p-2">{cart.items?.length ?? 0}</td>
              <td className="border p-2">
                <Link
                  to={`/admin/carts/${cart.id}`}
                  className="btn btn-sm btn-primary"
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
}
