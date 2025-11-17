import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

export default function ProductAdd() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [categoryId, setCategoryId] = useState<number | "">("");
  const [categories, setCategories] = useState<any[]>([]);
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  // 🔹 Load danh mục
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/categories`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (!res.ok) throw new Error("Không thể tải danh mục!");
        const data = await res.json();
        setCategories(data);
      } catch (err) {
        console.error(err);
        setCategories([]);
      }
    };
    fetchCategories();
  }, []);

  // 🔹 Xử lý chọn ảnh (có preview)
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  // 🔹 Submit form
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("price", price.toString());
    formData.append("quantity", quantity.toString());
    if (categoryId) formData.append("categoryId", categoryId.toString());
    if (image) formData.append("image", image);

    try {
      const res = await fetch(`${API_BASE_URL}/products`, {
        method: "POST",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        body: formData,
      });

      if (!res.ok) throw new Error("Không thể thêm sản phẩm!");

      alert("✅ Thêm sản phẩm thành công!");
      nav("/admin/products");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Giao diện
  return (
    <div className="max-w-2xl mx-auto bg-slate-900 p-6 rounded-xl shadow-lg text-white">
      <h1 className="text-3xl font-bold mb-6 text-center">
        ➕ Thêm sản phẩm mới
      </h1>

      {error && <p className="text-red-500 text-center mb-4">{error}</p>}

      <form onSubmit={submit} className="space-y-4">
        {/* Tên sản phẩm */}
        <div>
          <label className="block mb-1">Tên sản phẩm</label>
          <input
            className="input w-full"
            placeholder="Nhập tên sản phẩm"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        {/* Mô tả */}
        <div>
          <label className="block mb-1">Mô tả</label>
          <textarea
            className="input w-full h-24"
            placeholder="Nhập mô tả sản phẩm"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {/* Giá */}
        <div>
          <label className="block mb-1">Giá (₫)</label>
          <input
            type="number"
            className="input w-full"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            required
          />
        </div>

        {/* Số lượng */}
        <div>
          <label className="block mb-1">Số lượng</label>
          <input
            type="number"
            className="input w-full"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            required
          />
        </div>

        {/* Danh mục */}
        <div>
          <label className="block mb-1">Danh mục</label>
          <select
            className="input w-full"
            value={categoryId}
            onChange={(e) => setCategoryId(Number(e.target.value))}
            required
          >
            <option value="">-- Chọn danh mục --</option>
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
            <div className="w-28 h-28 border border-slate-700 rounded-md overflow-hidden bg-slate-800 flex justify-center items-center">
              <img
                src={preview || "/no-image.png"}
                alt="preview"
                className="object-cover w-full h-full"
              />
            </div>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="input flex-1"
            />
          </div>
        </div>

        {/* Nút lưu */}
        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary w-full hover:scale-105 transition-transform duration-150 disabled:opacity-70"
        >
          {loading ? "⏳ Đang lưu..." : "💾 Lưu sản phẩm"}
        </button>
      </form>
    </div>
  );
}
