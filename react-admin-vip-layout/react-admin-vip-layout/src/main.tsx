import React from "react";
import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import "./index.css";

/* =========================
   📦 ADMIN PAGES
   ========================= */
import AdminLogin from "./pages/admin/Login";
import Dashboard from "./pages/admin/Dashboard";
import Users from "./pages/admin/Users/Users";
import EditUser from "./pages/admin/Users/EditUser";
import UserDetail from "./pages/admin/Users/UserDetail";
import CategoryAdd from "./pages/admin/Category/CategoryAdd";
import CategoryEdit from "./pages/admin/Category/CategoryEdit";
import CategoryList from "./pages/admin/Category/CategoryList";
import CategoryDetail from "./pages/admin/Category/CategoryDetail";
import ProductList from "./pages/admin/Product/ProductList";
import ProductAdd from "./pages/admin/Product/ProductAdd";
import ProductEdit from "./pages/admin/Product/ProductEdit";
import ProductDetail from "./pages/admin/Product/ProductDetail";
import BannerList from "./pages/admin/Banner/BannerList";
import BannerAdd from "./pages/admin/Banner/BannerAdd";
import BannerEdit from "./pages/admin/Banner/BannerEdit";
import BannerDetail from "./pages/admin/Banner/BannerDetail";
import FlashSaleList from "./pages/admin/FlashSale/FlashSaleList";
import FlashSaleAdd from "./pages/admin/FlashSale/FlashSaleAdd";
import FlashSaleEdit from "./pages/admin/FlashSale/FlashSaleEdit";
import FlashSaleDetailAdmin from "./pages/admin/FlashSale/FlashSaleDetail";
import FlashSaleItemAdd from "./pages/admin/FlashSale/FlashSaleItemAdd";
import CartDetail from "./pages/admin/Cart/CartDetail";
import CartList from "./pages/admin/Cart/CartList";
import CartItemEdit from "./pages/admin/Cart/CartItemEdit";
import OrderList from "./pages/admin/Order/OrderList";
import OrderDetail from "./pages/admin/Order/OrderDetail";
import OrderStatusEdit from "./pages/admin/Order/OrderStatusEdit";
import Checkout from "./pages/admin/Order/Checkout";

/* =========================
   👥 CLIENT PAGES
   ========================= */
import ClientLogin from "./pages/client/Login";
import ClientRegister from "./pages/client/Register";
import Home from "./pages/client/Home";
import FlashSaleDetailClient from "./pages/client/FlashSaleDetail";
import ProductDetailCilent from "./pages/client/ProductDetail";
import CategoryProduct from "./pages/client/CategoryProduct";
import ProductListClient from "./pages/client/ProductListClient";
import FlashSaleListClient from "./pages/client/FlashSaleListClient";
import ContactPage from "./pages/client/ContactPage";
import CartPage from "./pages/client/CartPage";
import OrderPage from "./pages/client/OrderPage";
import OrderDetailPage from "./pages/client/OrderDetailPage";
import FlashSaleProductDetail from "./pages/client/FlashSaleProductDetail";
import CheckoutPage from "./pages/client/CheckoutPage"
/* =========================
   ⚙️ COMPONENTS
   ========================= */
import MainLayout from "./components/admin/MainLayout";

/* =========================
   🚀 ROUTER CONFIG
   ========================= */
const AppRouter = () => {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const isAdmin = !!token && role === "ADMIN";
  const isUser = !!token && role === "USER";

  const router = createBrowserRouter([
    /* 👥 CLIENT ROUTES */
    {
      path: "/client",
      children: [
        { path: "login", element: <ClientLogin /> },
        { path: "register", element: <ClientRegister /> },
        { path: "home", element: <Home /> },
        { path: "flashSale/:id", element: <FlashSaleDetailClient /> },
        { path: "product/:id", element: <ProductDetailCilent /> },
        { path: "category/:id", element: <CategoryProduct /> },
        { path: "products", element: <ProductListClient /> },
        { path: "flashSale", element: <FlashSaleListClient /> },
        { path: "contact", element: <ContactPage /> },
        { path: "cart", element: <CartPage /> },
        { path: "orders", element: <OrderPage /> },
        { path: "orders/:id", element: <OrderDetailPage /> },
        {
          path: "checkout",
          element: <CheckoutPage />,
        },
        {
          path: "flash-sale/product/:id",
          element: <FlashSaleProductDetail />,
        },



      ],
    },

    /* 🔐 ADMIN ROUTES */
    {
      path: "/admin",
      children: [
        { path: "login", element: <AdminLogin /> },
        {
          path: "",
          element: token ? (
            isAdmin ? (
              <MainLayout />
            ) : (
              <Navigate to="/client/home" replace />
            )
          ) : (
            <Navigate to="/admin/login" replace />
          ),
          children: [
            { path: "dashboard", element: <Dashboard /> },
            { path: "users", element: <Users /> },
            { path: "users/:id", element: <UserDetail /> },
            { path: "users/:id/edit", element: <EditUser /> },
            { path: "category", element: <CategoryList /> },
            { path: "category/add", element: <CategoryAdd /> },
            { path: "category/:id", element: <CategoryDetail /> },
            { path: "category/:id/edit", element: <CategoryEdit /> },
            { path: "products", element: <ProductList /> },
            { path: "products/add", element: <ProductAdd /> },
            { path: "products/:id", element: <ProductDetail /> },
            { path: "products/:id/edit", element: <ProductEdit /> },
            { path: "banners", element: <BannerList /> },
            { path: "banners/add", element: <BannerAdd /> },
            { path: "banners/:id", element: <BannerDetail /> },
            { path: "banners/:id/edit", element: <BannerEdit /> },
            { path: "flash-sales", element: <FlashSaleList /> },
            { path: "flash-sales/add", element: <FlashSaleAdd /> },
            { path: "flash-sales/:id", element: <FlashSaleDetailAdmin /> },
            { path: "flash-sales/:id/edit", element: <FlashSaleEdit /> },
            {
              path: "flash-sales/:id/items/add",
              element: <FlashSaleItemAdd />,
            },
            { path: "carts", element: <CartList /> },
            { path: "carts/:id", element: <CartDetail /> },
            { path: "cart-items/:id/edit", element: <CartItemEdit /> },
            { path: "orders", element: <OrderList /> },
            { path: "orders/:id", element: <OrderDetail /> },
            { path: "orders/:id/edit", element: <OrderStatusEdit /> },
            { path: "checkout", element: <Checkout /> },
          ],
        },
        // ⚡ Thêm dòng này ở cuối
        { path: "", element: <Navigate to="/admin/login" replace /> },
      ],
    },

    /* 🧭 ROOT LOGIC */
    {
      path: "/",
      element: !token ? (
        <Navigate to="/client/login" replace />
      ) : isAdmin ? (
        <Navigate to="/admin/dashboard" replace />
      ) : (
        <Navigate to="/client/home" replace />
      ),
    },

    /* 🔁 Fallback */
    { path: "*", element: <Navigate to="/" replace /> },
  ]);

  return <RouterProvider router={router} />;
};

/* =========================
   🧩 RENDER APP
   ========================= */
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AppRouter />
  </React.StrictMode>
);
