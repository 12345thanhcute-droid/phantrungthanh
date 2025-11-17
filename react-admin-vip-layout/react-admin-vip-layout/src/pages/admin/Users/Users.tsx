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

  if (loading)
    return <p className="text-center mt-6 text-pink-400">⏳ Đang tải...</p>;
  if (error)
    return <p className="text-center mt-6 text-pink-600">{error}</p>;

  return (
    <div className="p-6 bg-pink-100 text-pink-700 rounded-2xl shadow-lg mt-6 border border-pink-300">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-pink-700">👥 Danh sách người dùng</h1>

        <Link
          to="/admin/users/add"
          className="px-4 py-2 bg-pink-500 text-white rounded-lg shadow hover:bg-pink-400 hover:scale-105 transition-transform"
        >
          ➕ Thêm người dùng
        </Link>
      </div>

      <table className="w-full border border-pink-300 text-center rounded-lg overflow-hidden shadow">
        <thead className="bg-pink-200 text-pink-700">
          <tr>
            <th className="border border-pink-300 p-2">ID</th>
            <th className="border border-pink-300 p-2">Tên đăng nhập</th>
            <th className="border border-pink-300 p-2">Email</th>
            <th className="border border-pink-300 p-2">Quyền</th>
            <th className="border border-pink-300 p-2">Hành động</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr
              key={u.id}
              className="hover:bg-pink-200 transition"
            >
              <td className="border border-pink-300 p-2">{u.id}</td>
              <td className="border border-pink-300 p-2">{u.username}</td>
              <td className="border border-pink-300 p-2">{u.email}</td>
              <td className="border border-pink-300 p-2">{u.role}</td>

              <td className="border border-pink-300 p-2 flex justify-center gap-2">
                <Link
                  to={`/admin/users/${u.id}`}
                  className="px-2 py-1 bg-pink-500 rounded hover:bg-pink-400 text-white text-sm"
                >
                  👁️ Xem
                </Link>

                <Link
                  to={`/admin/users/${u.id}/edit`}
                  className="px-2 py-1 bg-pink-400 rounded hover:bg-pink-300 text-white text-sm"
                >
                  ✏️ Sửa
                </Link>

                <button
                  onClick={() => deleteUser(u.id)}
                  className="px-2 py-1 bg-pink-600 rounded hover:bg-pink-500 text-white text-sm"
                >
                  🗑️ Xóa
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
