import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

export default function BannerDetail() {
  const { id } = useParams();
  const [banner, setBanner] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${API_BASE_URL}/banners/${id}`)
      .then((r) => r.json())
      .then(setBanner)
      .catch((e) => setError(e.message));
  }, [id]);

  if (error) return <p className="text-red-500">{error}</p>;
  if (!banner) return <p>⏳ Đang tải...</p>;

  return (
    <div className="max-w-2xl mx-auto bg-slate-900 p-6 rounded-xl shadow-lg text-white">
      <h1 className="text-3xl font-bold mb-6 text-center">🖼️ Chi tiết Banner</h1>
      <div className="flex justify-center mb-4">
        <img
          src={banner.imageUrl ? `http://localhost:8080${banner.imageUrl}` : "/no-image.png"}
          alt={banner.title}
          className="w-60 h-60 object-cover rounded-lg border border-slate-600 shadow-md"
        />
      </div>
      <p><b>Tiêu đề:</b> {banner.title}</p>
      <p><b>Liên kết:</b> {banner.link || "Không có"}</p>
      <p><b>Trạng thái:</b> {banner.active ? "✅ Hiển thị" : "🚫 Ẩn"}</p>
      <div className="mt-6 flex justify-center gap-4">
        <Link to="/admin/banners" className="btn btn-secondary">← Quay lại</Link>
        <Link to={`/admin/banners/${banner.id}/edit`} className="btn btn-primary">✏️ Sửa</Link>
      </div>
    </div>
  );
}
