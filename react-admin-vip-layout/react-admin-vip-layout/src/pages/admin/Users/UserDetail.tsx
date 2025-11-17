import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

const UserDetail: React.FC = () => {
  const { id } = useParams();
  const [user, setUser] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/users/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (!res.ok) throw new Error("Không thể tải chi tiết người dùng!");
        const data = await res.json();
        setUser(data);
      } catch (err: any) {
        setError(err.message);
      }
    };
    fetchUser();
  }, [id]);

  if (error)
    return <p className="text-center text-red-500 mt-6">{error}</p>;
  if (!user)
    return <p className="text-center text-gray-400 mt-6">⏳ Đang tải người dùng...</p>;

  return (
    <div className="max-w-md mx-auto bg-slate-900 p-6 rounded-2xl shadow-xl mt-10 text-white">
      <h1 className="text-3xl font-bold mb-6 text-center text-pink-400">👤 Chi tiết người dùng</h1>

      <div className="bg-slate-800 p-5 rounded-xl space-y-3 shadow-inner">
        <p><b className="text-gray-300">ID:</b> <span className="text-white">{user.id}</span></p>
        <p><b className="text-gray-300">Tên đăng nhập:</b> <span className="text-white">{user.username}</span></p>
        <p><b className="text-gray-300">Email:</b> <span className="text-white">{user.email}</span></p>
        <p><b className="text-gray-300">Vai trò:</b> <span className="text-white">{user.role}</span></p>
      </div>

      <Link
        to="/admin/users"
        className="block mt-6 text-center bg-pink-600 hover:bg-pink-500 py-2 rounded-xl font-semibold transition-colors"
      >
        ← Quay lại danh sách
      </Link>
    </div>
  );
};

export default UserDetail;
