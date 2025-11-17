import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

export default function CartItemEdit() {
  const { id } = useParams(); // itemId
  const nav = useNavigate();
  const [item, setItem] = useState<any>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${API_BASE_URL}/cart-items/${id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((r) => r.json())
      .then((data) => {
        setItem(data);
        setQuantity(data.quantity);
      })
      .catch((e) => setError(e.message));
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

  if (!item) return <p>⏳ Đang tải...</p>;

  return (
    <div className="max-w-md mx-auto bg-slate-900 text-white p-6 rounded-lg">
      <h1 className="text-2xl font-bold mb-4 text-center">✏️ Sửa sản phẩm</h1>
      {error && <p className="text-red-500 mb-3">{error}</p>}

      <p className="mb-3">
        <b>Sản phẩm:</b> {item.product?.name}
      </p>
      <p className="mb-3 text-yellow-300">
        <b>Giá:</b> {item.product?.price.toLocaleString()} ₫
      </p>

      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="block mb-1">Số lượng</label>
          <input
            type="number"
            className="input w-full"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            min={1}
          />
        </div>
        <div className="flex justify-between gap-3">
          <Link to={-1 as any} className="btn btn-secondary flex-1">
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
