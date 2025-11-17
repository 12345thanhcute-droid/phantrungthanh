import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

export default function MainLayout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen grid grid-rows-[auto_1fr_auto] bg-pink-50">
      
      {/* 🔹 Header */}
      <Header onToggleSidebar={() => setOpen((v) => !v)} />

      {/* 🔹 Content */}
      <div className="w-full px-4 md:px-6 grid md:grid-cols-[16rem_1fr] gap-4 mt-4 md:mt-6">
        
        {/* Sidebar */}
        <Sidebar open={open} />

        {/* Main Content */}
        <main className="py-4">
          <div className="bg-white rounded-xl shadow-md p-6 border border-pink-100">
            <Outlet />
          </div>
        </main>
      </div>

      {/* 🔹 Footer */}
      <Footer />
    </div>
  );
}
