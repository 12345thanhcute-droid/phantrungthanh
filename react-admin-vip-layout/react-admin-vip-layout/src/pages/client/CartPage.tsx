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

  const getImageUrl = (p: Product): string => {
    if (!p.img) return "/no-image.png";
    return p.img.startsWith("http") ? p.img : `http://localhost:8080${p.img}`;
  };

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

  const updateQuantity = async (itemId: number, newQty: number) => {
    if (!token || !cart) return;
    if (newQty < 1) return removeItem(itemId);
    try {
      setUpdating(true);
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

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-yellow-400 text-lg font-semibold bg-gray-900">
        Đang tải giỏ hàng...
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 bg-gray-900 text-yellow-400">
        <p className="font-bold mb-4">{error}</p>
        <a
          href="/client/login"
          className="bg-yellow-400 text-gray-900 px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition"
        >
          🔑 Đăng nhập ngay
        </a>
      </div>
    );

  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      <Header />
      <main className="container mx-auto px-6 pt-28 pb-16 flex-grow">
        <motion.h1
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-extrabold text-yellow-400 mb-8 tracking-tight flex items-center gap-2"
        >
          🛒 Giỏ hàng Tường Luxury
        </motion.h1>

        {cart.items.length === 0 ? (
          <div className="text-center text-gray-300 bg-gray-800 rounded-2xl p-10 shadow-md border border-yellow-400">
            Giỏ hàng của bạn đang trống. Hãy chọn thêm sản phẩm yêu thích nhé!
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gray-800 rounded-2xl shadow-xl p-6 md:p-8 border border-yellow-400"
          >
            <div className="flex justify-between mb-4">
              <p className="text-sm text-gray-400">{updating ? "⏳ Đang cập nhật..." : ""}</p>
              <button
                onClick={clearCart}
                className="flex items-center gap-2 text-gray-300 hover:text-red-500 transition"
              >
                🗑️ Xóa toàn bộ
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse">
                <thead>
                  <tr className="bg-gradient-to-r from-yellow-400 via-pink-500 to-indigo-500 text-gray-900">
                    <th className="p-3 text-left rounded-tl-lg">Sản phẩm</th>
                    <th className="p-3 text-center">Giá</th>
                    <th className="p-3 text-center">Số lượng</th>
                    <th className="p-3 text-center">Tạm tính</th>
                    <th className="p-3 rounded-tr-lg"></th>
                  </tr>
                </thead>
                <tbody>
                  {cart.items.map((item) => (
                    <tr key={item.id} className="border-b border-gray-700 hover:bg-gray-700 transition">
                      <td className="p-3 flex items-center gap-4">
                        <img
                          src={getImageUrl(item.product)}
                          alt={item.product.name}
                          className="w-20 h-20 object-cover rounded-lg border shadow-sm"
                        />
                        <div>
                          <p className="font-semibold text-yellow-400">{item.product.name}</p>
                        </div>
                      </td>
                      <td className="text-center text-gray-300 font-medium">
                        {item.product.price.toLocaleString("vi-VN")} ₫
                      </td>
                      <td className="text-center">
                        <div className="flex justify-center items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="px-2 py-1 bg-gray-700 rounded-full shadow hover:bg-gray-600"
                          >
                            -
                          </button>
                          <span className="font-medium text-gray-300">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="px-2 py-1 bg-gray-700 rounded-full shadow hover:bg-gray-600"
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td className="text-center font-semibold text-yellow-400">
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

            <div className="flex flex-col md:flex-row justify-between items-center mt-10 gap-4 border-t border-gray-700 pt-6">
              <div className="text-gray-400 text-sm italic">* Giá đã bao gồm thuế VAT</div>
              <div className="text-right">
                <p className="text-gray-300">Tổng cộng:</p>
                <p className="text-4xl font-extrabold text-yellow-400 drop-shadow-lg">
                  {cart.total.toLocaleString("vi-VN")} ₫
                </p>
                <button
                  onClick={() => navigate("/client/checkout", { state: { cart } })}
                  className="mt-5 bg-gradient-to-r from-yellow-400 to-pink-500 text-gray-900 px-10 py-3 rounded-xl font-semibold hover:opacity-90 transition transform hover:scale-[1.03]"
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
