import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

export default function ProductEdit() {
  const { id } = useParams();
  const nav = useNavigate();

  const [p, setP] = useState<any>(null);
  const [categories, setCategories] = useState<any[]>([]);
  const [image, setImage] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Lấy danh mục + sản phẩm
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");

        const [cateRes, productRes] = await Promise.all([
          fetch(`${API_BASE_URL}/categories`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch(`${API_BASE_URL}/products/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        if (!cateRes.ok || !productRes.ok)
          throw new Error("Không thể tải dữ liệu!");

        const [cateData, productData] = await Promise.all([
          cateRes.json(),
          productRes.json(),
        ]);

        setCategories(cateData);
        setP(productData);
      } catch (err: any) {
        setError(err.message);
      }
    };

    fetchData();
  }, [id]);

  // Cập nhật sản phẩm
  const update = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("name", p.name);
    formData.append("description", p.description);
    formData.append("price", p.price.toString());
    formData.append("quantity", p.quantity.toString());
    formData.append("categoryId", p.category.id);
    if (image) formData.append("image", image);

    try {
      const res = await fetch(`${API_BASE_URL}/products/${id}`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        body: formData,
      });
      if (!res.ok) throw new Error("Không thể cập nhật sản phẩm!");
      alert("✅ Cập nhật thành công!");
      nav("/admin/products");
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (!p) return <p>⏳ Đang tải dữ liệu sản phẩm...</p>;

  return (
    <div className="max-w-2xl mx-auto bg-slate-900 p-6 rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold mb-4 text-center text-white">
        ✏️ Chỉnh sửa sản phẩm
      </h1>
      {error && <p className="text-red-500 text-center mb-3">{error}</p>}

      <form onSubmit={update} className="space-y-4 text-white">
        {/* Tên sản phẩm */}
        <div>
          <label className="block mb-1">Tên sản phẩm</label>
          <input
            className="input w-full"
            value={p.name}
            onChange={(e) => setP({ ...p, name: e.target.value })}
            required
          />
        </div>

        {/* Mô tả */}
        <div>
          <label className="block mb-1">Mô tả</label>
          <textarea
            className="input w-full h-24"
            value={p.description || ""}
            onChange={(e) => setP({ ...p, description: e.target.value })}
          />
        </div>

        {/* Giá */}
        <div>
          <label className="block mb-1">Giá (₫)</label>
          <input
            type="number"
            className="input w-full"
            value={p.price}
            onChange={(e) => setP({ ...p, price: Number(e.target.value) })}
          />
        </div>

        {/* Số lượng */}
        <div>
          <label className="block mb-1">Số lượng</label>
          <input
            type="number"
            className="input w-full"
            value={p.quantity}
            onChange={(e) => setP({ ...p, quantity: Number(e.target.value) })}
          />
        </div>

        {/* Danh mục */}
        <div>
          <label className="block mb-1">Danh mục</label>
          <select
            className="input w-full"
            value={p.category?.id ?? ""}
            onChange={(e) =>
              setP({ ...p, category: { id: Number(e.target.value) } })
            }
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {/* Ảnh sản phẩm */}
        <div>
          <label className="block mb-2">Ảnh sản phẩm</label>
          <div className="flex items-center gap-4">
            <div className="w-28 h-28 border border-slate-700 rounded-md overflow-hidden">
              <img
                src={
                  image
                    ? URL.createObjectURL(image)
                    : p.img
                    ? `http://localhost:8080${p.img}`
                    : "/no-image.png"
                }
                alt="Preview"
                className="object-cover w-full h-full"
              />
            </div>
            <input
              type="file"
              onChange={(e) => setImage(e.target.files?.[0] || null)}
              className="input flex-1"
            />
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-primary w-full hover:scale-105 transition-transform duration-150"
        >
          💾 Lưu thay đổi
        </button>
      </form>
    </div>
  );
}
