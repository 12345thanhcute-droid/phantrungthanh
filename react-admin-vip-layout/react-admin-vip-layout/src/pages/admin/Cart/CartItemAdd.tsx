import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

export default function CartItemAdd() {
  const { id } = useParams(); // cartId
  const nav = useNavigate();
  const [products, setProducts] = useState<any[]>([]);
  const [productId, setProductId] = useState<number | "">("");
  const [quantity, setQuantity] = useState<number>(1);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${API_BASE_URL}/products`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((r) => r.json())
      .then(setProducts)
      .catch(() => setProducts([]));
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      const params = new URLSearchParams();
      params.append("cartId", id!);
      params.append("productId", productId.toString());
      params.append("quantity", quantity.toString());

      const res = await fetch(`${API_BASE_URL}/cart-items`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: params.toString(),
      });

      if (!res.ok) throw new Error(await res.text());
      alert("✅ Thêm sản phẩm thành công!");
      nav(`/admin/carts/${id}`);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-8 bg-gray-900 text-white p-8 rounded-3xl shadow-2xl">
      <h1 className="text-3xl font-extrabold mb-6 text-center text-pink-400">
        ➕ Thêm sản phẩm vào giỏ
      </h1>
      {error && <p className="text-red-500 mb-4 text-center">{error}</p>}

      <form onSubmit={submit} className="space-y-6">
        <div>
          <label className="block mb-2 font-medium">Sản phẩm</label>
          <select
            className="input w-full bg-gray-800 text-white border border-gray-700 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={productId}
            onChange={(e) => setProductId(Number(e.target.value))}
            required
          >
            <option value="">-- Chọn sản phẩm --</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} - {p.price.toLocaleString()} ₫
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-2 font-medium">Số lượng</label>
          <input
            type="number"
            className="input w-full bg-gray-800 text-white border border-gray-700 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            min={1}
            required
          />
        </div>

        <div className="flex justify-between gap-4">
          <Link
            to={`/admin/carts/${id}`}
            className="flex-1 px-4 py-2 bg-gray-700 rounded-xl font-semibold text-white text-center hover:bg-gray-600 transition"
          >
            ← Quay lại
          </Link>
          <button
            type="submit"
            className="flex-1 px-4 py-2 bg-gradient-to-r from-pink-500 to-indigo-500 rounded-xl font-bold hover:scale-105 transition transform text-black"
          >
            💾 Lưu
          </button>
        </div>
      </form>
    </div>
  );
}
