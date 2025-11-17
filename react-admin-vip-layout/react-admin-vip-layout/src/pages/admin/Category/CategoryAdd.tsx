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
    <div className="max-w-lg mx-auto bg-slate-900 p-6 rounded-xl shadow-lg text-white">
      <h1 className="text-3xl font-bold mb-6 text-center">➕ Thêm danh mục mới</h1>

      {error && <p className="text-red-500 text-center mb-4">{error}</p>}

      <form onSubmit={submit} className="space-y-5">
        {/* Tên danh mục */}
        <div>
          <label className="block mb-1">Tên danh mục</label>
          <input
            type="text"
            placeholder="Nhập tên danh mục"
            className="input w-full"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        {/* Mô tả */}
        <div>
          <label className="block mb-1">Mô tả</label>
          <textarea
            placeholder="Nhập mô tả danh mục"
            className="input w-full h-24"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {/* Nút lưu */}
        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary w-full hover:scale-105 transition-transform duration-150 disabled:opacity-70"
        >
          {loading ? "⏳ Đang lưu..." : "💾 Lưu danh mục"}
        </button>
      </form>
    </div>
  );
}
