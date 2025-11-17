import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../config/api";

const schema = z.object({
  username: z.string().min(3, "Tên đăng nhập phải có ít nhất 3 ký tự"),
  password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
});
type LoginForm = z.infer<typeof schema>;

const ClientLogin: React.FC = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({ resolver: zodResolver(schema) });

  const [message, setMessage] = React.useState("");
  const [success, setSuccess] = React.useState(false);

  const onSubmit = async (data: LoginForm) => {
    setMessage("");
    try {
      const res = await axios.post(`${API_BASE_URL}/auth/login`, data);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", res.data.userId);
      localStorage.setItem("username", res.data.username);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("gmail", res.data.email);

      setSuccess(true);
      setMessage("🎉 Đăng nhập thành công!");
      setTimeout(() => {
        navigate(res.data.role === "ADMIN" ? "/admin/dashboard" : "/client/home");
      }, 1000);
    } catch (err: any) {
      const backendError =
        err.response?.data?.error || "Sai tên đăng nhập hoặc mật khẩu!";
      setMessage(`❌ ${backendError}`);
      setSuccess(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-500 to-pink-500 relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white/10 backdrop-blur-xl shadow-2xl rounded-2xl border border-white/20 w-full max-w-md p-8 z-10"
      >
        <h2 className="text-3xl font-bold text-center mb-6 text-white drop-shadow-md">
          💫 Đăng nhập người dùng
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
          <div>
            <input
              type="text"
              placeholder="Tên đăng nhập"
              {...register("username")}
              className="w-full bg-white/20 text-white placeholder-gray-200 border border-white/30 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-300 outline-none"
            />
            {errors.username && (
              <p className="text-red-300 text-sm mt-1">{errors.username.message}</p>
            )}
          </div>

          <div>
            <input
              type="password"
              placeholder="Mật khẩu"
              {...register("password")}
              className="w-full bg-white/20 text-white placeholder-gray-200 border border-white/30 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-300 outline-none"
            />
            {errors.password && (
              <p className="text-red-300 text-sm mt-1">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-indigo-500 to-pink-500 py-2 rounded-lg text-white font-semibold hover:from-indigo-600 hover:to-pink-600 transition-all"
          >
            {isSubmitting ? "Đang xử lý..." : "Đăng nhập"}
          </button>
        </form>

        <p className="text-center text-sm mt-6 text-white/80">
          Chưa có tài khoản?{" "}
          <Link
            to="/client/register"
            className="text-yellow-300 hover:underline font-semibold"
          >
            Đăng ký ngay
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default ClientLogin;
