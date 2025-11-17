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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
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
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-slate-900 text-white p-6 rounded-lg">
      <h1 className="text-2xl font-bold mb-6 text-center">🧾 Thanh toán</h1>
      {error && <p className="text-red-500 mb-3">{error}</p>}

      <form onSubmit={submit} className="space-y-3">
        <input
          className="input w-full"
          name="fullName"
          placeholder="Họ tên người nhận"
          value={address.fullName}
          onChange={handleChange}
          required
        />
        <input
          className="input w-full"
          name="phone"
          placeholder="Số điện thoại"
          value={address.phone}
          onChange={handleChange}
          required
        />
        <input
          className="input w-full"
          name="street"
          placeholder="Địa chỉ"
          value={address.street}
          onChange={handleChange}
          required
        />
        <input
          className="input w-full"
          name="city"
          placeholder="Thành phố"
          value={address.city}
          onChange={handleChange}
        />
        <input
          className="input w-full"
          name="province"
          placeholder="Tỉnh / Thành"
          value={address.province}
          onChange={handleChange}
        />
        <input
          className="input w-full"
          name="zipCode"
          placeholder="Mã bưu điện"
          value={address.zipCode}
          onChange={handleChange}
        />

        <select
          className="input w-full"
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
        >
          <option value="COD">Thanh toán khi nhận hàng (COD)</option>
          <option value="BANK">Chuyển khoản ngân hàng</option>
        </select>

        <button className="btn btn-primary w-full">💳 Thanh toán</button>
      </form>
    </div>
  );
}
