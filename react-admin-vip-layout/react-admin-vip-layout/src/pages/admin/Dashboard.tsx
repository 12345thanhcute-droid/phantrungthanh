import React from "react";

export default function Dashboard() {
  return (
    <div className="text-pink-600">
      <h2 className="text-2xl font-bold mb-4 text-pink-600">Dashboard</h2>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="card p-4 bg-pink-100 border border-pink-300 rounded-lg">
          <div className="text-sm text-pink-500">Tổng người dùng</div>
          <div className="text-3xl font-bold text-pink-600">2,314</div>
        </div>

        <div className="card p-4 bg-pink-100 border border-pink-300 rounded-lg">
          <div className="text-sm text-pink-500">Online</div>
          <div className="text-3xl font-bold text-pink-600">187</div>
        </div>

        <div className="card p-4 bg-pink-100 border border-pink-300 rounded-lg">
          <div className="text-sm text-pink-500">Đơn mới</div>
          <div className="text-3xl font-bold text-pink-600">53</div>
        </div>
      </div>
    </div>
  );
}
