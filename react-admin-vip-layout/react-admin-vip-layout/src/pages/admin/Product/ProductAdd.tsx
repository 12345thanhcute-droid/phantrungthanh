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

  // 🔹 Xử lý chọn ảnh (preview)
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

  return (
    <div className="max-w-3xl mx-auto bg-gradient-to-br from-gray-900 via-gray-800 to-gray-950 text-white p-8 rounded-2xl shadow-2xl mt-10">
      <h1 className="text-4xl font-extrabold mb-8 text-center text-pink-400">
        ➕ Thêm sản phẩm mới - Tường Luxury
      </h1>

      {error && <p className="text-red-500 text-center mb-6">{error}</p>}

      <form onSubmit={submit} className="space-y-6">
        {/* Tên sản phẩm */}
        <div>
          <label className="block mb-2 text-lg font-semibold">Tên sản phẩm</label>
          <input
            className="w-full p-3 rounded-xl bg-gray-800 border border-gray-600 focus:border-pink-400 transition"
            placeholder="Nhập tên sản phẩm"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        {/* Mô tả */}
        <div>
          <label className="block mb-2 text-lg font-semibold">Mô tả</label>
          <textarea
            className="w-full p-3 rounded-xl bg-gray-800 border border-gray-600 focus:border-pink-400 h-28 transition"
            placeholder="Nhập mô tả sản phẩm"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {/* Giá & Số lượng */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block mb-2 text-lg font-semibold">Giá (₫)</label>
            <input
              type="number"
              className="w-full p-3 rounded-xl bg-gray-800 border border-gray-600 focus:border-pink-400 transition"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              required
            />
          </div>
          <div>
            <label className="block mb-2 text-lg font-semibold">Số lượng</label>
            <input
              type="number"
              className="w-full p-3 rounded-xl bg-gray-800 border border-gray-600 focus:border-pink-400 transition"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              required
            />
          </div>
        </div>

        {/* Danh mục */}
        <div>
          <label className="block mb-2 text-lg font-semibold">Danh mục</label>
          <select
            className="w-full p-3 rounded-xl bg-gray-800 border border-gray-600 focus:border-pink-400 transition"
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
          <label className="block mb-2 text-lg font-semibold">Ảnh sản phẩm</label>
          <div className="flex items-center gap-5">
            <div className="w-32 h-32 border border-gray-600 rounded-xl overflow-hidden bg-gray-800 flex justify-center items-center">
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
              className="flex-1 p-2 rounded-xl bg-gray-800 border border-gray-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Nút lưu */}
        <button
          type="submit"
          disabled={loading}
          className="w-full p-4 bg-pink-500 hover:bg-pink-600 font-bold rounded-2xl shadow-lg transition-transform hover:scale-105 disabled:opacity-70"
        >
          {loading ? "⏳ Đang lưu..." : "💾 Lưu sản phẩm"}
        </button>
      </form>
    </div>
  );
}
