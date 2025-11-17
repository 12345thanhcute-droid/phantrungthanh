import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

export default function BannerList() {
  const [banners, setBanners] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBanners = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/banners`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      if (!res.ok) throw new Error("Không thể tải banner!");
      const data = await res.json();
      setBanners(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  if (loading) return <p>⏳ Đang tải...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">🖼️ Danh sách Banner</h1>
        <Link to="/admin/banners/add" className="btn btn-primary">
          ➕ Thêm Banner
        </Link>
      </div>

      <table className="w-full border border-slate-700 text-center">
        <thead className="bg-slate-800 text-slate-200">
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Ảnh</th>
            <th className="border p-2">Tiêu đề</th>
            <th className="border p-2">Liên kết</th>
            <th className="border p-2">Trạng thái</th>
            <th className="border p-2">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {banners.map((b) => (
            <tr key={b.id} className="hover:bg-slate-700 transition">
              <td className="border p-2">{b.id}</td>
              <td className="border p-2">
                <img
                  src={
                    b.imageUrl
                      ? `http://localhost:8080${b.imageUrl}`
                      : "/no-image.png"
                  }
                  alt={b.title}
                  className="w-24 h-24 object-cover rounded-md mx-auto"
                />
              </td>
              <td className="border p-2">{b.title}</td>
              <td className="border p-2">
                {b.link ? (
                  <a href={b.link} className="text-blue-400">
                    {b.link}
                  </a>
                ) : (
                  "—"
                )}
              </td>
              <td className="border p-2">
                {b.active ? "✅ Hiển thị" : "🚫 Ẩn"}
              </td>
              <td className="border p-2 space-x-2">
                <Link to={`/admin/banners/${b.id}`} className="btn btn-sm">
                  👁️ Xem
                </Link>
                <Link
                  to={`/admin/banners/${b.id}/edit`}
                  className="btn btn-sm btn-secondary"
                >
                  ✏️ Sửa
                </Link>
                <button
                  onClick={async () => {
                    if (confirm(`Xóa banner "${b.title}"?`)) {
                      await fetch(`${API_BASE_URL}/banners/${b.id}`, {
                        method: "DELETE",
                        headers: {
                          Authorization: `Bearer ${localStorage.getItem(
                            "token"
                          )}`,
                        },
                      });
                      fetchBanners();
                    }
                  }}
                  className="btn btn-sm btn-danger"
                >
                  🗑️ Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
