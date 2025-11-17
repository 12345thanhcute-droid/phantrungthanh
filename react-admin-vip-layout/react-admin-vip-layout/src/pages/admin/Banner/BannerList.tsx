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

  if (loading)
    return (
      <p className="text-pink-400 text-center mt-6">
        ⏳ Đang tải banner...
      </p>
    );

  if (error)
    return <p className="text-pink-600 text-center mt-6">{error}</p>;

  return (
    <div className="max-w-6xl mx-auto mt-10 bg-pink-100 p-6 rounded-3xl shadow-xl text-pink-700 border border-pink-300">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold text-pink-700">
          🖼️ Danh sách Banner
        </h1>

        <Link
          to="/admin/banners/add"
          className="px-5 py-2 bg-pink-500 hover:bg-pink-400 rounded-xl font-bold text-white hover:scale-105 transition shadow"
        >
          ➕ Thêm Banner
        </Link>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-center border-collapse">
          <thead className="bg-pink-200 text-pink-700">
            <tr>
              <th className="p-3 border border-pink-300">ID</th>
              <th className="p-3 border border-pink-300">Ảnh</th>
              <th className="p-3 border border-pink-300">Tiêu đề</th>
              <th className="p-3 border border-pink-300">Liên kết</th>
              <th className="p-3 border border-pink-300">Trạng thái</th>
              <th className="p-3 border border-pink-300">Hành động</th>
            </tr>
          </thead>

          <tbody>
            {banners.map((b) => (
              <tr
                key={b.id}
                className="hover:bg-pink-200 transition even:bg-pink-50"
              >
                {/* ID */}
                <td className="p-3 border border-pink-300">{b.id}</td>

                {/* Image */}
                <td className="p-3 border border-pink-300">
                  <img
                    src={
                      b.imageUrl
                        ? `http://localhost:8080${b.imageUrl}`
                        : "/no-image.png"
                    }
                    alt={b.title}
                    className="w-24 h-24 object-cover rounded-xl mx-auto shadow border-2 border-pink-500"
                  />
                </td>

                {/* Title */}
                <td className="p-3 border border-pink-300 font-semibold text-pink-700">
                  {b.title}
                </td>

                {/* Link */}
                <td className="p-3 border border-pink-300">
                  {b.link ? (
                    <a
                      href={b.link}
                      className="text-pink-600 hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {b.link}
                    </a>
                  ) : (
                    "—"
                  )}
                </td>

                {/* Active */}
                <td className="p-3 border border-pink-300">
                  {b.active ? "✅ Hiển thị" : "🚫 Ẩn"}
                </td>

                {/* Actions */}
                <td className="p-3 border border-pink-300 flex justify-center gap-2 flex-wrap">
                  <Link
                    to={`/admin/banners/${b.id}`}
                    className="px-3 py-1 bg-pink-500 text-white rounded-lg hover:bg-pink-400 font-medium transition shadow"
                  >
                    👁️ Xem
                  </Link>

                  <Link
                    to={`/admin/banners/${b.id}/edit`}
                    className="px-3 py-1 bg-pink-300 text-pink-800 rounded-lg font-medium hover:bg-pink-200 transition shadow"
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
                    className="px-3 py-1 bg-pink-600 text-white rounded-lg hover:bg-pink-500 font-medium transition shadow"
                  >
                    🗑️ Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
