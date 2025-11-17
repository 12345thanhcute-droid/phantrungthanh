import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

export default function FlashSaleAdd() {
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formattedStart = startTime.endsWith(":00") ? startTime : `${startTime}:00`;
    const formattedEnd = endTime.endsWith(":00") ? endTime : `${endTime}:00`;

    try {
      const res = await fetch(`${API_BASE_URL}/flash-sales`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          name,
          title,
          startTime: formattedStart,
          endTime: formattedEnd,
        }),
      });

      if (!res.ok) throw new Error(await res.text());
      alert("✅ Tạo Flash Sale thành công!");
      nav("/admin/flash-sales");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-gradient-to-br from-gray-800 via-gray-900 to-black p-6 rounded-2xl shadow-2xl text-white">
      <h1 className="text-3xl font-extrabold mb-6 text-center text-pink-400">
        ⚡ Tạo Flash Sale - Tường Luxury
      </h1>

      {error && <p className="text-red-500 text-center mb-4">{error}</p>}

      <form onSubmit={submit} className="space-y-5">
        <div>
          <label className="block mb-1 font-semibold">Mã chương trình</label>
          <input
            className="input w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 focus:outline-none focus:border-pink-400"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Tiêu đề hiển thị</label>
          <input
            className="input w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 focus:outline-none focus:border-pink-400"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Thời gian bắt đầu</label>
          <input
            type="datetime-local"
            className="input w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 focus:outline-none focus:border-pink-400"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Thời gian kết thúc</label>
          <input
            type="datetime-local"
            className="input w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 focus:outline-none focus:border-pink-400"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-2 px-4 rounded-xl shadow-lg transition-transform hover:scale-105 disabled:opacity-70"
        >
          {loading ? "⏳ Đang lưu..." : "💾 Lưu Flash Sale"}
        </button>
      </form>
    </div>
  );
}
