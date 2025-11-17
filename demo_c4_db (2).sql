-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Máy chủ: localhost:3306
-- Thời gian đã tạo: Th10 12, 2025 lúc 05:05 PM
-- Phiên bản máy phục vụ: 8.4.3
-- Phiên bản PHP: 8.3.16

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `demo_c4_db`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `banners`
--

CREATE TABLE `banners` (
  `id` int NOT NULL,
  `active` bit(1) NOT NULL,
  `image_url` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `link` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `title` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `banners`
--

INSERT INTO `banners` (`id`, `active`, `image_url`, `link`, `title`) VALUES
(2, b'0', '/uploads/banners/f4e118b7-1ab8-4274-ba26-b2cb83efb158_134008547142019796.jpg', 'sdfasdasdfasdf5', 'taola1235'),
(3, b'0', '/uploads/banners/f4e118b7-1ab8-4274-ba26-b2cb83efb158_134008547142019796.jpg', 'https://example.com/b3', 'Banner 3'),
(4, b'1', '/uploads/banners/f4e118b7-1ab8-4274-ba26-b2cb83efb158_134008547142019796.jpg', 'https://example.com/b4', 'Banner 4'),
(5, b'1', '/uploads/banners/f4e118b7-1ab8-4274-ba26-b2cb83efb158_134008547142019796.jpg', 'https://example.com/b5', 'Banner 5'),
(6, b'0', '/uploads/banners/f4e118b7-1ab8-4274-ba26-b2cb83efb158_134008547142019796.jpg', 'https://example.com/b6', 'Banner 6'),
(7, b'1', '/uploads/banners/f4e118b7-1ab8-4274-ba26-b2cb83efb158_134008547142019796.jpg', 'https://example.com/b7', 'Banner 7'),
(8, b'1', '/uploads/banners/f4e118b7-1ab8-4274-ba26-b2cb83efb158_134008547142019796.jpg', 'https://example.com/b8', 'Banner 8'),
(9, b'0', '/uploads/banners/f4e118b7-1ab8-4274-ba26-b2cb83efb158_134008547142019796.jpg', 'https://example.com/b9', 'Banner 9'),
(10, b'1', '/uploads/banners/f4e118b7-1ab8-4274-ba26-b2cb83efb158_134008547142019796.jpg', 'https://example.com/b10', 'Banner 10'),
(12, b'1', '/uploads/banners/0a70bd58-db74-43ad-b210-aa1d1c21fae6_134003261709069325.jpg', 'adfgdsg', 'tesst');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `carts`
--

CREATE TABLE `carts` (
  `id` int NOT NULL,
  `total` double DEFAULT NULL,
  `user_id` bigint DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `carts`
--

INSERT INTO `carts` (`id`, `total`, `user_id`) VALUES
(3, 300000, 1),
(5, 0, 5),
(6, 0, 6),
(7, 0, 7),
(8, 0, 8),
(9, 0, 9),
(10, 0, 10),
(11, 0, 11),
(12, 0, 12),
(15, 0, 15);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `cart_items`
--

CREATE TABLE `cart_items` (
  `id` int NOT NULL,
  `quantity` int DEFAULT NULL,
  `subtotal` double DEFAULT NULL,
  `cart_id` int DEFAULT NULL,
  `product_id` int DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `categories`
--

CREATE TABLE `categories` (
  `id` int NOT NULL,
  `description` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `categories`
--

INSERT INTO `categories` (`id`, `description`, `name`) VALUES
(1, '12123sdfg', 'tesst'),
(2, 'Mô tả danh mục 2', 'Category 2'),
(3, 'Mô tả danh mục 3', 'Category 3'),
(4, 'Mô tả danh mục 4', 'Category 4'),
(5, 'Mô tả danh mục 5', 'Category 5'),
(6, 'Mô tả danh mục 6', 'Category 6'),
(7, 'Mô tả danh mục 7', 'Category 7'),
(8, 'Mô tả danh mục 8', 'Category 8'),
(9, 'Mô tả danh mục 9', 'Category 9'),
(10, 'Mô tả danh mục 10', 'Category 10');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `flash_sales`
--

CREATE TABLE `flash_sales` (
  `id` int NOT NULL,
  `active` bit(1) NOT NULL,
  `end_time` datetime(6) DEFAULT NULL,
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `start_time` datetime(6) DEFAULT NULL,
  `title` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `flash_sales`
--

INSERT INTO `flash_sales` (`id`, `active`, `end_time`, `name`, `start_time`, `title`) VALUES
(1, b'0', '2025-11-22 14:25:00.000000', 'test123', '2025-11-06 14:25:00.000000', 'test123'),
(2, b'1', '2025-11-12 23:59:00.000000', 'FS-002', '2025-11-02 00:00:00.000000', 'Flash Sale 2'),
(3, b'0', '2025-11-13 23:59:00.000000', 'FS-003', '2025-11-03 00:00:00.000000', 'Flash Sale 3'),
(4, b'1', '2025-11-14 23:59:00.000000', 'FS-004', '2025-11-04 00:00:00.000000', 'Flash Sale 4'),
(5, b'1', '2025-11-15 23:59:00.000000', 'FS-005', '2025-11-05 00:00:00.000000', 'Flash Sale 5'),
(6, b'0', '2025-11-16 23:59:00.000000', 'FS-006', '2025-11-06 00:00:00.000000', 'Flash Sale 6'),
(7, b'1', '2025-11-17 23:59:00.000000', 'FS-007', '2025-11-07 00:00:00.000000', 'Flash Sale 7'),
(8, b'1', '2025-11-18 23:59:00.000000', 'FS-008', '2025-11-08 00:00:00.000000', 'Flash Sale 8'),
(9, b'0', '2025-11-19 23:59:00.000000', 'FS-009', '2025-11-09 00:00:00.000000', 'Flash Sale 9'),
(10, b'1', '2025-11-20 23:59:00.000000', 'FS-010', '2025-11-10 00:00:00.000000', 'Flash Sale 10');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `flash_sale_items`
--

CREATE TABLE `flash_sale_items` (
  `id` int NOT NULL,
  `discount_percent` double NOT NULL,
  `quantity` int NOT NULL,
  `flash_sale_id` int NOT NULL,
  `product_id` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `flash_sale_items`
--

INSERT INTO `flash_sale_items` (`id`, `discount_percent`, `quantity`, `flash_sale_id`, `product_id`) VALUES
(3, 20, 35, 3, 3),
(4, 25, 30, 4, 4),
(5, 30, 25, 5, 5),
(6, 12, 45, 6, 6),
(7, 18, 20, 7, 7),
(8, 22, 15, 8, 8),
(9, 28, 12, 9, 9),
(10, 35, 10, 10, 10),
(11, 1, 1, 2, 6),
(13, 50, 19, 2, 3);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `orders`
--

CREATE TABLE `orders` (
  `id` int NOT NULL,
  `created_at` datetime(6) DEFAULT NULL,
  `status` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `total` double DEFAULT NULL,
  `user_id` bigint DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `orders`
--

INSERT INTO `orders` (`id`, `created_at`, `status`, `total`, `user_id`) VALUES
(34, '2025-11-12 23:56:06.739435', 'PENDING', 120000, 15),
(35, '2025-11-12 23:57:12.963671', 'PENDING', 792, 15),
(36, '2025-11-13 00:03:13.686948', 'PENDING', 132, 15),
(37, '2025-11-13 00:04:04.663725', 'PENDING', 1200000, 15),
(38, '2025-11-13 00:04:52.564001', 'PENDING', 131250, 15);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `order_items`
--

CREATE TABLE `order_items` (
  `id` int NOT NULL,
  `price` double DEFAULT NULL,
  `quantity` int DEFAULT NULL,
  `order_id` int DEFAULT NULL,
  `product_id` int DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `order_items`
--

INSERT INTO `order_items` (`id`, `price`, `quantity`, `order_id`, `product_id`) VALUES
(35, 120000, 1, 34, 2),
(36, 132, 6, 35, 11),
(37, 132, 1, 36, 11),
(38, 120000, 10, 37, 2),
(39, 131250, 1, 38, 4);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `payments`
--

CREATE TABLE `payments` (
  `id` int NOT NULL,
  `amount` double DEFAULT NULL,
  `payment_date` datetime(6) DEFAULT NULL,
  `payment_method` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `status` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `order_id` int DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `payments`
--

INSERT INTO `payments` (`id`, `amount`, `payment_date`, `payment_method`, `status`, `order_id`) VALUES
(34, 120000, '2025-11-12 23:56:06.784114', 'COD', 'PENDING', 34),
(35, 792, '2025-11-12 23:57:12.971170', 'COD', 'PENDING', 35),
(36, 132, '2025-11-13 00:03:13.806284', 'COD', 'PENDING', 36),
(37, 1200000, '2025-11-13 00:04:04.669639', 'COD', 'PENDING', 37),
(38, 131250, '2025-11-13 00:04:52.572237', 'COD', 'PENDING', 38);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `products`
--

CREATE TABLE `products` (
  `id` int NOT NULL,
  `description` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `img` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `price` double NOT NULL,
  `quantity` int NOT NULL,
  `category_id` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `products`
--

INSERT INTO `products` (`id`, `description`, `img`, `name`, `price`, `quantity`, `category_id`) VALUES
(2, 'Mô tả SP 2', '/uploads/products/42a2aed4-58aa-4dea-8c74-21e98886143a_134008547142019796.jpg', 'Product 2', 120000, 60, 2),
(3, 'Mô tả SP 3', '/uploads/products/42a2aed4-58aa-4dea-8c74-21e98886143a_134008547142019796.jpg', 'Product 3', 150000, 80, 2),
(4, 'Mô tả SP 4', '/uploads/products/42a2aed4-58aa-4dea-8c74-21e98886143a_134008547142019796.jpg', 'Product 4', 175000, 69, 4),
(5, 'Mô tả SP 5', '/uploads/products/42a2aed4-58aa-4dea-8c74-21e98886143a_134008547142019796.jpg', 'Product 5', 200000, 60, 5),
(6, 'Mô tả SP 6', '/uploads/products/42a2aed4-58aa-4dea-8c74-21e98886143a_134008547142019796.jpg', 'Product 6', 225000, 50, 6),
(7, 'Mô tả SP 7', '/uploads/products/42a2aed4-58aa-4dea-8c74-21e98886143a_134008547142019796.jpg', 'Product 7', 250000, 40, 7),
(8, 'Mô tả SP 8', '/uploads/products/42a2aed4-58aa-4dea-8c74-21e98886143a_134008547142019796.jpg', 'Product 8', 275000, 30, 8),
(9, 'Mô tả SP 9', '/uploads/products/42a2aed4-58aa-4dea-8c74-21e98886143a_134008547142019796.jpg', 'Product 9', 300000, 20, 9),
(10, 'Mô tả SP 10', '/uploads/products/42a2aed4-58aa-4dea-8c74-21e98886143a_134008547142019796.jpg', 'Product 10', 325000, 10, 10),
(11, 'sdfgsdfg', '/uploads/products/9d5413d6-db20-4947-b9b2-4026dcf05d25_ecommerce_erd_detailed.png', 'adsfgasdgfds', 132, 1233, 8);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `shipping_addresses`
--

CREATE TABLE `shipping_addresses` (
  `id` int NOT NULL,
  `address_line` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `city` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` datetime(6) DEFAULT NULL,
  `district` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `full_name` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_default` bit(1) DEFAULT NULL,
  `note` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `phone` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ward` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `order_id` int DEFAULT NULL,
  `user_id` bigint DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `shipping_addresses`
--

INSERT INTO `shipping_addresses` (`id`, `address_line`, `city`, `created_at`, `district`, `full_name`, `is_default`, `note`, `phone`, `ward`, `order_id`, `user_id`) VALUES
(26, '11/2 duong so 20', 'hcm', '2025-11-12 23:56:06.788895', 'gv', 'nguyen dinh kiet', b'1', 'fasdfadfasdf', '0865482131', '6', 34, 15),
(27, '11/2 duong so 20', 'hcm', '2025-11-12 23:57:12.973333', 'gv', 'nguyen dinh kiet', b'1', 'ưqeqwe', '0865482131', '6', 35, 15),
(28, '11/2 duong so 20', 'hcm', '2025-11-13 00:03:13.814449', 'gv', 'nguyen dinh kiet', b'1', 'ádasd', '0865482131', '6', 36, 15),
(29, '11/2 duong so 20', 'hcm', '2025-11-13 00:04:04.671460', 'gv', 'nguyen dinh kiet', b'1', '23213123', '0865482131', '6', 37, 15),
(30, '11/2 duong so 20', 'hcm', '2025-11-13 00:04:52.579027', 'gv', 'nguyen dinh kiet', b'1', 'ưeqweqw', '0865482131', '6', 38, 15);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `users`
--

CREATE TABLE `users` (
  `id` bigint NOT NULL,
  `password` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('ADMIN','USER') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `username` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `users`
--

INSERT INTO `users` (`id`, `password`, `role`, `username`, `email`) VALUES
(1, '$2a$10$N7AlVYzvEQHkmPOdANCY5eRovDhyjpEObGNFegbv1SwAJJ5lXdSbe', 'ADMIN', 'ndk1', ''),
(5, '$2a$10$hash05', 'USER', 'user05', ''),
(6, '$2a$10$hash06', 'USER', 'user06', ''),
(7, '$2a$10$hash07', 'USER', 'user07', ''),
(8, '$2a$10$hash08', 'USER', 'user08', ''),
(9, '$2a$10$hash09', 'USER', 'user09', ''),
(10, '$2a$10$hash10', 'USER', 'user10', ''),
(11, '$2a$10$6JwFKWa8JPgHp3o7qw9JQuXldh0Ld10nbZ9NosBBwp9brm7.it8x2', 'USER', 'kietttc1209', 'nguyendinhkiet12092005@gmail.com'),
(12, '$2a$10$i3RGu1emOCNM4iaNIvSx3.GPDoxD.HK0k1Bo7y5IK/wS1W.QKN0cq', 'USER', 'kietttc12092', 'nguyen2dinhkiet12092005@gmail.com'),
(15, '$2a$10$kFKM8LJjIYVjZSMRk7zWB.BHFgZGdPnfzqRi/60gLqs3RrVbSdMRG', 'USER', 'kietttc', 'Tinhhdash007@gmail.com');

--
-- Chỉ mục cho các bảng đã đổ
--

--
-- Chỉ mục cho bảng `banners`
--
ALTER TABLE `banners`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UKnvv4iifuee3r4dcmxtfpmmfjc` (`title`);

--
-- Chỉ mục cho bảng `carts`
--
ALTER TABLE `carts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FKb5o626f86h46m4s7ms6ginnop` (`user_id`);

--
-- Chỉ mục cho bảng `cart_items`
--
ALTER TABLE `cart_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FKpcttvuq4mxppo8sxggjtn5i2c` (`cart_id`),
  ADD KEY `FK1re40cjegsfvw58xrkdp6bac6` (`product_id`);

--
-- Chỉ mục cho bảng `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UKt8o6pivur7nn124jehx7cygw5` (`name`);

--
-- Chỉ mục cho bảng `flash_sales`
--
ALTER TABLE `flash_sales`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UK5ckrpgtijwotl1ndqksefs8hv` (`name`);

--
-- Chỉ mục cho bảng `flash_sale_items`
--
ALTER TABLE `flash_sale_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FKmr5agn0eu29xqqog30yspa3e3` (`flash_sale_id`),
  ADD KEY `FK5p9e16gsvvhlc28cjyvju7m99` (`product_id`);

--
-- Chỉ mục cho bảng `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FK32ql8ubntj5uh44ph9659tiih` (`user_id`);

--
-- Chỉ mục cho bảng `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FKbioxgbv59vetrxe0ejfubep1w` (`order_id`),
  ADD KEY `FKocimc7dtr037rh4ls4l95nlfi` (`product_id`);

--
-- Chỉ mục cho bảng `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UK8vo36cen604as7etdfwmyjsxt` (`order_id`);

--
-- Chỉ mục cho bảng `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UKo61fmio5yukmmiqgnxf8pnavn` (`name`),
  ADD KEY `FKog2rp4qthbtt2lfyhfo32lsw9` (`category_id`);

--
-- Chỉ mục cho bảng `shipping_addresses`
--
ALTER TABLE `shipping_addresses`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UK42cpkgt3q9uy8oh44iu5trwig` (`order_id`),
  ADD KEY `FK6bp1apvusb3gj4170h4pesd3h` (`user_id`);

--
-- Chỉ mục cho bảng `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UKr43af9ap4edm43mmtq01oddj6` (`username`);

--
-- AUTO_INCREMENT cho các bảng đã đổ
--

--
-- AUTO_INCREMENT cho bảng `banners`
--
ALTER TABLE `banners`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT cho bảng `carts`
--
ALTER TABLE `carts`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT cho bảng `cart_items`
--
ALTER TABLE `cart_items`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT cho bảng `categories`
--
ALTER TABLE `categories`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT cho bảng `flash_sales`
--
ALTER TABLE `flash_sales`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT cho bảng `flash_sale_items`
--
ALTER TABLE `flash_sale_items`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT cho bảng `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=39;

--
-- AUTO_INCREMENT cho bảng `order_items`
--
ALTER TABLE `order_items`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=40;

--
-- AUTO_INCREMENT cho bảng `payments`
--
ALTER TABLE `payments`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=39;

--
-- AUTO_INCREMENT cho bảng `products`
--
ALTER TABLE `products`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT cho bảng `shipping_addresses`
--
ALTER TABLE `shipping_addresses`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=31;

--
-- AUTO_INCREMENT cho bảng `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- Ràng buộc đối với các bảng kết xuất
--

--
-- Ràng buộc cho bảng `carts`
--
ALTER TABLE `carts`
  ADD CONSTRAINT `FKb5o626f86h46m4s7ms6ginnop` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Ràng buộc cho bảng `cart_items`
--
ALTER TABLE `cart_items`
  ADD CONSTRAINT `FK1re40cjegsfvw58xrkdp6bac6` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`),
  ADD CONSTRAINT `FKpcttvuq4mxppo8sxggjtn5i2c` FOREIGN KEY (`cart_id`) REFERENCES `carts` (`id`);

--
-- Ràng buộc cho bảng `flash_sale_items`
--
ALTER TABLE `flash_sale_items`
  ADD CONSTRAINT `FK5p9e16gsvvhlc28cjyvju7m99` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`),
  ADD CONSTRAINT `FKmr5agn0eu29xqqog30yspa3e3` FOREIGN KEY (`flash_sale_id`) REFERENCES `flash_sales` (`id`);

--
-- Ràng buộc cho bảng `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `FK32ql8ubntj5uh44ph9659tiih` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Ràng buộc cho bảng `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `FKbioxgbv59vetrxe0ejfubep1w` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`),
  ADD CONSTRAINT `FKocimc7dtr037rh4ls4l95nlfi` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`);

--
-- Ràng buộc cho bảng `payments`
--
ALTER TABLE `payments`
  ADD CONSTRAINT `FK81gagumt0r8y3rmudcgpbk42l` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`);

--
-- Ràng buộc cho bảng `products`
--
ALTER TABLE `products`
  ADD CONSTRAINT `FKog2rp4qthbtt2lfyhfo32lsw9` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`);

--
-- Ràng buộc cho bảng `shipping_addresses`
--
ALTER TABLE `shipping_addresses`
  ADD CONSTRAINT `FK6bp1apvusb3gj4170h4pesd3h` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `FK6ee1a9nvql4cadal6fyyg3pb6` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
