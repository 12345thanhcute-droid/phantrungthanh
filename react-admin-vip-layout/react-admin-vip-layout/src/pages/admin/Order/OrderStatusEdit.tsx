import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

const OrderStatusEdit: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState("PENDING");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${API_BASE_URL}/orders/${id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((res) => res.json())
      .then((data) => setStatus(data.status || "PENDING"))
      .catch(() => setError("Không thể tải trạng thái đơn hàng."));
  }, [id]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(
        `${API_BASE_URL}/orders/${id}/status?status=${status}`,
        {
          method: "PUT",
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      if (!res.ok) throw new Error(await res.text());
      alert("✅ Cập nhật trạng thái thành công!");
      navigate(`/admin/orders/${id}`);
    } catch (err: any) {
      setError("Lỗi khi cập nhật trạng thái!");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-slate-900 text-white p-6 rounded-lg shadow-lg mt-10">
      <h1 className="text-2xl font-bold mb-4 text-center">
        ✏️ Cập nhật trạng thái đơn hàng #{id}
      </h1>
      {error && <p className="text-red-500 mb-3">{error}</p>}

      <form onSubmit={submit} className="space-y-5">
        <select
          className="w-full p-2 rounded bg-slate-800 text-white border border-slate-600"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="PENDING">PENDING</option>
          <option value="CONFIRMED">CONFIRMED</option>
          <option value="SHIPPING">SHIPPING</option>
          <option value="DELIVERED">DELIVERED</option>
          <option value="CANCELLED">CANCELLED</option>
        </select>
        <div className="flex gap-3">
          <Link
            to={`/admin/orders/${id}`}
            className="flex-1 bg-gray-700 hover:bg-gray-600 py-2 rounded text-center"
          >
            ← Quay lại
          </Link>
          <button
            type="submit"
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 py-2 rounded"
          >
            💾 Lưu
          </button>
        </div>
      </form>
    </div>
  );
};

export default OrderStatusEdit;
