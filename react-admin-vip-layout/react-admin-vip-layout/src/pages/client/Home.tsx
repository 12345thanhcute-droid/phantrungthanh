import React from "react";
import Header from "../../components/cilent/Header";
import BannerCarousel from "../../components/cilent/BannerCarousel";
import ProductGrid from "../../components/cilent/ProductGrid";
import Footer from "../../components/cilent/Footer";
import CategorySection from "../../components/cilent/CategorySection"; // ✅ thêm
import { motion } from "framer-motion";

const Home: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-white via-slate-50 to-indigo-50">
      {/* 🔹 Header cố định */}
      <Header />

      {/* 🔹 Nội dung chính */}
      <main className="flex-grow mt-16">
        {/* 🖼️ Banner VIP */}
        <section className="container mx-auto px-4 mt-6">
          <BannerCarousel />
        </section>

        {/* 💫 Hero Section */}
        <motion.section
          className="container mx-auto px-6 py-12 text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-500 to-pink-500">
            Mua sắm{" "}
            <span className="underline decoration-pink-400">đẳng cấp</span> cùng{" "}
            <span className="text-indigo-600">VIP Shop ✨</span>
          </h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Trải nghiệm mua sắm tiện lợi, giá tốt và phong cách với các sản phẩm
            chính hãng, khuyến mãi siêu hấp dẫn mỗi ngày.
          </p>
        </motion.section>

        {/* 🏷️ Danh mục nổi bật */}
        <motion.section
          className="container mx-auto px-4 py-10"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <CategorySection /> {/* ✅ thêm phần danh mục */}
        </motion.section>


        {/* 🛍️ Danh sách sản phẩm nổi bật */}
        <motion.section
          className="container mx-auto px-4 py-12"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-slate-800">
              🏆 Sản phẩm nổi bật
            </h2>
            <a
              href="#"
              className="text-indigo-600 hover:text-pink-500 font-semibold transition-colors"
            >
              Xem tất cả →
            </a>
          </div>
          <ProductGrid />
        </motion.section>

        {/* 💎 Ưu điểm VIP */}
        <motion.section
          className="bg-gradient-to-r from-indigo-600 via-purple-500 to-pink-500 text-white py-14 mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-6">Vì sao chọn VIP Shop?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: "🚚",
                  title: "Giao hàng siêu tốc",
                  desc: "Nhanh chóng, an toàn và tiện lợi chỉ trong vài giờ.",
                },
                {
                  icon: "💰",
                  title: "Giá tốt nhất thị trường",
                  desc: "Luôn mang đến mức giá ưu đãi và nhiều khuyến mãi hấp dẫn.",
                },
                {
                  icon: "⭐",
                  title: "Sản phẩm chính hãng",
                  desc: "Đảm bảo chất lượng và xuất xứ rõ ràng cho mọi mặt hàng.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 shadow-lg"
                >
                  <div className="text-5xl mb-3">{item.icon}</div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-white/80">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
      </main>

      {/* 🔹 Footer */}
      <Footer />
    </div>
  );
};

export default Home;
