import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../../config/api";

export default function Checkout() {
  const nav = useNavigate();

  const [userId, setUserId] = useState<number>(1);
  const [cartId, setCartId] = useState<number>(1);
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    street: "",
    city: "",
    province: "",
    zipCode: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE_URL}/orders/checkout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ userId, cartId, paymentMethod, address }),
      });
      if (!res.ok) throw new Error(await res.text());
      alert("✅ Đặt hàng thành công!");
      nav("/orders");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-gradient-to-br from-gray-800 via-gray-900 to-black p-8 rounded-2xl shadow-2xl text-white">
      <h1 className="text-3xl font-extrabold mb-6 text-center text-pink-400">
        🛍️ Thanh toán - Tường Luxury
      </h1>
      {error && <p className="text-red-500 mb-4 text-center">{error}</p>}

      <form onSubmit={submit} className="space-y-4">
        {["fullName", "phone", "street", "city", "province", "zipCode"].map((field) => (
          <input
            key={field}
            className="input w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 focus:outline-none focus:border-pink-400 placeholder-gray-400"
            name={field}
            placeholder={
              field === "fullName"
                ? "Họ tên người nhận"
                : field === "phone"
                ? "Số điện thoại"
                : field === "street"
                ? "Địa chỉ"
                : field === "city"
                ? "Thành phố"
                : field === "province"
                ? "Tỉnh / Thành"
                : "Mã bưu điện"
            }
            value={address[field as keyof typeof address]}
            onChange={handleChange}
            required={field === "fullName" || field === "phone" || field === "street"}
          />
        ))}

        <select
          className="input w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 focus:outline-none focus:border-pink-400"
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
        >
          <option value="COD">Thanh toán khi nhận hàng (COD)</option>
          <option value="BANK">Chuyển khoản ngân hàng</option>
        </select>

        <button
          type="submit"
          disabled={loading}
          className="btn w-full bg-pink-500 hover:bg-pink-600 font-bold py-2 px-4 rounded-xl shadow-lg transition-transform hover:scale-105 disabled:opacity-70"
        >
          {loading ? "⏳ Đang thanh toán..." : "💳 Thanh toán"}
        </button>
      </form>
    </div>
  );
}
