import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

const EditUser: React.FC = () => {
  const { id } = useParams();
  const nav = useNavigate();

  const [user, setUser] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 🔹 Load user
  useEffect(() => {
    const loadUser = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/users/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (!res.ok) throw new Error("Không thể tải thông tin người dùng!");
        const data = await res.json();
        setUser(data);
      } catch (err: any) {
        setError(err.message);
      }
    };
    loadUser();
  }, [id]);

  // 🔹 Submit form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const res = await fetch(`${API_BASE_URL}/users/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(user),
      });
      if (!res.ok) throw new Error(await res.text());
      alert("✅ Cập nhật thành công!");
      nav("/admin/users");
    } catch (err: any) {
      setError(err.message || "Lỗi khi cập nhật!");
    } finally {
      setSaving(false);
    }
  };

  if (!user) return <p className="text-gray-400 text-center mt-6">⏳ Đang tải người dùng...</p>;
  if (error) return <p className="text-red-500 text-center mt-4">{error}</p>;

  return (
    <div className="max-w-md mx-auto bg-slate-900 p-6 rounded-2xl shadow-xl text-white mt-10">
      <h1 className="text-3xl font-bold mb-6 text-center text-pink-400">✏️ Chỉnh sửa người dùng</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-semibold">Tên đăng nhập</label>
          <input
            type="text"
            value={user.username || ""}
            onChange={(e) => setUser({ ...user, username: e.target.value })}
            className="input w-full"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Email</label>
          <input
            type="email"
            value={user.email || ""}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
            className="input w-full"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Vai trò</label>
          <select
            value={user.role || ""}
            onChange={(e) => setUser({ ...user, role: e.target.value })}
            className="input w-full"
            required
          >
            <option value="USER">USER</option>
            <option value="ADMIN">ADMIN</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="btn btn-pink w-full hover:scale-105 transition-transform duration-150 disabled:opacity-70"
        >
          {saving ? "⏳ Đang lưu..." : "💾 Lưu thay đổi"}
        </button>
      </form>
    </div>
  );
};

export default EditUser;
