import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

export default function FlashSaleDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const [flashSale, setFlashSale] = useState<any>(null);
  const [items, setItems] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchDetail = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`${API_BASE_URL}/flash-sales/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Không thể tải thông tin Flash Sale!");
      const data = await res.json();
      setFlashSale(data);

      const itemRes = await fetch(`${API_BASE_URL}/flash-sales/${id}/items`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const itemsData = itemRes.ok ? await itemRes.json() : [];
      setItems(itemsData);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetail();
  }, [id]);

  const removeItem = async (itemId: number) => {
    if (!confirm("Xóa sản phẩm này khỏi Flash Sale?")) return;
    try {
      const res = await fetch(`${API_BASE_URL}/flash-sales/items/${itemId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      if (!res.ok) throw new Error(await res.text());
      alert("✅ Đã xóa sản phẩm khỏi chương trình!");
      fetchDetail();
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (loading) return <p>⏳ Đang tải dữ liệu...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (!flashSale) return <p>Không tìm thấy chương trình!</p>;

  return (
    <div className="max-w-4xl mx-auto bg-slate-900 p-6 rounded-xl text-white shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">⚡ Chi tiết Flash Sale</h1>
        <div className="space-x-2">
          <Link to="/admin/flash-sales" className="btn btn-secondary">
            ← Quay lại
          </Link>
          <Link
            to={`/admin/flash-sales/${flashSale.id}/edit`}
            className="btn btn-primary"
          >
            ✏️ Sửa chương trình
          </Link>
        </div>
      </div>

      <div className="bg-slate-800 p-4 rounded-lg mb-6">
        <p><b>Mã chương trình:</b> {flashSale.name}</p>
        <p><b>Tiêu đề:</b> {flashSale.title}</p>
        <p><b>Bắt đầu:</b> {flashSale.startTime}</p>
        <p><b>Kết thúc:</b> {flashSale.endTime}</p>
        <p>
          <b>Trạng thái:</b>{" "}
          {flashSale.active ? (
            <span className="text-green-400 font-semibold">Đang hoạt động</span>
          ) : (
            <span className="text-red-400 font-semibold">Đã dừng</span>
          )}
        </p>
      </div>

      <div className="flex justify-between items-center mb-3">
        <h2 className="text-xl font-semibold">🛍️ Danh sách sản phẩm</h2>
        <Link
          to={`/admin/flash-sales/${flashSale.id}/items/add`}
          className="btn btn-primary"
        >
          ➕ Thêm sản phẩm
        </Link>
      </div>

      {items.length > 0 ? (
        <table className="w-full border border-slate-700 text-center">
          <thead className="bg-slate-800 text-slate-200">
            <tr>
              <th className="border p-2">ID</th>
              <th className="border p-2">Tên sản phẩm</th>
              <th className="border p-2">Giá gốc</th>
              <th className="border p-2">Giảm (%)</th>
              <th className="border p-2">Số lượng</th>
              <th className="border p-2">Giá sau giảm</th>
              <th className="border p-2">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it) => (
              <tr key={it.id} className="hover:bg-slate-700 transition">
                <td className="border p-2">{it.id}</td>
                <td className="border p-2">{it.product?.name}</td>
                <td className="border p-2 text-yellow-300">
                  {it.product?.price?.toLocaleString()} ₫
                </td>
                <td className="border p-2 text-green-400">
                  {it.discountPercent}%
                </td>
                <td className="border p-2">{it.quantity}</td>
                <td className="border p-2 text-blue-400 font-semibold">
                  {(it.product?.price -
                    (it.product?.price * it.discountPercent) / 100
                  ).toLocaleString()}{" "}
                  ₫
                </td>
                <td className="border p-2">
                  <button
                    onClick={() => removeItem(it.id)}
                    className="btn btn-sm btn-danger"
                  >
                    🗑️ Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>Không có sản phẩm nào trong chương trình này.</p>
      )}
    </div>
  );
}
