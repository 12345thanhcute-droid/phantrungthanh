import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import Header from "../../components/cilent/Header";
import Footer from "../../components/cilent/Footer";
import { API_BASE_URL } from "../../config/api";
import { useNavigate } from "react-router-dom";
interface Product {
  id: number;
  name: string;
  price: number;
  img?: string;
}

interface CartItem {
  id: number;
  quantity: number;
  subtotal: number;
  product: Product;
}

interface Cart {
  id: number;
  total: number;
  items: CartItem[];
}

const CartPage: React.FC = () => {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updating, setUpdating] = useState(false);

  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();
  // 🖼️ Xử lý ảnh
  const getImageUrl = (p: Product): string => {
    if (!p.img) return "/no-image.png";
    return p.img.startsWith("http") ? p.img : `http://localhost:8080${p.img}`;
  };

  // ✅ Lấy giỏ hàng theo userId
  const fetchCart = async () => {
    if (!token || !userId) {
      setError("Bạn cần đăng nhập để xem giỏ hàng.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const res = await axios.get(`${API_BASE_URL}/carts/user/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data: Cart = res.data;
      const fixedItems = (data.items || []).map((i) => ({
        ...i,
        quantity: Number(i.quantity ?? 0),
        subtotal: Number(i.subtotal ?? 0),
      }));
      const computedTotal =
        data.total && data.total > 0
          ? data.total
          : fixedItems.reduce((sum, i) => sum + i.subtotal, 0);

      setCart({ ...data, items: fixedItems, total: computedTotal });
      setError(null);
    } catch (err: any) {
      console.error("❌ Lỗi tải giỏ hàng:", err);
      setError("Không thể tải giỏ hàng. Vui lòng thử lại sau.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // 🔢 Cập nhật số lượng
  const updateQuantity = async (itemId: number, newQty: number) => {
    if (!token || !cart) return;
    if (newQty < 1) return removeItem(itemId);

    try {
      setUpdating(true);
      // ✅ gửi như Postman (dùng params, không gửi JSON body)
      await axios.put(`${API_BASE_URL}/cart-items/${itemId}`, null, {
        params: { quantity: newQty },
        headers: { Authorization: `Bearer ${token}` },
      });

      const updatedItems = cart.items.map((item) =>
        item.id === itemId
          ? { ...item, quantity: newQty, subtotal: newQty * item.product.price }
          : item
      );
      const updatedTotal = updatedItems.reduce((sum, i) => sum + i.subtotal, 0);
      setCart({ ...cart, items: updatedItems, total: updatedTotal });
    } catch (err: any) {
      console.error("❌ Lỗi cập nhật số lượng:", err);
      alert("Không thể cập nhật số lượng sản phẩm. Vui lòng thử lại.");
    } finally {
      setUpdating(false);
    }
  };

  // ❌ Xóa 1 sản phẩm
  const removeItem = async (itemId: number) => {
    if (!token || !cart) return;
    try {
      setUpdating(true);
      await axios.delete(`${API_BASE_URL}/cart-items/${itemId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const updatedItems = cart.items.filter((i) => i.id !== itemId);
      const updatedTotal = updatedItems.reduce((sum, i) => sum + i.subtotal, 0);
      setCart({ ...cart, items: updatedItems, total: updatedTotal });
    } catch (err) {
      console.error("❌ Lỗi xóa sản phẩm:", err);
      alert("Không thể xóa sản phẩm khỏi giỏ hàng.");
    } finally {
      setUpdating(false);
    }
  };

  // 🧹 Xóa toàn bộ giỏ hàng
  const clearCart = async () => {
    if (!token || !cart) return;
    if (!window.confirm("Bạn có chắc muốn xóa toàn bộ sản phẩm không?")) return;

    try {
      setUpdating(true);
      await axios.delete(`${API_BASE_URL}/carts/${cart.id}/clear`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCart({ ...cart, items: [], total: 0 });
    } catch (err) {
      console.error("❌ Lỗi xóa giỏ hàng:", err);
      alert("Không thể xóa giỏ hàng.");
    } finally {
      setUpdating(false);
    }
  };

  // 🌀 Loading
  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500 text-lg">
        Đang tải giỏ hàng...
      </div>
    );

  // ❌ Lỗi
  if (error)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <p className="text-red-600 font-medium mb-4">{error}</p>
        <a
          href="/client/login"
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:opacity-90 transition"
        >
          🔑 Đăng nhập ngay
        </a>
      </div>
    );

  // 🛍️ Giao diện chính
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-white via-slate-50 to-indigo-50">
      <Header />
      <main className="container mx-auto px-6 pt-28 pb-16 flex-grow">
        <motion.h1
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-gray-800 mb-8 tracking-tight flex items-center gap-2"
        >
          🛒 Giỏ hàng của bạn
        </motion.h1>

        {cart.items.length === 0 ? (
          <div className="text-center text-gray-500 bg-white rounded-2xl p-10 shadow-md">
            Giỏ hàng của bạn đang trống. Hãy chọn thêm sản phẩm yêu thích nhé!
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-xl p-6 md:p-8"
          >
            <div className="flex justify-between mb-4">
              <p className="text-sm text-gray-500">
                {updating ? "⏳ Đang cập nhật..." : ""}
              </p>
              <button
                onClick={clearCart}
                className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition"
              >
                🗑️ Xóa toàn bộ
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse">
                <thead>
                  <tr className="bg-gradient-to-r from-pink-500 to-indigo-500 text-white">
                    <th className="p-3 text-left rounded-tl-lg">Sản phẩm</th>
                    <th className="p-3 text-center">Giá</th>
                    <th className="p-3 text-center">Số lượng</th>
                    <th className="p-3 text-center">Tạm tính</th>
                    <th className="p-3 rounded-tr-lg"></th>
                  </tr>
                </thead>
                <tbody>
                  {cart.items.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b hover:bg-slate-50 transition"
                    >
                      <td className="p-3 flex items-center gap-4">
                        <img
                          src={getImageUrl(item.product)}
                          alt={item.product.name}
                          className="w-20 h-20 object-cover rounded-lg border shadow-sm"
                        />
                        <div>
                          <p className="font-semibold text-gray-800">
                            {item.product.name}
                          </p>
                        </div>
                      </td>
                      <td className="text-center text-gray-700 font-medium">
                        {item.product.price.toLocaleString("vi-VN")} ₫
                      </td>
                      <td className="text-center">
                        <div className="flex justify-center items-center gap-2">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                          >
                            -
                          </button>
                          <span className="font-medium text-gray-800">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td className="text-center font-semibold text-pink-600">
                        {item.subtotal.toLocaleString("vi-VN")} ₫
                      </td>
                      <td className="text-center">
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-red-500 hover:text-red-700 font-medium transition"
                        >
                          Xóa
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center mt-10 gap-4 border-t pt-6">
              <div className="text-gray-500 text-sm italic">
                * Giá đã bao gồm thuế VAT
              </div>

              <div className="text-right">
                <p className="text-gray-600">Tổng cộng:</p>
                <p className="text-4xl font-extrabold text-indigo-600 drop-shadow-sm">
                  {cart.total.toLocaleString("vi-VN")} ₫
                </p>
                <button
                  onClick={() =>
                    navigate("/client/checkout", { state: { cart } })
                  }
                  className="mt-5 bg-gradient-to-r from-indigo-600 to-pink-500 text-white px-10 py-3 rounded-xl font-semibold hover:opacity-90 transition transform hover:scale-[1.02]"
                >
                  Thanh toán ngay 💳
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default CartPage;
