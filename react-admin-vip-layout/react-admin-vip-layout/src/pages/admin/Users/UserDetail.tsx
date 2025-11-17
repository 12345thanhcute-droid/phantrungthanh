import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

const UserDetail: React.FC = () => {
  const { id } = useParams();
  const [user, setUser] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${API_BASE_URL}/users/${id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((r) => {
        if (!r.ok) throw new Error("Không thể tải chi tiết người dùng!");
        return r.json();
      })
      .then(setUser)
      .catch((e) => setError(e.message));
  }, [id]);

  if (error) return <p className="text-center text-red-500">{error}</p>;
  if (!user) return <p className="text-center">⏳ Đang tải...</p>;

  return (
    <div className="max-w-md mx-auto bg-slate-900 p-6 rounded-xl text-white shadow-lg">
      <h1 className="text-2xl font-bold mb-4 text-center">👤 Chi tiết người dùng</h1>
      <div className="space-y-2 bg-slate-800 p-4 rounded-md">
        <p><b>ID:</b> {user.id}</p>
        <p><b>Tên đăng nhập:</b> {user.username}</p>
        <p><b>Email:</b> {user.email}</p>
        <p><b>Vai trò:</b> {user.role}</p>
      </div>
      <Link
        to="/admin/users"
        className="block text-center mt-4 bg-slate-700 py-2 rounded hover:bg-slate-600"
      >
        ← Quay lại danh sách
      </Link>
    </div>
  );
};

export default UserDetail;
