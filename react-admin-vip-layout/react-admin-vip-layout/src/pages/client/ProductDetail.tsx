import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import Header from "../../components/cilent/Header";
import Footer from "../../components/cilent/Footer";
import { API_BASE_URL } from "../../config/api";

interface Product {
  id: number;
  name: string;
  price: number;
  description?: string;
  quantity?: number;
  img?: string;
  image?: string;
  imageUrl?: string;
  discountPrice?: number;
  isFlashSale?: boolean;
}

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");

  const getImageUrl = (p: Product): string => {
    const path = p.img || p.image || p.imageUrl;
    if (!path) return "/no-image.png";
    return path.startsWith("http") ? path : `http://localhost:8080${path}`;
  };

  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${API_BASE_URL}/products/${id}`);
        setProduct(res.data);

        const relatedRes = await axios.get(`${API_BASE_URL}/products/${id}/related`);
        setRelated(relatedRes.data || []);
      } catch {
        setError("Không thể tải thông tin sản phẩm.");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  // 🛒 Thêm vào giỏ
  const handleAddToCart = async () => {
    if (!token || !userId) {
      alert("⚠️ Bạn cần đăng nhập trước khi thêm vào giỏ hàng!");
      navigate("/client/login");
      return;
    }

    if (!product) return;

    try {
      setAdding(true);
      await axios.post(
        `${API_BASE_URL}/cart-items/add-by-user`,
        null,
        {
          params: { userId: Number(userId), productId: product.id, quantity: 1 },
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert(`✅ Đã thêm "${product.name}" vào giỏ hàng!`);
    } catch (err: any) {
      console.error("❌ Lỗi thêm giỏ:", err.response || err);
      alert("❌ Không thể thêm sản phẩm vào giỏ hàng!");
    } finally {
      setAdding(false);
    }
  };

  // ⚡ Mua ngay (chuyển thẳng đến checkout)
  const handleBuyNow = () => {
    if (!token) {
      alert("⚠️ Bạn cần đăng nhập để mua hàng!");
      navigate("/client/login");
      return;
    }
    if (!product) return;

    navigate("/client/checkout", {
      state: {
        buyNow: true,
        product: {
          id: product.id,
          name: product.name,
          price: product.price,
          discountPrice: product.discountPrice,
          isFlashSale: product.isFlashSale,
          img: product.img,
        },
      },
    });
  };

  if (loading)
    return <div className="min-h-screen flex items-center justify-center">Đang tải sản phẩm...</div>;
  if (error)
    return <div className="min-h-screen flex items-center justify-center text-red-600">{error}</div>;
  if (!product)
    return <div className="min-h-screen flex items-center justify-center">Không tìm thấy sản phẩm.</div>;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-indigo-50 via-white to-pink-50">
      <Header />

      {/* 🌈 Banner sản phẩm */}
      <section className="relative py-24 text-center text-white bg-gradient-to-r from-indigo-600 via-purple-500 to-pink-500 shadow-lg overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 container mx-auto px-6"
        >
          <h1 className="text-5xl font-extrabold mb-3 drop-shadow-md">
            ✨ {product.name}
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            {product.description || "Khám phá sản phẩm chất lượng cao tại VIP Shop."}
          </p>
        </motion.div>
      </section>

      {/* 🧾 Chi tiết sản phẩm */}
      <section className="container mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <img
          src={getImageUrl(product)}
          alt={product.name}
          className="rounded-2xl shadow-2xl object-contain w-[90%] mx-auto"
        />

        <div className="flex flex-col gap-4">
          <h2 className="text-4xl font-bold text-gray-800">{product.name}</h2>
          <div className="flex items-center gap-3">
            <p className="text-3xl font-semibold text-pink-600">
              {(product.discountPrice ?? product.price).toLocaleString("vi-VN")} ₫
            </p>
            {product.discountPrice && (
              <span className="text-gray-400 line-through">
                {product.price.toLocaleString("vi-VN")} ₫
              </span>
            )}
          </div>
          <p className="text-gray-600 leading-relaxed">{product.description}</p>

          <div className="flex flex-col sm:flex-row gap-3 mt-4">
            <button
              onClick={handleAddToCart}
              disabled={adding}
              className="flex-1 bg-gradient-to-r from-indigo-600 via-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:opacity-90"
            >
              {adding ? "⏳ Đang thêm..." : "🛒 Thêm vào giỏ hàng"}
            </button>
            <button
              onClick={handleBuyNow}
              className="flex-1 bg-gradient-to-r from-pink-500 to-indigo-500 text-white py-3 rounded-lg font-semibold hover:opacity-90"
            >
              ⚡ Mua ngay
            </button>
          </div>
        </div>
      </section>

      {/* 🌟 Sản phẩm tương tự */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 text-white py-20 text-center"
      >
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-extrabold mb-6">🌟 Sản phẩm tương tự</h2>

          {related.length === 0 ? (
            <p className="text-white/80 max-w-2xl mx-auto">
              Chưa có sản phẩm tương tự trong danh mục này.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
              {related.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={`/client/product/${item.id}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  viewport={{ once: true }}
                  className="bg-white text-gray-800 rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-all group"
                >
                  <img
                    src={getImageUrl(item)}
                    alt={item.name}
                    className="h-56 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-800 line-clamp-2">
                      {item.name}
                    </h3>
                    <p className="text-pink-600 font-bold mt-2">
                      {item.price.toLocaleString("vi-VN")} ₫
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>
          )}
        </div>
      </motion.section>

      <Footer />
    </div>
  );
};

export default ProductDetail;
