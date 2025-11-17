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
    <div className="max-w-2xl mx-auto bg-slate-900 p-6 rounded-xl shadow-lg text-white">
      <h1 className="text-3xl font-bold mb-6 text-center">➕ Thêm Banner</h1>
      {error && <p className="text-red-500 text-center mb-4">{error}</p>}
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="block mb-1">Tiêu đề</label>
          <input className="input w-full" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div>
          <label className="block mb-1">Liên kết (URL)</label>
          <input className="input w-full" value={link} onChange={(e) => setLink(e.target.value)} />
        </div>
        <div>
          <label className="block mb-1">Ảnh Banner</label>
          <div className="flex gap-4 items-center">
            <div className="w-28 h-28 bg-slate-800 border border-slate-700 rounded-md flex justify-center items-center overflow-hidden">
              <img src={preview || "/no-image.png"} className="object-cover w-full h-full" />
            </div>
            <input type="file" accept="image/*" onChange={handleImageChange} className="input flex-1" />
          </div>
        </div>
        <button type="submit" disabled={loading} className="btn btn-primary w-full">
          {loading ? "⏳ Đang lưu..." : "💾 Lưu Banner"}
        </button>
      </form>
    </div>
  );
}
