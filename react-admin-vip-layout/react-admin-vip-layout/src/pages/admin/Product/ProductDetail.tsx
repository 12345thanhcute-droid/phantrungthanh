import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

export default function ProductDetail() {
  const { id } = useParams();
  const [p, setP] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/products/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (!res.ok) throw new Error("Không thể tải thông tin sản phẩm!");
        const data = await res.json();
        setP(data);
      } catch (e: any) {
        setError(e.message);
      }
    };
    fetchProduct();
  }, [id]);

  if (error)
    return <p className="text-red-500 text-center mt-6">{error}</p>;
  if (!p)
    return <p className="text-gray-400 text-center mt-6">⏳ Đang tải sản phẩm...</p>;

  return (
    <div className="max-w-3xl mx-auto mt-10 text-white">
      <h1 className="text-4xl font-extrabold mb-8 text-center text-pink-400">
        📦 Chi tiết sản phẩm - Tường Luxury
      </h1>

      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-950 p-6 rounded-2xl shadow-2xl">
        {/* Hình ảnh sản phẩm */}
        <div className="flex justify-center mb-6">
          <div className="w-64 h-64 rounded-xl overflow-hidden border-2 border-pink-400 shadow-lg bg-gray-800 flex items-center justify-center">
            <img
              src={p.img ? `http://localhost:8080${p.img}` : "/no-image.png"}
              alt={p.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Thông tin sản phẩm */}
        <div className="space-y-3 text-gray-200">
          <p>
            <span className="font-semibold text-gray-100">Tên sản phẩm:</span>{" "}
            {p.name}
          </p>
          <p>
            <span className="font-semibold text-gray-100">Giá:</span>{" "}
            <span className="text-green-400 font-bold text-lg">
              {p.price.toLocaleString()} ₫
            </span>
          </p>
          <p>
            <span className="font-semibold text-gray-100">Số lượng:</span>{" "}
            {p.quantity}
          </p>
          <p>
            <span className="font-semibold text-gray-100">Danh mục:</span>{" "}
            {p.category?.name || "Không có"}
          </p>
          <p>
            <span className="font-semibold text-gray-100">Mô tả:</span>{" "}
            {p.description || "Không có mô tả"}
          </p>
        </div>
      </div>

      {/* Nút điều hướng */}
      <div className="mt-8 flex justify-center gap-6">
        <Link
          to="/admin/products"
          className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-2xl transition-transform hover:scale-105 font-semibold"
        >
          ← Quay lại
        </Link>
        <Link
          to={`/admin/products/${p.id}/edit`}
          className="px-6 py-3 bg-pink-500 hover:bg-pink-600 rounded-2xl transition-transform hover:scale-105 font-semibold"
        >
          ✏️ Sửa sản phẩm
        </Link>
      </div>
    </div>
  );
}
