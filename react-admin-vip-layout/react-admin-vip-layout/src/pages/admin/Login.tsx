import React, { useState } from "react";
import { API_BASE_URL } from "../../config/api";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Sai tên đăng nhập hoặc mật khẩu!");
      }

      // ✅ Lưu token & role
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("username", data.username);
      localStorage.setItem("userId", data.userId);

      console.log("✅ Login success:", data.role);

      // ✅ Dùng reload để router nhận lại token & role
      if (data.role === "ADMIN") {
        window.location.href = "/admin/dashboard"; // 🔥 reload an toàn
      } else {
        window.location.href = "/client/home";
      }
    } catch (err: any) {
      console.error("❌ Login error:", err);
      setError(err.message || "Lỗi hệ thống!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="w-full max-w-md bg-slate-800 p-8 rounded-xl shadow-lg border border-slate-700">
        <h1 className="text-3xl font-bold text-center text-blue-300 mb-6">
          🔐 Đăng nhập Admin
        </h1>

        {error && <p className="text-center text-red-400 mb-3">{error}</p>}

        <form onSubmit={submit} className="space-y-4">
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            type="text"
            placeholder="Tên đăng nhập"
            className="w-full p-2 rounded bg-slate-700 text-white outline-none"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Mật khẩu"
            className="w-full p-2 rounded bg-slate-700 text-white outline-none"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition"
          >
            {loading ? "⏳ Đang đăng nhập..." : "Đăng nhập"}
          </button>
        </form>
      </div>
    </div>
  );
}
