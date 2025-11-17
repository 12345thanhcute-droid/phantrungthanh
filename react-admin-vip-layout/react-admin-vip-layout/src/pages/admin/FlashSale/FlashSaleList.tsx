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

  if (loading) return <p>⏳ Đang tải...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">⚡ Danh sách Flash Sale</h1>
        <Link to="/admin/flash-sales/add" className="btn btn-primary">
          ➕ Tạo Flash Sale
        </Link>
      </div>

      <table className="w-full border border-slate-700 text-center">
        <thead className="bg-slate-800 text-slate-200">
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Tên chương trình</th>
            <th className="border p-2">Tiêu đề</th>
            <th className="border p-2">Bắt đầu</th>
            <th className="border p-2">Kết thúc</th>
            <th className="border p-2">Trạng thái</th>
            <th className="border p-2">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((s) => (
            <tr key={s.id} className="hover:bg-slate-700 transition">
              <td className="border p-2">{s.id}</td>
              <td className="border p-2">{s.name}</td>
              <td className="border p-2">{s.title}</td>
              <td className="border p-2">{s.startTime}</td>
              <td className="border p-2">{s.endTime}</td>
              <td className="border p-2">
                {s.active ? "✅ Hoạt động" : "⏸️ Dừng"}
              </td>
              <td className="border p-2 space-x-2">
                <Link to={`/admin/flash-sales/${s.id}`} className="btn btn-sm">
                  👁️ Xem
                </Link>
                <Link
                  to={`/admin/flash-sales/${s.id}/edit`}
                  className="btn btn-sm btn-secondary"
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
