import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../config/api";

const schema = z
  .object({
    username: z.string().min(3, "Tên đăng nhập phải có ít nhất 3 ký tự"),
    email: z.string().email("Email không hợp lệ"),
    password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
    confirmPassword: z.string().min(6, "Vui lòng nhập lại mật khẩu"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Mật khẩu xác nhận không khớp",
    path: ["confirmPassword"],
  });

type RegisterForm = z.infer<typeof schema>;

const Register: React.FC = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({ resolver: zodResolver(schema) });

  const [message, setMessage] = React.useState("");
  const [success, setSuccess] = React.useState(false);

  const onSubmit = async (data: RegisterForm) => {
    setMessage("");
    setSuccess(false);
    try {
      await axios.post(`${API_BASE_URL}/auth/register`, {
        username: data.username,
        email: data.email,
        password: data.password,
      });
      setSuccess(true);
      setMessage("🎉 Đăng ký thành công! Đang chuyển hướng...");
      setTimeout(() => navigate("/client/login"), 1200);
    } catch (err: any) {
      const backendError =
        err.response?.data?.error || "Đăng ký thất bại, vui lòng thử lại!";
      setMessage(`❌ ${backendError}`);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-600 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-16 right-32 w-72 h-72 bg-pink-400 rounded-full opacity-30 blur-3xl animate-pulse" />
        <div className="absolute bottom-24 left-24 w-64 h-64 bg-indigo-400 rounded-full opacity-30 blur-3xl animate-pulse" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative bg-white/10 backdrop-blur-xl shadow-2xl rounded-2xl border border-white/20 w-full max-w-md p-8 z-10"
      >
        <h2 className="text-3xl font-bold text-center mb-6 text-white drop-shadow-md">
          ✨ Đăng ký tài khoản
        </h2>

        {message && (
          <p
            className={`text-center text-sm mb-4 ${
              success ? "text-green-300" : "text-red-300"
            }`}
          >
            {message}
          </p>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <input
            type="text"
            placeholder="Tên đăng nhập"
            {...register("username")}
            className="w-full bg-white/20 text-white placeholder-gray-200 border border-white/30 rounded-lg px-4 py-2 focus:ring-2 focus:ring-pink-300 outline-none"
          />
          {errors.username && (
            <p className="text-red-300 text-sm">{errors.username.message}</p>
          )}

          <input
            type="email"
            placeholder="Email"
            {...register("email")}
            className="w-full bg-white/20 text-white placeholder-gray-200 border border-white/30 rounded-lg px-4 py-2 focus:ring-2 focus:ring-pink-300 outline-none"
          />
          {errors.email && (
            <p className="text-red-300 text-sm">{errors.email.message}</p>
          )}

          <input
            type="password"
            placeholder="Mật khẩu"
            {...register("password")}
            className="w-full bg-white/20 text-white placeholder-gray-200 border border-white/30 rounded-lg px-4 py-2 focus:ring-2 focus:ring-pink-300 outline-none"
          />
          {errors.password && (
            <p className="text-red-300 text-sm">{errors.password.message}</p>
          )}

          <input
            type="password"
            placeholder="Xác nhận mật khẩu"
            {...register("confirmPassword")}
            className="w-full bg-white/20 text-white placeholder-gray-200 border border-white/30 rounded-lg px-4 py-2 focus:ring-2 focus:ring-pink-300 outline-none"
          />
          {errors.confirmPassword && (
            <p className="text-red-300 text-sm">
              {errors.confirmPassword.message}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-2 rounded-lg transition font-semibold text-white ${
              success
                ? "bg-green-500 hover:bg-green-600"
                : "bg-gradient-to-r from-pink-500 to-indigo-500 hover:from-pink-600 hover:to-indigo-600"
            }`}
          >
            {isSubmitting
              ? "Đang xử lý..."
              : success
              ? "Đăng ký thành công 🎉"
              : "Đăng ký"}
          </button>
        </form>

        <p className="text-center text-sm mt-6 text-white/80">
          Đã có tài khoản?{" "}
          <Link
            to="/client/login"
            className="text-yellow-300 hover:underline font-semibold"
          >
            Đăng nhập ngay
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
