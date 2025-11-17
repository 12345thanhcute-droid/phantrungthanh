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

  if (error) return <p className="text-red-500 text-center mt-6">{error}</p>;
  if (!banner)
    return <p className="text-gray-400 text-center mt-6">⏳ Đang tải...</p>;

  return (
    <div className="max-w-3xl mx-auto bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-8 rounded-3xl shadow-2xl text-white mt-10">
      <h1 className="text-4xl font-extrabold mb-6 text-center text-pink-400">
        🖼️ Chi tiết Banner Tường Luxury
      </h1>

      <div className="flex justify-center mb-6">
        <img
          src={banner.imageUrl ? `http://localhost:8080${banner.imageUrl}` : "/no-image.png"}
          alt={banner.title}
          className="w-80 h-80 object-cover rounded-2xl border-2 border-pink-400 shadow-xl transition-transform hover:scale-105"
        />
      </div>

      <div className="space-y-3 text-lg">
        <p>
          <span className="font-semibold">Tiêu đề:</span> {banner.title}
        </p>
        <p>
          <span className="font-semibold">Liên kết:</span> {banner.link || "Không có"}
        </p>
        <p>
          <span className="font-semibold">Trạng thái:</span>{" "}
          {banner.active ? "✅ Hiển thị" : "🚫 Ẩn"}
        </p>
      </div>

      <div className="mt-8 flex justify-center gap-6">
        <Link
          to="/admin/banners"
          className="px-6 py-3 rounded-2xl bg-gray-700 hover:bg-gray-600 transition font-semibold"
        >
          ← Quay lại
        </Link>
        <Link
          to={`/admin/banners/${banner.id}/edit`}
          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-yellow-400 text-black font-semibold hover:opacity-90 transition"
        >
          ✏️ Sửa Banner
        </Link>
      </div>
    </div>
  );
}
