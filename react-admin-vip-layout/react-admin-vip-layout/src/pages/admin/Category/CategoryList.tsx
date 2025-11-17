import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

export default function CategoryList() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCategories = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/categories`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Không thể tải danh mục!");
      const data = await res.json();
      setCategories(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  if (loading) return <p>⏳ Đang tải...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">📚 Danh mục sản phẩm</h1>
        <Link to="/admin/category/add" className="btn btn-primary">➕ Thêm mới</Link>
      </div>

      <table className="w-full border border-slate-700 text-center">
        <thead className="bg-slate-800 text-slate-200">
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Tên danh mục</th>
            <th className="border p-2">Mô tả</th>
            <th className="border p-2">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {categories.map((c) => (
            <tr key={c.id} className="hover:bg-slate-700">
              <td className="border p-2">{c.id}</td>
              <td className="border p-2">{c.name}</td>
              <td className="border p-2">{c.description}</td>
              <td className="border p-2 space-x-2">
                <Link to={`/admin/category/${c.id}`} className="btn btn-sm">👁️ Xem</Link>
                <Link to={`/admin/category/${c.id}/edit`} className="btn btn-sm btn-secondary">✏️ Sửa</Link>
                <button
                  onClick={async () => {
                    if (confirm(`Xóa danh mục ${c.name}?`)) {
                      const res = await fetch(`${API_BASE_URL}/categories/${c.id}`, {
                        method: "DELETE",
                        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
                      });
                      if (res.ok) fetchCategories();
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
