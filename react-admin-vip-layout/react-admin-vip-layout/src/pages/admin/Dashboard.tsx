import React from "react";

export default function Dashboard() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card p-4"><div className="text-sm text-slate-400">Tổng người dùng</div><div className="text-3xl font-bold">2,314</div></div>
        <div className="card p-4"><div className="text-sm text-slate-400">Online</div><div className="text-3xl font-bold">187</div></div>
        <div className="card p-4"><div className="text-sm text-slate-400">Đơn mới</div><div className="text-3xl font-bold">53</div></div>
      </div>
    </div>
  );
}
