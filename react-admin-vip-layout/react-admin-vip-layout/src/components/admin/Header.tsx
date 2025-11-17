import React from "react";
import { useAppStore } from "../../store";
import { LogOut, Menu } from "lucide-react";

export default function Header({ onToggleSidebar }: { onToggleSidebar: () => void }) {
  const logout = useAppStore((s) => s.logout);

  return (
    <header className="sticky top-0 z-30 backdrop-blur bg-pink-50/70 border-b border-pink-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        <div className="flex items-center gap-3">
          {/* Mobile sidebar toggle */}
          <button
            className="md:hidden text-pink-600"
            onClick={onToggleSidebar}
            aria-label="Toggle Sidebar"
          >
            <Menu size={22} />
          </button>

          {/* Logo / title */}
          <div className="text-xl font-extrabold select-none tracking-wide">
            <span className="bg-gradient-to-r from-pink-500 to-rose-400 bg-clip-text text-transparent">
              Tường Luxury
            </span>
          </div>
        </div>

        {/* Logout button */}
        <button
          onClick={logout}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-pink-500 hover:bg-pink-600 text-white transition-all shadow-sm"
        >
          <LogOut size={18} />
          Đăng xuất
        </button>
      </div>
    </header>
  );
}
