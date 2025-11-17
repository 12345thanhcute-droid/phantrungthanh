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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-400 via-pink-400 to-white relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-tr from-yellow-200/20 via-pink-200/20 to-white/20 backdrop-blur-xl shadow-2xl rounded-3xl border border-white/20 w-full max-w-md p-10 z-10"
      >
        <h2 className="text-3xl font-bold text-center mb-6 text-white drop-shadow-md">
          💫 Đăng nhập VIP
        </h2>

        {message && (
          <p
            className={`text-center text-sm mb-4 ${
              success ? "text-yellow-200" : "text-pink-300"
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
              className="w-full bg-white/20 text-white placeholder-yellow-100 border border-yellow-300/50 rounded-xl px-4 py-3 focus:ring-2 focus:ring-yellow-300 outline-none transition"
            />
            {errors.username && (
              <p className="text-pink-300 text-sm mt-1">{errors.username.message}</p>
            )}
          </div>

          <div>
            <input
              type="password"
              placeholder="Mật khẩu"
              {...register("password")}
              className="w-full bg-white/20 text-white placeholder-yellow-100 border border-yellow-300/50 rounded-xl px-4 py-3 focus:ring-2 focus:ring-yellow-300 outline-none transition"
            />
            {errors.password && (
              <p className="text-pink-300 text-sm mt-1">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-yellow-400 via-pink-400 to-white py-3 rounded-xl text-white font-semibold hover:scale-105 hover:shadow-xl transition-transform duration-300"
          >
            {isSubmitting ? "Đang xử lý..." : "Đăng nhập"}
          </button>
        </form>

        <p className="text-center text-sm mt-6 text-white/80">
          Chưa có tài khoản?{" "}
          <Link
            to="/client/register"
            className="text-yellow-200 hover:underline font-semibold"
          >
            Đăng ký ngay
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default ClientLogin;
