import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

export default function CategoryAdd() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/categories`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ name, description }),
      });

      if (!res.ok) throw new Error("Không thể thêm danh mục!");

      alert("✅ Thêm danh mục thành công!");
      nav("/admin/category");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-gray-900 text-white p-8 rounded-3xl shadow-2xl">
      <h1 className="text-3xl font-extrabold mb-6 text-center text-pink-400">
        ➕ Thêm danh mục mới
      </h1>

      {error && (
        <p className="text-red-500 text-center mb-4 font-medium">{error}</p>
      )}

      <form onSubmit={submit} className="space-y-5">
        {/* Tên danh mục */}
        <div>
          <label className="block mb-1 font-semibold">Tên danh mục</label>
          <input
            type="text"
            placeholder="Nhập tên danh mục"
            className="input w-full bg-gray-800 text-white border border-gray-700 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        {/* Mô tả */}
        <div>
          <label className="block mb-1 font-semibold">Mô tả</label>
          <textarea
            placeholder="Nhập mô tả danh mục"
            className="input w-full h-28 bg-gray-800 text-white border border-gray-700 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-500"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {/* Nút lưu */}
        <button
          type="submit"
          disabled={loading}
          className="btn w-full bg-gradient-to-r from-pink-500 to-indigo-500 text-black font-semibold py-3 rounded-xl hover:scale-105 transition-transform duration-150 disabled:opacity-70"
        >
          {loading ? "⏳ Đang lưu..." : "💾 Lưu danh mục"}
        </button>
      </form>
    </div>
  );
}
