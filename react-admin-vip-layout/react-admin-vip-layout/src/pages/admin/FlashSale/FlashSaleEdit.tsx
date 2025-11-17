import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

export default function FlashSaleEdit() {
  const { id } = useParams();
  const nav = useNavigate();

  const [fs, setFs] = useState<any>({
    name: "",
    title: "",
    startTime: "",
    endTime: "",
    active: true,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 🔹 Lấy thông tin Flash Sale khi mở trang
  useEffect(() => {
    const fetchFlashSale = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/flash-sales/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (!res.ok) throw new Error("Không thể tải dữ liệu Flash Sale!");
        const data = await res.json();

        // format thời gian cho input datetime-local
        const formatDate = (dateStr: string) =>
          dateStr ? new Date(dateStr).toISOString().slice(0, 16) : "";

        setFs({
          ...data,
          startTime: formatDate(data.startTime),
          endTime: formatDate(data.endTime),
        });
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFlashSale();
  }, [id]);

  // 🔹 Gửi dữ liệu cập nhật
  const update = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      const res = await fetch(`${API_BASE_URL}/flash-sales/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          name: fs.name,
          title: fs.title,
          startTime: fs.startTime,
          endTime: fs.endTime,
          active: fs.active,
        }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Không thể cập nhật Flash Sale!");
      }

      alert("✅ Cập nhật Flash Sale thành công!");
      nav("/admin/flash-sales");
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (loading) return <p>⏳ Đang tải dữ liệu Flash Sale...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="max-w-xl mx-auto bg-slate-900 p-6 rounded-xl text-white shadow-lg">
      <h1 className="text-3xl font-bold mb-6 text-center">✏️ Sửa Flash Sale</h1>

      <form onSubmit={update} className="space-y-4">
        {/* Tên chương trình */}
        <div>
          <label className="block mb-1">Tên chương trình</label>
          <input
            className="input w-full"
            value={fs.name}
            onChange={(e) => setFs({ ...fs, name: e.target.value })}
            required
          />
        </div>

        {/* Tiêu đề */}
        <div>
          <label className="block mb-1">Tiêu đề</label>
          <input
            className="input w-full"
            value={fs.title || ""}
            onChange={(e) => setFs({ ...fs, title: e.target.value })}
          />
        </div>

        {/* Thời gian bắt đầu */}
        <div>
          <label className="block mb-1">Thời gian bắt đầu</label>
          <input
            type="datetime-local"
            className="input w-full"
            value={fs.startTime || ""}
            onChange={(e) => setFs({ ...fs, startTime: e.target.value })}
            required
          />
        </div>

        {/* Thời gian kết thúc */}
        <div>
          <label className="block mb-1">Thời gian kết thúc</label>
          <input
            type="datetime-local"
            className="input w-full"
            value={fs.endTime || ""}
            onChange={(e) => setFs({ ...fs, endTime: e.target.value })}
            required
          />
        </div>

        {/* Trạng thái */}
        <div className="flex items-center gap-2 mt-4">
          <input
            type="checkbox"
            checked={fs.active}
            onChange={(e) => setFs({ ...fs, active: e.target.checked })}
          />
          <span>Đang hoạt động</span>
        </div>

        {/* Nút lưu */}
        <button
          type="submit"
          className="btn btn-primary w-full hover:scale-105 transition-transform duration-150"
        >
          💾 Lưu thay đổi
        </button>
      </form>
    </div>
  );
}
