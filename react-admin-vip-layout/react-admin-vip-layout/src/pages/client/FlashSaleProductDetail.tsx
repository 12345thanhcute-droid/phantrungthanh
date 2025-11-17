import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import Header from "../../components/cilent/Header";
import Footer from "../../components/cilent/Footer";
import { API_BASE_URL } from "../../config/api";

interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  discountPercent?: number;
  discountPrice?: number;
  isFlashSale?: boolean;
  img?: string;
  imageUrl?: string;
  flashEndTime?: string;
}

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

const FlashSaleProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  const getImageUrl = (p: Product) => {
    const path = p.img || p.imageUrl;
    if (!path) return "/no-image.png";
    if (path.startsWith("http")) return path;
    return `http://localhost:8080${path}`;
  };

  const countdown = useCountdown(product?.flashEndTime);

  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_BASE_URL}/flash-sales/products/${id}`);
        setProduct(res.data);
      } catch (err: any) {
        setError("Không thể tải thông tin sản phẩm Flash Sale!");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const handleBuyNow = () => {
    if (!product) return;
    const token = localStorage.getItem("token");
    if (!token) {
      alert("⚠️ Bạn cần đăng nhập trước khi mua hàng!");
      navigate("/client/login");
      return;
    }

    navigate("/client/checkout", {
      state: {
        buyNow: true,
        product: {
          id: product.id,
          name: product.name,
          price: product.price,
          discountPrice: product.discountPrice,
          discountPercent: product.discountPercent,
          isFlashSale: product.isFlashSale,
          img: product.img,
          quantity,
        },
      },
    });
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Đang tải thông tin sản phẩm...
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600">
        {error}
      </div>
    );

  if (!product)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Không tìm thấy sản phẩm.
      </div>
    );

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-pink-50 via-white to-indigo-50">
      <Header />

      {/* 🔥 Banner */}
      <section className="relative py-24 text-center text-white bg-gradient-to-r from-pink-600 via-red-500 to-orange-500 shadow-lg overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-mosaic.png')] opacity-15"></div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 container mx-auto px-6"
        >
          <h1 className="text-5xl font-extrabold mb-3 drop-shadow-lg">
            ⚡ Flash Sale Sốc: {product.name}
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
            Nhanh tay mua ngay sản phẩm đang giảm giá hấp dẫn – chỉ trong thời gian giới hạn!
          </p>
          <span className="mt-3 inline-block bg-black/30 px-4 py-2 rounded-full text-xl font-mono">
            ⏰ Còn {countdown} nữa
          </span>
        </motion.div>
      </section>

      {/* 🔹 Chi tiết sản phẩm */}
      <section className="container mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Ảnh sản phẩm */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="relative flex justify-center items-center"
        >
          <div className="absolute -z-10 w-[90%] h-[90%] bg-gradient-to-r from-pink-400/20 to-yellow-400/20 blur-2xl rounded-full"></div>
          <img
            src={getImageUrl(product)}
            alt={product.name}
            className="rounded-3xl shadow-2xl border border-white/50 object-contain w-[85%] h-[85%]"
          />
        </motion.div>

        {/* Thông tin */}
        <div className="flex flex-col gap-6 text-left">
          <h2 className="text-4xl font-extrabold text-gray-800 leading-tight">
            {product.name}
          </h2>

          {/* Giá */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <span className="text-4xl font-bold text-red-600 drop-shadow-md">
                {product.discountPrice?.toLocaleString("vi-VN")} ₫
              </span>
              <span className="text-gray-500 line-through text-xl">
                {product.price.toLocaleString("vi-VN")} ₫
              </span>
            </div>
            <span className="text-lg text-green-600 font-semibold">
              🎉 Giảm {product.discountPercent}% trong Flash Sale
            </span>
          </div>

          <p className="text-gray-600 text-lg leading-relaxed max-w-lg">
            {product.description || "Sản phẩm chất lượng cao, thiết kế sang trọng và giảm giá cực sốc."}
          </p>

          {/* Chọn số lượng */}
          <div className="flex items-center gap-4 mt-2">
            <span className="font-semibold">Số lượng:</span>
            <div className="flex items-center border rounded-xl overflow-hidden w-max">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 transition"
              >
                -
              </button>
              <span className="px-6 py-2 border-x">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 transition"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <button
              onClick={handleBuyNow}
              className="flex-1 bg-gradient-to-r from-pink-600 via-red-500 to-orange-500 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-[1.02] transition-transform duration-300 animate-pulse"
            >
              💳 Mua ngay
            </button>

            <button className="flex-1 border-2 border-pink-500 text-pink-600 py-4 rounded-xl font-semibold hover:bg-pink-50 transition-all duration-300">
              ❤️ Yêu thích
            </button>
          </div>

          <Link
            to="/client/flashSale"
            className="text-pink-600 mt-6 inline-block hover:underline font-medium"
          >
            ← Quay lại danh sách Flash Sale
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FlashSaleProductDetail;
