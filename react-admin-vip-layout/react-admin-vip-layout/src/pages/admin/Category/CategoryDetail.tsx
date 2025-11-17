import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

export default function CategoryDetail() {
  const { id } = useParams();
  const [cat, setCat] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${API_BASE_URL}/categories/${id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((r) => r.json())
      .then(setCat)
      .catch((e) => setError(e.message));
  }, [id]);

  if (error) return <p className="text-red-500">{error}</p>;
  if (!cat) return <p>⏳ Đang tải...</p>;

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">📘 Chi tiết danh mục</h1>
      <div className="bg-slate-800 p-4 rounded space-y-2">
        <p><b>ID:</b> {cat.id}</p>
        <p><b>Tên danh mục:</b> {cat.name}</p>
        <p><b>Mô tả:</b> {cat.description || "Không có"}</p>
      </div>
      <div className="mt-4 flex gap-3">
        <Link to="/admin/categories" className="btn btn-secondary">← Quay lại</Link>
        <Link to={`/admin/categories/${cat.id}/edit`} className="btn btn-primary">✏️ Sửa</Link>
      </div>
    </div>
  );
}
