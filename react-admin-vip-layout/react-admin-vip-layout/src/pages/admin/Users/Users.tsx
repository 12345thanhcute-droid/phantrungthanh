import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

const Users: React.FC = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("⚠️ Vui lòng đăng nhập trước!");
      const res = await fetch(`${API_BASE_URL}/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Không tải được danh sách người dùng!");
      const data = await res.json();
      setUsers(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id: number) => {
    if (!confirm("Bạn có chắc chắn muốn xóa người dùng này?")) return;
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`${API_BASE_URL}/users/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Không thể xóa người dùng!");
      fetchUsers();
    } catch (err: any) {
      alert(err.message);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) return <p className="text-center mt-4">⏳ Đang tải...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="p-6 bg-slate-900 text-white rounded-xl shadow-md">
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">👥 Danh sách người dùng</h1>
      </div>

      <table className="w-full border border-slate-700 rounded-md">
        <thead className="bg-slate-800">
          <tr>
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Tên đăng nhập</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Quyền</th>
            <th className="p-2 border">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr
              key={u.id}
              className="text-center hover:bg-slate-800 transition"
            >
              <td className="p-2 border">{u.id}</td>
              <td className="p-2 border">{u.username}</td>
              <td className="p-2 border">{u.email}</td>
              <td className="p-2 border">{u.role}</td>
              <td className="p-2 border space-x-2">
                <Link
                  to={`/admin/users/${u.id}`}
                  className="text-blue-400 hover:underline"
                >
                  👁️
                </Link>
                <Link
                  to={`/admin/users/${u.id}/edit`}
                  className="text-yellow-400 hover:underline"
                >
                  ✏️
                </Link>
                <button
                  onClick={() => deleteUser(u.id)}
                  className="text-red-500 hover:underline"
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Users;
