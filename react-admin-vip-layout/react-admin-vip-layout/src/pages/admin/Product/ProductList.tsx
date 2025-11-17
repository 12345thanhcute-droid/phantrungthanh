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

  if (loading)
    return (
      <p className="text-pink-400 text-center mt-6">
        ⏳ Đang tải sản phẩm...
      </p>
    );

  if (error)
    return <p className="text-pink-600 text-center mt-6">{error}</p>;

  return (
    <div className="max-w-6xl mx-auto mt-10 text-pink-700">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-pink-700">
          🛒 Danh sách sản phẩm - Tường Luxury
        </h1>

        <Link
          to="/admin/products/add"
          className="bg-pink-500 hover:bg-pink-400 text-white font-bold py-2 px-4 rounded-xl shadow-md hover:scale-105 transition"
        >
          ➕ Thêm sản phẩm
        </Link>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto rounded-2xl shadow-2xl bg-pink-100 border border-pink-300 p-4">
        <table className="w-full text-center border-collapse">
          <thead className="bg-pink-200 text-pink-700">
            <tr>
              <th className="p-3 border border-pink-300 rounded-tl-xl">ID</th>
              <th className="p-3 border border-pink-300">Ảnh</th>
              <th className="p-3 border border-pink-300">Tên sản phẩm</th>
              <th className="p-3 border border-pink-300">Giá</th>
              <th className="p-3 border border-pink-300">Số lượng</th>
              <th className="p-3 border border-pink-300 rounded-tr-xl">Hành động</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr
                key={p.id}
                className="hover:bg-pink-200 transition even:bg-pink-50"
              >
                <td className="p-2 border border-pink-300">{p.id}</td>

                {/* Image */}
                <td className="p-2 border border-pink-300 flex justify-center">
                  <img
                    src={p.img ? `http://localhost:8080${p.img}` : "/no-image.png"}
                    alt={p.name}
                    className="w-20 h-20 object-cover rounded-lg border-2 border-pink-500 shadow hover:scale-105 transition"
                  />
                </td>

                {/* Name */}
                <td className="p-2 border border-pink-300 font-semibold text-pink-700">
                  {p.name}
                </td>

                {/* Price */}
                <td className="p-2 border border-pink-300 text-pink-600 font-bold">
                  {p.price.toLocaleString()} ₫
                </td>

                {/* Quantity */}
                <td className="p-2 border border-pink-300">{p.quantity}</td>

                {/* Actions */}
                <td className="p-2 border border-pink-300 space-x-2 flex justify-center">
                  <Link
                    to={`/admin/products/${p.id}`}
                    className="px-3 py-1 bg-pink-500 text-white rounded-lg hover:bg-pink-400 transition"
                  >
                    👁️ Xem
                  </Link>

                  <Link
                    to={`/admin/products/${p.id}/edit`}
                    className="px-3 py-1 bg-pink-400 text-white rounded-lg hover:bg-pink-300 transition"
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
                    className="px-3 py-1 bg-pink-600 text-white rounded-lg hover:bg-pink-500 transition"
                  >
                    🗑️ Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
