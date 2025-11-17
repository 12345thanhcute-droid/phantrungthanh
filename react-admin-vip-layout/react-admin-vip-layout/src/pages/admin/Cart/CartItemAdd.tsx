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
    <div className="max-w-lg mx-auto bg-slate-900 text-white p-6 rounded-lg">
      <h1 className="text-2xl font-bold mb-4 text-center">
        ➕ Thêm sản phẩm vào giỏ
      </h1>
      {error && <p className="text-red-500 mb-3">{error}</p>}

      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="block mb-1">Sản phẩm</label>
          <select
            className="input w-full"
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
          <label className="block mb-1">Số lượng</label>
          <input
            type="number"
            className="input w-full"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            min={1}
            required
          />
        </div>
        <div className="flex justify-between gap-3">
          <Link to={`/admin/carts/${id}`} className="btn btn-secondary flex-1">
            ← Quay lại
          </Link>
          <button type="submit" className="btn btn-primary flex-1">
            💾 Lưu
          </button>
        </div>
      </form>
    </div>
  );
}
