import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

export default function CartDetail() {
  const { id } = useParams();
  const [cart, setCart] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchCart = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/carts/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (!res.ok) throw new Error("Không thể tải chi tiết giỏ hàng!");
      const data = await res.json();
      setCart(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [id]);

  const removeItem = async (itemId: number) => {
    if (!confirm("Bạn có chắc muốn xóa sản phẩm này khỏi giỏ?")) return;
    await fetch(`${API_BASE_URL}/cart-items/${itemId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    fetchCart();
  };

  if (loading) return <p className="text-gray-400 text-center mt-6">⏳ Đang tải...</p>;
  if (error) return <p className="text-red-500 text-center mt-6">{error}</p>;
  if (!cart) return <p className="text-center mt-6">Không tìm thấy giỏ hàng!</p>;

  return (
    <div className="max-w-5xl mx-auto mt-8 bg-gray-900 text-white p-6 rounded-3xl shadow-2xl">
      <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
        <h1 className="text-3xl font-extrabold text-pink-400">🧾 Giỏ hàng #{cart.id}</h1>
        <Link
          to="/admin/carts"
          className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-xl font-bold text-black hover:scale-105 transition"
        >
          ← Quay lại
        </Link>
      </div>

      <p className="mb-2"><b>Người dùng:</b> {cart.user?.username ?? "Ẩn danh"}</p>
      <p className="mb-6"><b>Tổng sản phẩm:</b> {cart.items?.length ?? 0}</p>

      <div className="flex justify-between mb-3 flex-wrap gap-4">
        <h2 className="text-xl font-semibold text-indigo-300">Danh sách sản phẩm</h2>
        <Link
          to={`/admin/carts/${id}/items/add`}
          className="px-4 py-2 bg-gradient-to-r from-pink-500 to-yellow-400 rounded-xl font-bold text-black hover:scale-105 transition"
        >
          ➕ Thêm sản phẩm
        </Link>
      </div>

      {cart.items?.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse text-center">
            <thead className="bg-gray-800 text-gray-200">
              <tr>
                <th className="p-3 border border-gray-700">ID</th>
                <th className="p-3 border border-gray-700">Tên sản phẩm</th>
                <th className="p-3 border border-gray-700">Giá</th>
                <th className="p-3 border border-gray-700">Số lượng</th>
                <th className="p-3 border border-gray-700">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {cart.items.map((it: any) => (
                <tr key={it.id} className="hover:bg-gray-700 transition-colors rounded-lg">
                  <td className="p-3 border border-gray-700">{it.id}</td>
                  <td className="p-3 border border-gray-700">{it.product?.name}</td>
                  <td className="p-3 border border-gray-700 text-yellow-300">
                    {it.product?.price.toLocaleString()} ₫
                  </td>
                  <td className="p-3 border border-gray-700">{it.quantity}</td>
                  <td className="p-3 border border-gray-700 flex justify-center gap-2 flex-wrap">
                    <Link
                      to={`/admin/cart-items/${it.id}/edit`}
                      className="px-3 py-1 border border-indigo-400 text-indigo-400 rounded-lg font-medium hover:bg-indigo-400 hover:text-black transition"
                    >
                      ✏️
                    </Link>
                    <button
                      onClick={() => removeItem(it.id)}
                      className="px-3 py-1 bg-red-600 rounded-lg font-medium hover:bg-red-700 transition"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="mt-4 text-center text-gray-400">Giỏ hàng trống.</p>
      )}
    </div>
  );
}
