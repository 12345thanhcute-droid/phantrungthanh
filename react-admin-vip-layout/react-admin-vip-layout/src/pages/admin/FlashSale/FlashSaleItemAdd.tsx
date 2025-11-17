import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

export default function FlashSaleItemAdd() {
  const { id } = useParams(); // flashSaleId
  const nav = useNavigate();
  const [products, setProducts] = useState<any[]>([]);
  const [productId, setProductId] = useState<number | "">("");
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(1);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE_URL}/products`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((r) => r.json())
      .then(setProducts)
      .catch(() => setProducts([]));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const formData = new URLSearchParams();
      formData.append("productId", productId.toString());
      formData.append("discountPercent", discountPercent.toString());
      formData.append("quantity", quantity.toString());

      const res = await fetch(`${API_BASE_URL}/flash-sales/${id}/items`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formData.toString(),
      });

      if (!res.ok) throw new Error(await res.text());

      alert("✅ Thêm sản phẩm vào Flash Sale thành công!");
      nav(`/admin/flash-sales/${id}`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-slate-900 p-6 rounded-xl text-white">
      <h1 className="text-2xl font-bold mb-4 text-center">
        🛍️ Thêm sản phẩm vào Flash Sale
      </h1>
      {error && <p className="text-red-500 text-center mb-3">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block mb-1">Chọn sản phẩm</label>
          <select
            value={productId}
            onChange={(e) => setProductId(Number(e.target.value))}
            className="input w-full"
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
          <label className="block mb-1">Giảm giá (%)</label>
          <input
            type="number"
            className="input w-full"
            value={discountPercent}
            min={1}
            max={100}
            onChange={(e) => setDiscountPercent(Number(e.target.value))}
            required
          />
        </div>

        <div>
          <label className="block mb-1">Số lượng</label>
          <input
            type="number"
            className="input w-full"
            value={quantity}
            min={1}
            onChange={(e) => setQuantity(Number(e.target.value))}
            required
          />
        </div>

        <div className="flex justify-between gap-3 mt-6">
          <Link to={`/admin/flash-sales/${id}`} className="btn btn-secondary flex-1">
            ← Quay lại
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary flex-1"
          >
            {loading ? "⏳ Đang lưu..." : "💾 Thêm sản phẩm"}
          </button>
        </div>
      </form>
    </div>
  );
}
