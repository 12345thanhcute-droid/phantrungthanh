import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

export default function BannerAdd() {
  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const formData = new FormData();
    formData.append("title", title);
    formData.append("link", link);
    if (image) formData.append("image", image);

    try {
      const res = await fetch(`${API_BASE_URL}/banners`, {
        method: "POST",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        body: formData,
      });
      if (!res.ok) throw new Error("Không thể thêm banner!");
      alert("✅ Thêm banner thành công!");
      nav("/admin/banners");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-8 rounded-3xl shadow-2xl text-white">
      <h1 className="text-4xl font-extrabold mb-6 text-center text-pink-400">
        ➕ Thêm Banner Tường Luxury
      </h1>
      {error && (
        <p className="text-red-400 text-center mb-4 font-medium animate-pulse">
          {error}
        </p>
      )}
      <form onSubmit={submit} className="space-y-6">
        <div>
          <label className="block mb-2 text-sm font-semibold">Tiêu đề</label>
          <input
            className="w-full rounded-xl border border-gray-600 bg-gray-900 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            placeholder="Nhập tiêu đề banner"
          />
        </div>

        <div>
          <label className="block mb-2 text-sm font-semibold">Liên kết (URL)</label>
          <input
            className="w-full rounded-xl border border-gray-600 bg-gray-900 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="https://example.com"
          />
        </div>

        <div>
          <label className="block mb-2 text-sm font-semibold">Ảnh Banner</label>
          <div className="flex gap-4 items-center">
            <div className="w-32 h-32 bg-gray-800 border-2 border-pink-400 rounded-2xl flex justify-center items-center overflow-hidden shadow-lg">
              <img
                src={preview || "/no-image.png"}
                className="object-cover w-full h-full transition-transform duration-300 hover:scale-105"
                alt="Preview Banner"
              />
            </div>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="flex-1 rounded-xl border border-gray-600 bg-gray-900 px-4 py-2 text-white cursor-pointer"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-yellow-400 text-black font-semibold text-lg hover:opacity-90 transition-all shadow-xl"
        >
          {loading ? "⏳ Đang lưu..." : "💾 Lưu Banner"}
        </button>
      </form>
    </div>
  );
}
