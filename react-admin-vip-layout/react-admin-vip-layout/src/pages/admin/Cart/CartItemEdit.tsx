import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

export default function CartItemEdit() {
  const { id } = useParams(); // itemId
  const nav = useNavigate();
  const [item, setItem] = useState<any>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/cart-items/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (!res.ok) throw new Error("Không thể tải sản phẩm!");
        const data = await res.json();
        setItem(data);
        setQuantity(data.quantity);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchItem();
  }, [id]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const params = new URLSearchParams();
      params.append("quantity", quantity.toString());

      const res = await fetch(`${API_BASE_URL}/cart-items/${id}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: params.toString(),
      });

      if (!res.ok) throw new Error(await res.text());
      alert("✅ Cập nhật số lượng thành công!");
      nav(-1);
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (loading) return <p>⏳ Đang tải...</p>;
  if (error) return <p className="text-red-500 text-center">{error}</p>;

  return (
    <div className="max-w-md mx-auto mt-8 bg-gray-900 text-white p-8 rounded-3xl shadow-2xl">
      <h1 className="text-3xl font-extrabold mb-6 text-center text-pink-400">
        ✏️ Sửa sản phẩm trong giỏ
      </h1>

      <div className="mb-4">
        <p className="font-semibold">Sản phẩm:</p>
        <p className="text-gray-300">{item.product?.name}</p>
      </div>
      <div className="mb-4">
        <p className="font-semibold">Giá:</p>
        <p className="text-yellow-300 font-bold">
          {item.product?.price.toLocaleString()} ₫
        </p>
      </div>

      <form onSubmit={submit} className="space-y-6">
        <div>
          <label className="block mb-2 font-medium">Số lượng</label>
          <input
            type="number"
            className="input w-full bg-gray-800 text-white border border-gray-700 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            min={1}
          />
        </div>

        <div className="flex gap-4">
          <Link
            to={-1 as any}
            className="flex-1 text-center px-4 py-2 bg-gray-700 rounded-xl font-semibold hover:bg-gray-600 transition"
          >
            ← Quay lại
          </Link>
          <button
            type="submit"
            className="flex-1 text-center px-4 py-2 bg-gradient-to-r from-pink-500 to-indigo-500 rounded-xl font-bold hover:scale-105 transition transform text-black"
          >
            💾 Lưu
          </button>
        </div>
      </form>
    </div>
  );
}
