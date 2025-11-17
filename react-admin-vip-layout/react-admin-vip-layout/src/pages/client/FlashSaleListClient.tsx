import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "../../components/cilent/Header";
import Footer from "../../components/cilent/Footer";
import { API_BASE_URL } from "../../config/api";

/* ------------ Types ------------ */
interface FlashSale {
  id: number;
  name: string;
  title?: string;
  description?: string;
  startTime?: string;
  endTime?: string;
  active?: boolean;
}

/* ------------ Utils ------------ */
const pad = (n: number) => String(n).padStart(2, "0");
const formatTimeLeft = (ms: number) => {
  if (ms <= 0) return "00:00:00";
  const s = Math.floor(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = s % 60;
  return `${pad(h)}:${pad(m)}:${pad(ss)}`;
};

const useCountdown = (end?: string) => {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  if (!end) return "00:00:00";
  const left = Math.max(0, new Date(end).getTime() - now);
  return formatTimeLeft(left);
};

/* ------------ Main ------------ */
const FlashSaleListClient: React.FC = () => {
  const [sales, setSales] = useState<FlashSale[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_BASE_URL}/flash-sales/active`);
        const sorted = [...res.data].sort(
          (a, b) =>
            new Date(a.endTime).getTime() - new Date(b.endTime).getTime()
        );
        setSales(sorted);
      } catch {
        setError("Không thể tải danh sách Flash Sale.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sales;
    return sales.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        (f.title || "").toLowerCase().includes(q) ||
        (f.description || "").toLowerCase().includes(q)
    );
  }, [sales, query]);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-indigo-50 via-white to-pink-50">
      <Header />

      {/* 🔥 Hero Section */}
      <section className="relative py-20 text-center overflow-hidden bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg mb-4">
            ⚡ FLASH SALE ĐẶC BIỆT
          </h1>
          <p className="text-white/90 max-w-3xl mx-auto text-lg">
            Săn deal siêu tốc – Ưu đãi giới hạn thời gian – Giá giảm tận gốc 💥
          </p>
        </motion.div>

        {/* Hiệu ứng background động */}
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-pink-300 via-purple-500 to-indigo-700 blur-3xl animate-pulse" />
      </section>

      {/* 🔎 Bộ lọc */}
      <div className="container mx-auto -mt-10 px-6 relative z-20">
        <div className="bg-white shadow-lg border border-gray-100 rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="🔍 Tìm Flash Sale theo tên hoặc mô tả..."
            className="w-full sm:w-2/3 px-5 py-3 border rounded-xl border-gray-300 focus:ring-2 focus:ring-pink-500 outline-none transition"
          />
          <div className="text-gray-600 text-sm">
            Tổng: <b>{filtered.length}</b> chương trình
          </div>
        </div>
      </div>

      {/* 🧾 Danh sách Flash Sale */}
      <main className="container mx-auto px-6 py-16 flex-grow">
        {loading ? (
          <div className="text-center text-gray-500 py-10">Đang tải...</div>
        ) : error ? (
          <div className="text-center text-red-600 bg-red-50 p-5 rounded-xl shadow-sm">
            {error}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center text-gray-500 bg-white p-10 rounded-2xl shadow-md">
            Không tìm thấy chương trình nào phù hợp.
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            {filtered.map((f, i) => (
              <FlashSaleCard key={f.id} sale={f} delay={i * 0.05} />
            ))}
          </motion.div>
        )}
      </main>

      <Footer />
    </div>
  );
};

/* ------------ Card Component ------------ */
const FlashSaleCard: React.FC<{ sale: FlashSale; delay?: number }> = ({
  sale,
  delay = 0,
}) => {
  const countdown = useCountdown(sale.endTime);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="group bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 relative"
    >
      {/* Header Gradient */}
      <div className="h-44 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 flex flex-col justify-between p-5 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-black/10 group-hover:opacity-70 transition" />
        <div className="z-10">
          <h3 className="text-2xl font-bold leading-snug">
            {sale.title || sale.name}
          </h3>
          <p className="text-white/90 line-clamp-2 text-sm">
            {sale.description || "Ưu đãi cực lớn – số lượng có hạn!"}
          </p>
        </div>
        <div className="z-10 flex items-center justify-between text-xs mt-3">
          <span className="bg-black/30 px-3 py-1 rounded-full font-mono">
            ⏰ {countdown}
          </span>
          {sale.active && (
            <span className="bg-green-400 text-white px-3 py-1 rounded-full text-[11px] font-semibold">
              ĐANG DIỄN RA
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col justify-between h-44">
        <div className="text-gray-700 text-sm space-y-1">
          <p>
            <b>Bắt đầu:</b>{" "}
            {sale.startTime
              ? new Date(sale.startTime).toLocaleString("vi-VN")
              : "—"}
          </p>
          <p>
            <b>Kết thúc:</b>{" "}
            {sale.endTime
              ? new Date(sale.endTime).toLocaleString("vi-VN")
              : "—"}
          </p>
        </div>
        <Link
          to={`/client/flashsale/${sale.id}`}
          className="block text-center w-full bg-gradient-to-r from-pink-500 to-indigo-500 text-white font-semibold py-2 rounded-xl mt-4 hover:scale-[1.02] transition-transform duration-200 shadow-md"
        >
          Xem chi tiết
        </Link>
      </div>
    </motion.div>
  );
};

export default FlashSaleListClient;
