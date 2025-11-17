import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "../../components/cilent/Header";
import Footer from "../../components/cilent/Footer";
import { API_BASE_URL } from "../../config/api";
import { useLocation, useNavigate } from "react-router-dom";

interface Product {
  id: number;
  name: string;
  price: number;
  discountPrice?: number;
  stock?: number;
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

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [cart, setCart] = useState<Cart | null>(location.state?.cart || null);
  const buyNow = location.state?.buyNow || false;
  const flashProduct = location.state?.product || null;

  const [loading, setLoading] = useState(true);
  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    addressLine: "",
    city: "",
    district: "",
    ward: "",
    note: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("COD");

  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    if (!token || !userId) {
      alert("Bạn cần đăng nhập để thanh toán!");
      navigate("/client/login");
      return;
    }

    if (!buyNow && !cart) {
      (async () => {
        try {
          const res = await axios.get(`${API_BASE_URL}/carts/user/${userId}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setCart(res.data);
        } catch (err) {
          console.error("❌ Lỗi tải giỏ hàng:", err);
        } finally {
          setLoading(false);
        }
      })();
    } else {
      setLoading(false);
    }
  }, [token, userId]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleQuantityChange = (itemId: number, newQty: number) => {
    if (!cart) return;
    const updatedItems = cart.items.map((it) =>
      it.id === itemId
        ? { ...it, quantity: newQty, subtotal: newQty * it.product.price }
        : it
    );
    const newTotal = updatedItems.reduce((sum, it) => sum + it.subtotal, 0);
    setCart({ ...cart, items: updatedItems, total: newTotal });
  };

  const reduceStock = async (productId: number, quantity: number) => {
    try {
      await axios.put(
        `${API_BASE_URL}/products/${productId}/update-stock`,
        {},
        { params: { quantity }, headers: { Authorization: `Bearer ${token}` } }
      );
    } catch (err) {
      console.error("⚠️ Không thể trừ tồn kho cho sản phẩm ID:", productId, err);
    }
  };

  const handleCheckout = async () => {
    if (!userId || !token) return;
    if (!address.fullName || !address.phone || !address.addressLine) {
      alert("⚠️ Vui lòng nhập đầy đủ thông tin giao hàng!");
      return;
    }

    try {
      if (buyNow && flashProduct) {
        await axios.post(
          `${API_BASE_URL}/orders/buy-now`,
          { ...address, isDefault: true },
          {
            params: {
              userId: Number(userId),
              productId: flashProduct.id,
              quantity: 1,
              price: Number(flashProduct.discountPrice ?? flashProduct.price),
              paymentMethod,
            },
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        await reduceStock(flashProduct.id, 1);
        alert("✅ Đặt hàng thành công!");
        navigate("/client/orders");
      } else if (cart) {
        await axios.post(
          `${API_BASE_URL}/orders/checkout`,
          { ...address, isDefault: true },
          {
            params: {
              userId: Number(userId),
              cartId: cart.id,
              paymentMethod,
            },
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        for (const item of cart.items) {
          await reduceStock(item.product.id, item.quantity);
        }

        alert("✅ Đặt hàng thành công!");
        navigate("/client/orders");
      }
    } catch (err: any) {
      console.error("❌ Lỗi khi đặt hàng:", err.response || err);
      alert("❌ Không thể đặt hàng. Vui lòng thử lại!");
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500 text-lg">
        Đang tải thông tin...
      </div>
    );

  if (!buyNow && !cart)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Không tìm thấy giỏ hàng hoặc sản phẩm.
      </div>
    );

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50">
      <Header />
      <main className="container mx-auto px-6 pt-28 pb-16 flex flex-col md:flex-row gap-8">
        {/* 🏠 Địa chỉ */}
        <div className="flex-1 bg-white p-8 rounded-3xl shadow-xl">
          <h2 className="text-2xl font-extrabold mb-6 text-gray-800">
            🏠 Địa chỉ giao hàng
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.keys(address).map((key) =>
              key === "note" ? (
                <textarea
                  key={key}
                  name={key}
                  placeholder="Ghi chú (tuỳ chọn)"
                  onChange={handleInputChange}
                  className="border p-3 rounded-xl col-span-2 shadow-sm focus:ring-2 focus:ring-purple-400 transition"
                />
              ) : (
                <input
                  key={key}
                  name={key}
                  placeholder={key}
                  onChange={handleInputChange}
                  className="border p-3 rounded-xl shadow-sm focus:ring-2 focus:ring-purple-400 transition"
                />
              )
            )}
          </div>

          <h2 className="text-2xl font-extrabold mt-8 mb-4 text-gray-800">
            💳 Phương thức thanh toán
          </h2>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="border p-3 rounded-xl w-full shadow-sm focus:ring-2 focus:ring-purple-400 transition"
          >
            <option value="COD">Thanh toán khi nhận hàng (COD)</option>
            <option value="MOMO">Momo</option>
            <option value="ZALO">ZaloPay</option>
            <option value="CARD">Thẻ ngân hàng</option>
          </select>
        </div>

        {/* 🛍️ Đơn hàng */}
        <div className="w-full md:w-[40%] bg-white p-8 rounded-3xl shadow-xl">
          <h2 className="text-2xl font-extrabold mb-6 text-gray-800">🛍️ Đơn hàng</h2>
          <div className="space-y-4 max-h-[450px] overflow-y-auto">
            {buyNow && flashProduct ? (
              <div className="flex justify-between items-center border-b pb-3 gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={
                      flashProduct.img?.startsWith("http")
                        ? flashProduct.img
                        : `http://localhost:8080${flashProduct.img}`
                    }
                    alt={flashProduct.name}
                    className="w-16 h-16 object-cover rounded-xl border transform transition-transform duration-300 hover:scale-105"
                  />
                  <div>
                    <p className="text-gray-800 font-semibold">
                      {flashProduct.name}
                    </p>
                    <p className="text-gray-500 text-sm">
                      x1 ×{" "}
                      {(flashProduct.discountPrice ?? flashProduct.price).toLocaleString(
                        "vi-VN"
                      )}{" "}
                      ₫
                    </p>
                  </div>
                </div>
                <p className="font-bold text-pink-600">
                  {(flashProduct.discountPrice ?? flashProduct.price).toLocaleString(
                    "vi-VN"
                  )}{" "}
                  ₫
                </p>
              </div>
            ) : (
              cart?.items.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center border-b pb-3 gap-4"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <img
                      src={
                        item.product.img?.startsWith("http")
                          ? item.product.img
                          : `http://localhost:8080${item.product.img}`
                      }
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-xl border transform transition-transform duration-300 hover:scale-105"
                    />
                    <div>
                      <p className="text-gray-800 font-semibold">
                        {item.product.name}
                      </p>
                      <p className="text-gray-500 text-sm">
                        Giá: {item.product.price.toLocaleString("vi-VN")} ₫
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <input
                      type="number"
                      min={1}
                      value={item.quantity}
                      onChange={(e) =>
                        handleQuantityChange(item.id, Number(e.target.value))
                      }
                      className="w-16 text-center border rounded-xl shadow-sm"
                    />
                    <p className="text-pink-600 font-bold mt-1">
                      {item.subtotal.toLocaleString("vi-VN")} ₫
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="mt-6 border-t pt-4">
            <p className="flex justify-between text-lg font-bold">
              <span>Tổng cộng:</span>
              <span className="text-pink-600">
                {buyNow
                  ? (flashProduct.discountPrice ?? flashProduct.price).toLocaleString(
                      "vi-VN"
                    )
                  : cart?.total.toLocaleString("vi-VN")}{" "}
                ₫
              </span>
            </p>
          </div>

          <button
            onClick={handleCheckout}
            className="mt-6 w-full bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-400 text-white py-3 rounded-2xl font-bold shadow-lg hover:opacity-90 transition"
          >
            🛒 Đặt hàng ngay
          </button>

          <button
            onClick={() => navigate("/client/cart")}
            className="mt-3 w-full border-2 border-purple-600 text-purple-600 py-3 rounded-2xl font-bold hover:bg-purple-50 transition"
          >
            ← Quay lại giỏ hàng
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CheckoutPage;
