import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

export default function FlashSaleList() {
  const [sales, setSales] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSales = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/flash-sales`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (!res.ok) throw new Error("Không thể tải danh sách Flash Sale!");
      const data = await res.json();
      setSales(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSales();
  }, []);

  if (loading)
    return (
      <p className="text-pink-500 text-center mt-6">⏳ Đang tải...</p>
    );

  if (error)
    return (
      <p className="text-pink-600 text-center mt-6">{error}</p>
    );

  return (
    <div className="max-w-6xl mx-auto bg-pink-100 mt-10 p-8 rounded-3xl shadow-xl border border-pink-300 text-pink-700">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold">⚡ Danh sách Flash Sale</h1>

        <Link
          to="/admin/flash-sales/add"
          className="px-5 py-2 bg-pink-500 hover:bg-pink-400 rounded-xl font-bold text-white hover:scale-105 transition shadow"
        >
          ➕ Tạo Flash Sale
        </Link>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full text-center border-collapse">
          <thead className="bg-pink-200 text-pink-700">
            <tr>
              <th className="p-3 border border-pink-300">ID</th>
              <th className="p-3 border border-pink-300">Tên chương trình</th>
              <th className="p-3 border border-pink-300">Tiêu đề</th>
              <th className="p-3 border border-pink-300">Bắt đầu</th>
              <th className="p-3 border border-pink-300">Kết thúc</th>
              <th className="p-3 border border-pink-300">Trạng thái</th>
              <th className="p-3 border border-pink-300">Hành động</th>
            </tr>
          </thead>

          <tbody>
            {sales.map((s) => (
              <tr
                key={s.id}
                className="hover:bg-pink-200 transition even:bg-pink-50"
              >
                <td className="p-3 border border-pink-300">{s.id}</td>
                <td className="p-3 border border-pink-300">{s.name}</td>
                <td className="p-3 border border-pink-300">{s.title}</td>
                <td className="p-3 border border-pink-300">{s.startTime}</td>
                <td className="p-3 border border-pink-300">{s.endTime}</td>
                <td className="p-3 border border-pink-300">
                  {s.active ? "✅ Hoạt động" : "⏸️ Dừng"}
                </td>

                {/* Actions */}
                <td className="p-3 border border-pink-300 space-x-2">
                  <Link
                    to={`/admin/flash-sales/${s.id}`}
                    className="px-3 py-1 bg-pink-500 text-white rounded-lg hover:bg-pink-400 transition shadow"
                  >
                    👁️ Xem
                  </Link>

                  <Link
                    to={`/admin/flash-sales/${s.id}/edit`}
                    className="px-3 py-1 bg-pink-300 text-pink-800 rounded-lg hover:bg-pink-200 transition shadow"
                  >
                    ✏️ Sửa
                  </Link>

                  <button
                    onClick={async () => {
                      if (confirm(`Xóa "${s.name}"?`)) {
                        await fetch(`${API_BASE_URL}/flash-sales/${s.id}`, {
                          method: "DELETE",
                          headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                          },
                        });
                        fetchSales();
                      }
                    }}
                    className="px-3 py-1 bg-pink-600 text-white rounded-lg hover:bg-pink-500 transition shadow"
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
