import React from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { API_BASE_URL } from "../../config/api";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Banner {
  id: number;
  title: string;
  link?: string;
  imageUrl: string;
}

const BannerCarousel: React.FC = () => {
  const [banners, setBanners] = React.useState<Banner[]>([]);
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    const fetchBanners = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/banners`);
        setBanners(res.data);
      } catch (err) {
        console.error("Lỗi khi tải banner:", err);
      }
    };
    fetchBanners();
  }, []);

  React.useEffect(() => {
    if (banners.length === 0) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [banners]);

  const getFullImageUrl = (url: string) => {
    if (url.startsWith("http")) return url;
    return `${API_BASE_URL.replace("/api", "")}${url.startsWith("/") ? url : `/${url}`}`;
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % banners.length);
  };

  if (banners.length === 0) {
    return (
      <div className="w-full h-[350px] md:h-[500px] bg-gradient-to-r from-pink-100 to-rose-100 flex items-center justify-center 
      text-pink-500 rounded-2xl shadow-inner font-semibold">
        🩷 Đang tải banner Tường Luxury...
      </div>
    );
  }

  return (
    <div className="relative w-full h-[350px] md:h-[500px] overflow-hidden rounded-2xl shadow-2xl group">
      <AnimatePresence>
        {banners.map(
          (banner, index) =>
            index === current && (
              <motion.a
                key={banner.id}
                href={banner.link || "#"}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="absolute inset-0"
              >
                <img
                  src={getFullImageUrl(banner.imageUrl)}
                  alt={banner.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />

                {/* Overlay gradient sang trọng */}
                <div className="absolute inset-0 bg-gradient-to-t from-rose-600/50 via-rose-300/10 to-transparent"></div>

                {/* Caption */}
                <div className="absolute bottom-0 left-0 w-full px-6 py-4 
                bg-rose-700/30 backdrop-blur-md">
                  <h3 className="text-white text-2xl font-bold drop-shadow-lg tracking-wide">
                    {banner.title}
                  </h3>
                </div>
              </motion.a>
            )
        )}
      </AnimatePresence>

      {/* Nút điều hướng */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-rose-300/30 hover:bg-rose-300/60 
        text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition backdrop-blur-md"
      >
        <ChevronLeft size={26} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-rose-300/30 hover:bg-rose-300/60 
        text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition backdrop-blur-md"
      >
        <ChevronRight size={26} />
      </button>

      {/* Dots màu hồng Luxury */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex space-x-3">
        {banners.map((_, i) => (
          <motion.button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition-all
              ${
                i === current
                  ? "bg-rose-500 shadow-[0_0_8px_4px_rgba(244,63,94,0.8)]"
                  : "bg-rose-200"
              }`}
            whileHover={{ scale: 1.2 }}
            transition={{ type: "spring", stiffness: 300 }}
          />
        ))}
      </div>
    </div>
  );
};

export default BannerCarousel;
