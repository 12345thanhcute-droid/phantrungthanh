import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

export default function CategoryEdit() {
  const { id } = useParams();
  const nav = useNavigate();
  const [cat, setCat] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // 🔹 Lấy dữ liệu danh mục
  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/categories/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (!res.ok) throw new Error("Không thể tải thông tin danh mục!");
        const data = await res.json();
        setCat(data);
      } catch (err: any) {
        setError(err.message);
      }
    };
    fetchCategory();
  }, [id]);

  // 🔹 Cập nhật danh mục
  const update = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/categories/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(cat),
      });

      if (!res.ok) throw new Error("Không thể cập nhật danh mục!");
      alert("✅ Cập nhật danh mục thành công!");
      nav("/admin/category");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (error) return <p className="text-red-500 text-center mt-4">{error}</p>;
  if (!cat) return <p className="text-center mt-4">⏳ Đang tải dữ liệu...</p>;

  return (
    <div className="max-w-lg mx-auto bg-slate-900 p-6 rounded-xl shadow-lg text-white">
      <h1 className="text-3xl font-bold mb-6 text-center">✏️ Sửa danh mục</h1>

      <form onSubmit={update} className="space-y-5">
        {/* Tên danh mục */}
        <div>
          <label className="block mb-1">Tên danh mục</label>
          <input
            type="text"
            className="input w-full"
            value={cat.name || ""}
            onChange={(e) => setCat({ ...cat, name: e.target.value })}
            required
          />
        </div>

        {/* Mô tả */}
        <div>
          <label className="block mb-1">Mô tả</label>
          <textarea
            className="input w-full h-24"
            value={cat.description || ""}
            onChange={(e) => setCat({ ...cat, description: e.target.value })}
          />
        </div>

        {/* Nút cập nhật */}
        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary w-full hover:scale-105 transition-transform duration-150 disabled:opacity-70"
        >
          {loading ? "⏳ Đang cập nhật..." : "💾 Lưu thay đổi"}
        </button>
      </form>
    </div>
  );
}
