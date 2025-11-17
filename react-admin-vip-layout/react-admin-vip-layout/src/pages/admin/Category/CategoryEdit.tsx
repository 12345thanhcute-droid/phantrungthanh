import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

export default function CategoryEdit() {
  const { id } = useParams();
  const nav = useNavigate();
  const [cat, setCat] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // 🔹 Lấy dữ liệu danh mục
  useEffect(() => {
    const fetchCategory = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE_URL}/categories/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (!res.ok) throw new Error("Không thể tải thông tin danh mục!");
        const data = await res.json();
        setCat(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCategory();
  }, [id]);

  // 🔹 Cập nhật danh mục
  const update = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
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
      setSuccess("💎 Danh mục cập nhật thành công!");
      setTimeout(() => nav("/admin/category"), 1500);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading && !cat) return <p className="text-center mt-6 text-gray-300">⏳ Đang tải dữ liệu...</p>;
  if (error && !cat) return <p className="text-red-500 text-center mt-6">{error}</p>;

  return (
    <div className="max-w-lg mx-auto bg-gradient-to-br from-gray-800 via-gray-900 to-black p-8 rounded-2xl shadow-2xl text-white">
      <h1 className="text-3xl font-extrabold mb-6 text-center tracking-wide text-pink-400">
        ✨ Tường Luxury - Sửa danh mục
      </h1>

      {error && <p className="text-red-400 mb-4 text-center">{error}</p>}
      {success && <p className="text-green-400 mb-4 text-center">{success}</p>}

      <form onSubmit={update} className="space-y-5">
        {/* Tên danh mục */}
        <div>
          <label className="block mb-2 font-semibold text-gray-300">Tên danh mục</label>
          <input
            type="text"
            className="input w-full bg-gray-900 border border-gray-700 rounded-xl p-3 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all"
            value={cat?.name || ""}
            onChange={(e) => setCat({ ...cat, name: e.target.value })}
            placeholder="Ví dụ: Áo sơ mi nam"
            required
          />
        </div>

        {/* Mô tả */}
        <div>
          <label className="block mb-2 font-semibold text-gray-300">Mô tả</label>
          <textarea
            className="input w-full h-28 bg-gray-900 border border-gray-700 rounded-xl p-3 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all resize-none"
            value={cat?.description || ""}
            onChange={(e) => setCat({ ...cat, description: e.target.value })}
            placeholder="Nhập mô tả danh mục, ví dụ: Áo sơ mi cao cấp cho nam"
          />
        </div>

        {/* Nút cập nhật */}
        <button
          type="submit"
          disabled={loading}
          className="btn w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-150 disabled:opacity-70"
        >
          {loading ? "⏳ Đang cập nhật..." : "💾 Lưu thay đổi"}
        </button>
      </form>
    </div>
  );
}
