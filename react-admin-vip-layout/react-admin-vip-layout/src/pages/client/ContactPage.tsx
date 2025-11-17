import React, { useState } from "react";
import { motion } from "framer-motion";
import Header from "../../components/cilent/Header";
import Footer from "../../components/cilent/Footer";

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Gửi dữ liệu lên server hoặc email
    console.log("Dữ liệu gửi:", formData);
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <Header />

      {/* 🌟 Hero Section */}
      <section className="relative py-24 text-center overflow-hidden bg-gradient-to-r from-purple-700 via-pink-600 to-indigo-600 text-white shadow-lg">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <h1 className="text-5xl font-extrabold mb-4 drop-shadow-xl">Tường Luxury</h1>
          <p className="text-white/90 max-w-2xl mx-auto text-lg">
            Shop quần áo cao cấp – Luôn lắng nghe và phục vụ bạn tốt nhất 💎
          </p>
        </motion.div>

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.15),_transparent_70%)] animate-pulse" />
      </section>

      {/* 📞 Form Liên Hệ */}
      <main className="container mx-auto px-6 py-16 flex flex-col lg:flex-row gap-12">
        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex-1 bg-white rounded-3xl shadow-2xl p-10 border border-gray-100"
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Liên hệ với Tường Luxury ✨</h2>
          {sent && (
            <div className="mb-4 bg-green-100 text-green-700 p-3 rounded-lg text-sm text-center">
              ✅ Cảm ơn bạn! Tin nhắn đã được gửi.
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 font-medium mb-1">Họ và tên</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Nhập họ tên của bạn"
                className="w-full px-5 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-pink-400 outline-none shadow-sm transition"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Nhập email của bạn"
                className="w-full px-5 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-pink-400 outline-none shadow-sm transition"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">Nội dung</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                placeholder="Nhập nội dung tin nhắn..."
                className="w-full px-5 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-pink-400 outline-none shadow-sm transition resize-none"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="w-full bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-2xl transition"
            >
              Gửi tin nhắn 💌
            </motion.button>
          </form>
        </motion.div>

        {/* 🏢 Thông tin liên hệ */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex-1 flex flex-col justify-between"
        >
          <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Thông tin cửa hàng 💎</h2>
            <ul className="space-y-4 text-gray-700">
              <li>
                <b>🏢 Địa chỉ:</b> 123 Nguyễn Văn Linh, Quận 7, TP. Hồ Chí Minh
              </li>
              <li>
                <b>📞 Hotline:</b> <a href="tel:0123456789" className="text-pink-600">0123 456 789</a>
              </li>
              <li>
                <b>✉️ Email:</b> <a href="mailto:support@tuongluxury.com" className="text-indigo-600">support@tuongluxury.com</a>
              </li>
              <li>
                <b>🕒 Giờ mở cửa:</b> 8:00 - 21:00 (T2 - CN)
              </li>
            </ul>
          </div>

          {/* Bản đồ */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="rounded-3xl overflow-hidden shadow-2xl border border-gray-200"
          >
            <iframe
              title="Bản đồ Tường Luxury"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.142728415923!2d106.71116967451863!3d10.800059458716297!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x317528c098e0d8e3%3A0x825f9915127a674c!2zMTIzIMSQLiBOZ3V54buFbiBWxINuIExpbmgsIFBoxrDhu51uZyA3LCBIb8OgIENo4buRbSA3LCBWaWV0bmFt!5e0!3m2!1svi!2s!4v1700999948002!5m2!1svi!2s"
              width="100%"
              height="320"
              loading="lazy"
              allowFullScreen
            ></iframe>
          </motion.div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default ContactPage;
