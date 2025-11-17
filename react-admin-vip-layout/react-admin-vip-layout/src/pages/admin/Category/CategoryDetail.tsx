import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

export default function CategoryDetail() {
  const { id } = useParams();
  const [cat, setCat] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE_URL}/categories/${id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((r) => r.json())
      .then((data) => setCat(data))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="text-center mt-10">⏳ Đang tải...</p>;
  if (error)
    return <p className="text-red-500 text-center mt-4 font-medium">{error}</p>;
  if (!cat) return <p className="text-center mt-4">Không tìm thấy danh mục!</p>;

  return (
    <div className="max-w-lg mx-auto mt-10 bg-gray-900 text-white p-8 rounded-3xl shadow-2xl">
      <h1 className="text-3xl font-extrabold mb-6 text-center text-pink-400">
        📘 Chi tiết danh mục
      </h1>

      <div className="bg-gray-800 p-6 rounded-xl space-y-3 shadow-inner">
        <p>
          <b>ID:</b> {cat.id}
        </p>
        <p>
          <b>Tên danh mục:</b> {cat.name}
        </p>
        <p>
          <b>Mô tả:</b> {cat.description || "Không có"}
        </p>
      </div>

      <div className="mt-6 flex gap-4 justify-center">
        <Link
          to="/admin/categories"
          className="btn btn-secondary bg-gray-700 text-white px-5 py-2 rounded-xl hover:bg-gray-600 transition"
        >
          ← Quay lại
        </Link>
        <Link
          to={`/admin/categories/${cat.id}/edit`}
          className="btn btn-primary bg-gradient-to-r from-pink-500 to-indigo-500 text-black px-5 py-2 rounded-xl hover:scale-105 transition-transform duration-150"
        >
          ✏️ Sửa
        </Link>
      </div>
    </div>
  );
}
