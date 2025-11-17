import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

const EditUser: React.FC = () => {
  const { id } = useParams();
  const nav = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/users/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (!res.ok) throw new Error("Không thể tải người dùng!");
        const data = await res.json();
        setUser(data);
      } catch (e: any) {
        setError(e.message);
      }
    };
    load();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(`${API_BASE_URL}/users/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(user),
      });
      if (!res.ok) throw new Error("Không thể cập nhật!");
      alert("✅ Cập nhật thành công!");
      nav("/admin/users");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (!user) return <p className="text-center mt-4">⏳ Đang tải...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="max-w-lg mx-auto bg-slate-900 p-6 rounded-xl text-white shadow-lg">
      <h1 className="text-3xl font-bold mb-6 text-center">✏️ Sửa người dùng</h1>
      <form onSubmit={handleSubmit} className="space-y-5">
        <input
          value={user.username || ""}
          onChange={(e) => setUser({ ...user, username: e.target.value })}
          className="input w-full"
        />
        <input
          value={user.email || ""}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
          className="input w-full"
        />
        <select
          value={user.role || ""}
          onChange={(e) => setUser({ ...user, role: e.target.value })}
          className="input w-full"
        >
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
        </select>
        <button
          disabled={saving}
          className="btn btn-primary w-full hover:scale-105 transition"
        >
          {saving ? "⏳ Đang lưu..." : "💾 Lưu thay đổi"}
        </button>
      </form>
    </div>
  );
};

export default EditUser;
