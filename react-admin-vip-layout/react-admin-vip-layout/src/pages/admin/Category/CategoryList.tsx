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

  if (loading)
    return (
      <p className="text-center mt-6 text-pink-400">
        ⏳ Đang tải danh mục...
      </p>
    );
  if (error)
    return <p className="text-pink-600 text-center mt-6">{error}</p>;

  return (
    <div className="max-w-4xl mx-auto bg-pink-100 p-6 rounded-2xl shadow-xl text-pink-700 border border-pink-300">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-extrabold text-pink-700">
          ✨ Tường Luxury - Danh mục sản phẩm
        </h1>

        <Link
          to="/admin/category/add"
          className="bg-pink-500 hover:bg-pink-400 text-white font-bold py-2 px-4 rounded-xl shadow-lg transition-transform hover:scale-105"
        >
          ➕ Thêm mới
        </Link>
      </div>

      <table className="w-full border border-pink-300 text-center rounded-xl overflow-hidden shadow">
        <thead className="bg-pink-200 text-pink-700">
          <tr>
            <th className="border border-pink-300 p-3">ID</th>
            <th className="border border-pink-300 p-3">Tên danh mục</th>
            <th className="border border-pink-300 p-3">Mô tả</th>
            <th className="border border-pink-300 p-3">Hành động</th>
          </tr>
        </thead>

        <tbody>
          {categories.map((c) => (
            <tr key={c.id} className="hover:bg-pink-200 transition">
              <td className="border border-pink-300 p-3">{c.id}</td>
              <td className="border border-pink-300 p-3 font-semibold">
                {c.name}
              </td>
              <td className="border border-pink-300 p-3 text-pink-600">
                {c.description || "—"}
              </td>

              <td className="border border-pink-300 p-3 space-x-2">
                <Link
                  to={`/admin/category/${c.id}`}
                  className="bg-pink-500 hover:bg-pink-400 text-white rounded-lg px-3 py-1 transition"
                >
                  👁️ Xem
                </Link>

                <Link
                  to={`/admin/category/${c.id}/edit`}
                  className="bg-pink-400 hover:bg-pink-300 text-white rounded-lg px-3 py-1 transition"
                >
                  ✏️ Sửa
                </Link>

                <button
                  onClick={async () => {
                    if (confirm(`Xóa danh mục ${c.name}?`)) {
                      const res = await fetch(
                        `${API_BASE_URL}/categories/${c.id}`,
                        {
                          method: "DELETE",
                          headers: {
                            Authorization: `Bearer ${localStorage.getItem(
                              "token"
                            )}`,
                          },
                        }
                      );
                      if (res.ok) fetchCategories();
                    }
                  }}
                  className="bg-pink-600 hover:bg-pink-500 text-white rounded-lg px-3 py-1 transition"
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
