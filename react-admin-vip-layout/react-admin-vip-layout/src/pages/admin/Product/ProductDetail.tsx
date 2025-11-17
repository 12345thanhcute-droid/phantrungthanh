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

  if (error) return <p className="text-red-500 text-center mt-4">{error}</p>;
  if (!p) return <p className="text-center mt-4">⏳ Đang tải sản phẩm...</p>;

  return (
    <div className="max-w-2xl mx-auto text-white">
      <h1 className="text-3xl font-bold mb-6 text-center">📦 Chi tiết sản phẩm</h1>

      <div className="bg-slate-800 p-6 rounded-xl shadow-lg">
        {/* Hình ảnh sản phẩm */}
        <div className="flex justify-center mb-4">
          <img
            src={
              p.img
                ? `http://localhost:8080${p.img}`
                : "/no-image.png"
            }
            alt={p.name}
            className="w-60 h-60 object-cover rounded-lg border border-slate-600 shadow-md"
          />
        </div>

        {/* Thông tin sản phẩm */}
        <div className="space-y-2 text-slate-200">
          <p>
            <b className="text-slate-100">Tên sản phẩm:</b> {p.name}
          </p>
          <p>
            <b className="text-slate-100">Giá:</b>{" "}
            <span className="text-green-400 font-semibold">
              {p.price.toLocaleString()} ₫
            </span>
          </p>
          <p>
            <b className="text-slate-100">Số lượng:</b> {p.quantity}
          </p>
          <p>
            <b className="text-slate-100">Danh mục:</b> {p.category?.name || "Không có"}
          </p>
          <p>
            <b className="text-slate-100">Mô tả:</b>{" "}
            {p.description || "Không có mô tả"}
          </p>
        </div>
      </div>

      {/* Nút điều hướng */}
      <div className="mt-6 flex justify-center gap-4">
        <Link
          to="/admin/products"
          className="btn btn-secondary hover:scale-105 transition-transform duration-150"
        >
          ← Quay lại
        </Link>
        <Link
          to={`/admin/products/${p.id}/edit`}
          className="btn btn-primary hover:scale-105 transition-transform duration-150"
        >
          ✏️ Sửa sản phẩm
        </Link>
      </div>
    </div>
  );
}
