import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

export default function MainLayout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen grid grid-rows-[auto_1fr_auto]">
      {/* 🔹 Header cố định trên cùng */}
      <Header onToggleSidebar={() => setOpen((v) => !v)} />

      {/* 🔹 Bố cục chính: Sidebar + Main content (full width) */}
      <div className="w-full px-4 grid md:grid-cols-[16rem_1fr] gap-4">
        <Sidebar open={open} />

        <main className="py-6">
          <div className="card p-6 w-full">
            <Outlet />
          </div>
        </main>
      </div>

      {/* 🔹 Footer cố định cuối trang */}
      <Footer />
    </div>
  );
}
