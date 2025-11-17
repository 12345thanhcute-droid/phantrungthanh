import React from "react";
import { useAppStore } from "../../store";
import { LogOut, Menu } from "lucide-react";

export default function Header({ onToggleSidebar }: { onToggleSidebar: () => void }) {
  const logout = useAppStore((s) => s.logout);

  return (
    <header className="sticky top-0 z-30 backdrop-blur bg-slate-900/60 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Nút toggle sidebar khi ở mobile */}
          <button
            className="md:hidden sidebar-link"
            onClick={onToggleSidebar}
            aria-label="Toggle Sidebar"
          >
            <Menu size={20} />
          </button>

          {/* Logo / tiêu đề */}
          <div className="text-xl font-extrabold select-none">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Xe Máy Admin
            </span>
          </div>
        </div>

        {/* Nút đăng xuất */}
        <button
          onClick={logout}
          className="btn btn-danger flex items-center gap-2"
        >
          <LogOut size={18} /> Đăng xuất
        </button>
      </div>
    </header>
  );
}
