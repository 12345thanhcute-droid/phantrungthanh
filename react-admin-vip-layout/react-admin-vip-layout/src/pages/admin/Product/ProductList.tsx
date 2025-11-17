import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

export default function ProductList() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/products`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Không thể tải sản phẩm!");
      const data = await res.json();
      setProducts(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) return <p>⏳ Đang tải...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">🛒 Danh sách sản phẩm</h1>
        <Link to="/admin/products/add" className="btn btn-primary">
          ➕ Thêm sản phẩm
        </Link>
      </div>

      <table className="w-full border border-slate-700 text-center">
        <thead className="bg-slate-800 text-slate-200">
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Ảnh</th>
            <th className="border p-2">Tên sản phẩm</th>
            <th className="border p-2">Giá</th>
            <th className="border p-2">Số lượng</th>
            <th className="border p-2">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="hover:bg-slate-700 transition">
              <td className="border p-2">{p.id}</td>
              <td className="border p-2">
                <div className="flex justify-center items-center">
                  <img
                    src={
                      p.img
                        ? `http://localhost:8080${p.img}`
                        : "/no-image.png" // ảnh mặc định nếu không có ảnh thật
                    }
                    alt={p.name}
                    className="w-24 h-24 object-cover rounded-md border border-slate-600 shadow-sm hover:scale-105 transition-transform duration-200"
                  />
                </div>
              </td>
              <td className="border p-2">{p.name}</td>
              <td className="border p-2 text-green-400">
                {p.price.toLocaleString()} ₫
              </td>
              <td className="border p-2">{p.quantity}</td>
              <td className="border p-2 space-x-2">
                <Link to={`/admin/products/${p.id}`} className="btn btn-sm">
                  👁️ Xem
                </Link>
                <Link
                  to={`/admin/products/${p.id}/edit`}
                  className="btn btn-sm btn-secondary"
                >
                  ✏️ Sửa
                </Link>
                <button
                  onClick={async () => {
                    if (confirm(`Xóa sản phẩm "${p.name}"?`)) {
                      await fetch(`${API_BASE_URL}/products/${p.id}`, {
                        method: "DELETE",
                        headers: {
                          Authorization: `Bearer ${localStorage.getItem("token")}`,
                        },
                      });
                      fetchProducts();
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
