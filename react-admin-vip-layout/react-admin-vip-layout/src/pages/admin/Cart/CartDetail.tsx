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

  if (loading) return <p>⏳ Đang tải...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (!cart) return <p>Không tìm thấy giỏ hàng!</p>;

  return (
    <div className="max-w-3xl mx-auto bg-slate-900 text-white p-6 rounded-lg shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">🧾 Giỏ hàng #{cart.id}</h1>
        <Link to="/carts" className="btn btn-secondary">
          ← Quay lại
        </Link>
      </div>

      <p className="mb-2"><b>Người dùng:</b> {cart.user?.username ?? "Ẩn danh"}</p>
      <p className="mb-6"><b>Tổng sản phẩm:</b> {cart.items?.length ?? 0}</p>

      <div className="flex justify-between mb-3">
        <h2 className="text-xl font-semibold">Danh sách sản phẩm</h2>
        <Link to={`/admin/carts/${id}/items/add`} className="btn btn-primary">
          ➕ Thêm sản phẩm
        </Link>
      </div>

      {cart.items?.length > 0 ? (
        <table className="w-full border border-slate-700 text-center">
          <thead className="bg-slate-800 text-slate-200">
            <tr>
              <th className="border p-2">ID</th>
              <th className="border p-2">Tên sản phẩm</th>
              <th className="border p-2">Giá</th>
              <th className="border p-2">Số lượng</th>
              <th className="border p-2">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {cart.items.map((it: any) => (
              <tr key={it.id} className="hover:bg-slate-700 transition">
                <td className="border p-2">{it.id}</td>
                <td className="border p-2">{it.product?.name}</td>
                <td className="border p-2 text-yellow-300">
                  {it.product?.price.toLocaleString()} ₫
                </td>
                <td className="border p-2">{it.quantity}</td>
                <td className="border p-2 space-x-2">
                  <Link
                    to={`/admin/cart-items/${it.id}/edit`}
                    className="btn btn-sm btn-secondary"
                  >
                    ✏️
                  </Link>
                  <button
                    onClick={() => removeItem(it.id)}
                    className="btn btn-sm btn-danger"
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>Giỏ hàng trống.</p>
      )}
    </div>
  );
}
