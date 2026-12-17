-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1
-- Thời gian đã tạo: Th12 15, 2026 lúc 06:42 PM
-- Phiên bản máy phục vụ: 10.4.32-MariaDB
-- Phiên bản PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `nova_tech`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `orders`
--

CREATE TABLE `orders` (
  `id` int(10) UNSIGNED NOT NULL,
  `user_id` int(10) UNSIGNED NOT NULL,
  `request_key` char(36) NOT NULL,
  `recipient` varchar(100) NOT NULL,
  `phone` varchar(24) NOT NULL,
  `address` varchar(255) NOT NULL,
  `subtotal` bigint(20) UNSIGNED NOT NULL,
  `shipping` int(10) UNSIGNED NOT NULL,
  `total` bigint(20) UNSIGNED NOT NULL,
  `status` enum('pending','confirmed','shipping','completed','cancelled') NOT NULL DEFAULT 'pending',
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `completed_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `orders`
--

INSERT INTO `orders` (`id`, `user_id`, `request_key`, `recipient`, `phone`, `address`, `subtotal`, `shipping`, `total`, `status`, `created_at`, `completed_at`) VALUES
(1, 3, '00000001-0000-4000-8000-000000000001', 'Trần Thu Hà', '0912345101', 'Số 18 Hoàng Quốc Việt, Cầu Giấy, Hà Nội', 26990000, 0, 26990000, 'completed', '2026-12-02 09:15:00', '2026-12-02 16:30:00'),
(2, 1, '00000002-0000-4000-8000-000000000002', 'Nguyễn Minh Khôi', '0987654321', 'Số 45 Nguyễn Trãi, Thanh Xuân, Hà Nội', 6990000, 0, 6990000, 'completed', '2026-12-02 14:20:00', '2026-12-02 18:10:00'),
(3, 3, '00000003-0000-4000-8000-000000000003', 'Trần Thu Hà', '0912345101', 'Số 18 Hoàng Quốc Việt, Cầu Giấy, Hà Nội', 890000, 30000, 920000, 'completed', '2026-12-02 17:05:00', '2026-12-03 10:15:00'),
(4, 4, '00000004-0000-4000-8000-000000000004', 'Lê Hoàng Nam', '0904567202', 'Tòa nhà Lotte Center, Ba Đình, Hà Nội', 23490000, 0, 23490000, 'completed', '2026-12-03 08:45:00', '2026-12-03 15:20:00'),
(5, 1, '00000005-0000-4000-8000-000000000005', 'Nguyễn Minh Khôi', '0987654321', 'Số 45 Nguyễn Trãi, Thanh Xuân, Hà Nội', 5490000, 0, 5490000, 'completed', '2026-12-03 13:10:00', '2026-12-03 19:00:00'),
(6, 4, '00000006-0000-4000-8000-000000000006', 'Lê Hoàng Nam', '0904567202', 'Tòa nhà Lotte Center, Ba Đình, Hà Nội', 650000, 30000, 680000, 'cancelled', '2026-12-03 20:15:00', NULL),
(7, 5, '00000007-0000-4000-8000-000000000007', 'Phạm Ngọc Anh', '0978123303', 'Số 102 Thái Hà, Đống Đa, Hà Nội', 9990000, 0, 9990000, 'completed', '2026-12-04 09:30:00', '2026-12-04 16:40:00'),
(8, 3, '00000008-0000-4000-8000-000000000008', 'Trần Thu Hà', '0912345101', 'Số 18 Hoàng Quốc Việt, Cầu Giấy, Hà Nội', 18990000, 0, 18990000, 'completed', '2026-12-04 11:50:00', '2026-12-04 17:30:00'),
(9, 4, '00000009-0000-4000-8000-000000000009', 'Lê Hoàng Nam', '0904567202', 'Tòa nhà Lotte Center, Ba Đình, Hà Nội', 3490000, 0, 3490000, 'completed', '2026-12-04 15:40:00', '2026-12-05 09:50:00'),
(10, 5, '00000010-0000-4000-8000-000000000010', 'Phạm Ngọc Anh', '0978123303', 'Số 102 Thái Hà, Đống Đa, Hà Nội', 25490000, 0, 25490000, 'completed', '2026-12-05 10:05:00', '2026-12-05 16:15:00'),
(11, 1, '00000011-0000-4000-8000-000000000011', 'Nguyễn Minh Khôi', '0987654321', 'Số 45 Nguyễn Trãi, Thanh Xuân, Hà Nội', 1540000, 0, 1540000, 'completed', '2026-12-05 14:25:00', '2026-12-05 18:45:00'),
(12, 3, '00000012-0000-4000-8000-000000000012', 'Trần Thu Hà', '0912345101', 'Số 18 Hoàng Quốc Việt, Cầu Giấy, Hà Nội', 6490000, 0, 6490000, 'cancelled', '2026-12-05 19:30:00', NULL),
(13, 6, '00000013-0000-4000-8000-000000000013', 'Hoàng Quốc Bảo', '0936789404', 'Số 25 Lạc Long Quân, Tây Hồ, Hà Nội', 38990000, 0, 38990000, 'completed', '2026-12-06 09:00:00', '2026-12-06 15:00:00'),
(14, 5, '00000014-0000-4000-8000-000000000014', 'Phạm Ngọc Anh', '0978123303', 'Số 102 Thái Hà, Đống Đa, Hà Nội', 5990000, 0, 5990000, 'completed', '2026-12-06 13:45:00', '2026-12-06 19:20:00'),
(15, 4, '00000015-0000-4000-8000-000000000015', 'Lê Hoàng Nam', '0904567202', 'Tòa nhà Lotte Center, Ba Đình, Hà Nội', 14990000, 0, 14990000, 'completed', '2026-12-06 16:50:00', '2026-12-07 10:10:00'),
(16, 6, '00000016-0000-4000-8000-000000000016', 'Hoàng Quốc Bảo', '0936789404', 'Số 25 Lạc Long Quân, Tây Hồ, Hà Nội', 21990000, 0, 21990000, 'completed', '2026-12-07 08:30:00', '2026-12-07 15:30:00'),
(17, 3, '00000017-0000-4000-8000-000000000017', 'Trần Thu Hà', '0912345101', 'Số 18 Hoàng Quốc Việt, Cầu Giấy, Hà Nội', 10980000, 0, 10980000, 'completed', '2026-12-07 11:20:00', '2026-12-07 17:40:00'),
(18, 1, '00000018-0000-4000-8000-000000000018', 'Nguyễn Minh Khôi', '0987654321', 'Số 45 Nguyễn Trãi, Thanh Xuân, Hà Nội', 890000, 30000, 920000, 'completed', '2026-12-07 15:10:00', '2026-12-08 09:30:00'),
(19, 6, '00000019-0000-4000-8000-000000000019', 'Hoàng Quốc Bảo', '0936789404', 'Số 25 Lạc Long Quân, Tây Hồ, Hà Nội', 32990000, 0, 32990000, 'completed', '2026-12-08 09:40:00', '2026-12-08 16:05:00'),
(20, 5, '00000020-0000-4000-8000-000000000020', 'Phạm Ngọc Anh', '0978123303', 'Số 102 Thái Hà, Đống Đa, Hà Nội', 6990000, 0, 6990000, 'completed', '2026-12-08 14:00:00', '2026-12-08 18:25:00'),
(21, 4, '00000021-0000-4000-8000-000000000021', 'Lê Hoàng Nam', '0904567202', 'Tòa nhà Lotte Center, Ba Đình, Hà Nội', 9990000, 0, 9990000, 'cancelled', '2026-12-08 18:15:00', NULL),
(22, 3, '00000022-0000-4000-8000-000000000022', 'Trần Thu Hà', '0912345101', 'Số 18 Hoàng Quốc Việt, Cầu Giấy, Hà Nội', 26990000, 0, 26990000, 'completed', '2026-12-09 08:50:00', '2026-12-09 15:10:00'),
(23, 6, '00000023-0000-4000-8000-000000000023', 'Hoàng Quốc Bảo', '0936789404', 'Số 25 Lạc Long Quân, Tây Hồ, Hà Nội', 14990000, 0, 14990000, 'completed', '2026-12-09 11:30:00', '2026-12-09 17:20:00'),
(24, 5, '00000024-0000-4000-8000-000000000024', 'Phạm Ngọc Anh', '0978123303', 'Số 102 Thái Hà, Đống Đa, Hà Nội', 3490000, 0, 3490000, 'completed', '2026-12-09 16:05:00', '2026-12-09 20:00:00'),
(25, 7, '00000025-0000-4000-8000-000000000025', 'Vũ Thanh Thảo', '0965432505', 'KĐT Vinhomes Ocean Park, Gia Lâm, Hà Nội', 23490000, 0, 23490000, 'completed', '2026-12-10 09:10:00', '2026-12-10 15:45:00'),
(26, 1, '00000026-0000-4000-8000-000000000026', 'Nguyễn Minh Khôi', '0987654321', 'Số 45 Nguyễn Trãi, Thanh Xuân, Hà Nội', 9990000, 0, 9990000, 'completed', '2026-12-10 12:25:00', '2026-12-10 17:55:00'),
(27, 4, '00000027-0000-4000-8000-000000000027', 'Lê Hoàng Nam', '0904567202', 'Tòa nhà Lotte Center, Ba Đình, Hà Nội', 5490000, 0, 5490000, 'completed', '2026-12-10 15:30:00', '2026-12-10 19:40:00'),
(28, 7, '00000028-0000-4000-8000-000000000028', 'Vũ Thanh Thảo', '0965432505', 'KĐT Vinhomes Ocean Park, Gia Lâm, Hà Nội', 650000, 30000, 680000, 'completed', '2026-12-10 18:45:00', '2026-12-11 10:15:00'),
(29, 8, '00000029-0000-4000-8000-000000000029', 'Đặng Đức Huy', '0943218606', 'Số 77 Giải Phóng, Hai Bà Trưng, Hà Nội', 38990000, 0, 38990000, 'completed', '2026-12-11 08:40:00', '2026-12-11 16:00:00'),
(30, 6, '00000030-0000-4000-8000-000000000030', 'Hoàng Quốc Bảo', '0936789404', 'Số 25 Lạc Long Quân, Tây Hồ, Hà Nội', 18990000, 0, 18990000, 'completed', '2026-12-11 11:15:00', '2026-12-11 17:30:00'),
(31, 3, '00000031-0000-4000-8000-000000000031', 'Trần Thu Hà', '0912345101', 'Số 18 Hoàng Quốc Việt, Cầu Giấy, Hà Nội', 6490000, 0, 6490000, 'completed', '2026-12-11 14:50:00', '2026-12-11 19:10:00'),
(32, 8, '00000032-0000-4000-8000-000000000032', 'Đặng Đức Huy', '0943218606', 'Số 77 Giải Phóng, Hai Bà Trưng, Hà Nội', 25490000, 0, 25490000, 'completed', '2026-12-12 09:20:00', '2026-12-12 15:50:00'),
(33, 7, '00000033-0000-4000-8000-000000000033', 'Vũ Thanh Thảo', '0965432505', 'KĐT Vinhomes Ocean Park, Gia Lâm, Hà Nội', 6990000, 0, 6990000, 'completed', '2026-12-12 12:10:00', '2026-12-12 18:05:00'),
(34, 5, '00000034-0000-4000-8000-000000000034', 'Phạm Ngọc Anh', '0978123303', 'Số 102 Thái Hà, Đống Đa, Hà Nội', 5990000, 0, 5990000, 'cancelled', '2026-12-12 16:40:00', NULL),
(35, 9, '00000035-0000-4000-8000-000000000035', 'Bùi Phương Linh', '0928765707', 'Số 12 Trần Duy Hưng, Cầu Giấy, Hà Nội', 21990000, 0, 21990000, 'completed', '2026-12-13 09:05:00', '2026-12-13 16:20:00'),
(36, 8, '00000036-0000-4000-8000-000000000036', 'Đặng Đức Huy', '0943218606', 'Số 77 Giải Phóng, Hai Bà Trưng, Hà Nội', 13980000, 0, 13980000, 'completed', '2026-12-13 11:45:00', '2026-12-13 17:50:00'),
(37, 4, '00000037-0000-4000-8000-000000000037', 'Lê Hoàng Nam', '0904567202', 'Tòa nhà Lotte Center, Ba Đình, Hà Nội', 14990000, 0, 14990000, 'completed', '2026-12-13 14:30:00', '2026-12-13 19:15:00'),
(38, 9, '00000038-0000-4000-8000-000000000038', 'Bùi Phương Linh', '0928765707', 'Số 12 Trần Duy Hưng, Cầu Giấy, Hà Nội', 890000, 30000, 920000, 'completed', '2026-12-13 17:20:00', '2026-12-14 09:45:00'),
(39, 10, '00000039-0000-4000-8000-000000000039', 'Ngô Tuấn Kiệt', '0919876808', 'Số 88 Quang Trung, Hà Đông, Hà Nội', 32990000, 0, 32990000, 'completed', '2026-12-14 08:35:00', '2026-12-14 15:40:00'),
(40, 7, '00000040-0000-4000-8000-000000000040', 'Vũ Thanh Thảo', '0965432505', 'KĐT Vinhomes Ocean Park, Gia Lâm, Hà Nội', 18990000, 0, 18990000, 'completed', '2026-12-14 10:50:00', '2026-12-14 17:10:00'),
(41, 6, '00000041-0000-4000-8000-000000000041', 'Hoàng Quốc Bảo', '0936789404', 'Số 25 Lạc Long Quân, Tây Hồ, Hà Nội', 5490000, 0, 5490000, 'shipping', '2026-12-14 13:15:00', NULL),
(42, 10, '00000042-0000-4000-8000-000000000042', 'Ngô Tuấn Kiệt', '0919876808', 'Số 88 Quang Trung, Hà Đông, Hà Nội', 6490000, 0, 6490000, 'shipping', '2026-12-14 15:40:00', NULL),
(43, 1, '00000043-0000-4000-8000-000000000043', 'Nguyễn Minh Khôi', '0987654321', 'Số 45 Nguyễn Trãi, Thanh Xuân, Hà Nội', 3490000, 0, 3490000, 'shipping', '2026-12-14 18:05:00', NULL),
(44, 9, '00000044-0000-4000-8000-000000000044', 'Bùi Phương Linh', '0928765707', 'Số 12 Trần Duy Hưng, Cầu Giấy, Hà Nội', 26990000, 0, 26990000, 'completed', '2026-12-15 08:20:00', '2026-12-15 14:15:00'),
(45, 8, '00000045-0000-4000-8000-000000000045', 'Đặng Đức Huy', '0943218606', 'Số 77 Giải Phóng, Hai Bà Trưng, Hà Nội', 9990000, 0, 9990000, 'confirmed', '2026-12-15 09:45:00', NULL),
(46, 10, '00000046-0000-4000-8000-000000000046', 'Ngô Tuấn Kiệt', '0919876808', 'Số 88 Quang Trung, Hà Đông, Hà Nội', 23490000, 0, 23490000, 'confirmed', '2026-12-15 10:30:00', NULL),
(47, 7, '00000047-0000-4000-8000-000000000047', 'Vũ Thanh Thảo', '0965432505', 'KĐT Vinhomes Ocean Park, Gia Lâm, Hà Nội', 5990000, 0, 5990000, 'confirmed', '2026-12-15 11:50:00', NULL),
(48, 3, '00000048-0000-4000-8000-000000000048', 'Trần Thu Hà', '0912345101', 'Số 18 Hoàng Quốc Việt, Cầu Giấy, Hà Nội', 1540000, 0, 1540000, 'shipping', '2026-12-15 13:20:00', NULL),
(49, 1, '00000049-0000-4000-8000-000000000049', 'Nguyễn Minh Khôi', '0987654321', 'Số 45 Nguyễn Trãi, Thanh Xuân, Hà Nội', 6990000, 0, 6990000, 'pending', '2026-12-15 15:10:00', NULL),
(50, 1, '00000050-0000-4000-8000-000000000050', 'Nguyễn Minh Khôi', '0987654321', 'Số 45 Nguyễn Trãi, Thanh Xuân, Hà Nội', 26990000, 0, 26990000, 'pending', '2026-12-15 16:45:00', NULL),
(51, 11, '3d28921a-bff2-4ab7-9694-b178711ebc51', 'admin', '0888580688', 'tao', 108450000, 0, 108450000, 'cancelled', '2026-12-16 00:12:45', NULL),
(52, 11, '25aca307-e35f-4107-9f22-2b89e31f16a2', 'admin', '0888580688', 'tao', 890000, 30000, 920000, 'cancelled', '2026-12-16 00:28:01', NULL),
(53, 11, '9c59a531-f055-4b3b-898f-75ce21929d25', 'admin', '0888580688', 'tao', 106960000, 0, 106960000, 'pending', '2026-12-16 00:31:31', NULL),
(54, 11, '2d3c0e2b-c659-4628-bd67-d5eb4e51ee12', 'admin', '0888580688', 'tao', 5490000, 0, 5490000, 'pending', '2026-12-16 00:35:40', NULL);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `order_items`
--

CREATE TABLE `order_items` (
  `order_id` int(10) UNSIGNED NOT NULL,
  `product_id` int(10) UNSIGNED NOT NULL,
  `product_name` varchar(160) NOT NULL,
  `unit_price` int(10) UNSIGNED NOT NULL,
  `quantity` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `order_items`
--

INSERT INTO `order_items` (`order_id`, `product_id`, `product_name`, `unit_price`, `quantity`) VALUES
(1, 1, 'iPhone 16 Pro 256GB', 26990000, 1),
(2, 3, 'Sony WH-1000XM5', 6990000, 1),
(3, 15, 'Sạc nhanh Anker Nano 65W', 890000, 1),
(4, 2, 'MacBook Air M3 13 inch', 23490000, 1),
(5, 11, 'AirPods Pro 2 USB-C', 5490000, 1),
(6, 16, 'Hub USB-C Ugreen 7-in-1 100W', 650000, 1),
(7, 4, 'Apple Watch Series 10', 9990000, 1),
(8, 6, 'iPhone 15 128GB', 18990000, 1),
(9, 12, 'Loa JBL Charge 5', 3490000, 1),
(10, 5, 'Samsung Galaxy S24 Ultra', 25490000, 1),
(11, 15, 'Sạc nhanh Anker Nano 65W', 890000, 1),
(11, 16, 'Hub USB-C Ugreen 7-in-1 100W', 650000, 1),
(12, 13, 'Samsung Galaxy Watch 7', 6490000, 1),
(13, 8, 'MacBook Pro 14 M4', 38990000, 1),
(14, 14, 'Garmin Forerunner 165', 5990000, 1),
(15, 7, 'Xiaomi 14T Pro 5G', 14990000, 1),
(16, 9, 'ASUS Zenbook 14 OLED', 21990000, 1),
(17, 11, 'AirPods Pro 2 USB-C', 5490000, 2),
(18, 15, 'Sạc nhanh Anker Nano 65W', 890000, 1),
(19, 10, 'Dell XPS 13 9340', 32990000, 1),
(20, 3, 'Sony WH-1000XM5', 6990000, 1),
(21, 4, 'Apple Watch Series 10', 9990000, 1),
(22, 1, 'iPhone 16 Pro 256GB', 26990000, 1),
(23, 7, 'Xiaomi 14T Pro 5G', 14990000, 1),
(24, 12, 'Loa JBL Charge 5', 3490000, 1),
(25, 2, 'MacBook Air M3 13 inch', 23490000, 1),
(26, 4, 'Apple Watch Series 10', 9990000, 1),
(27, 11, 'AirPods Pro 2 USB-C', 5490000, 1),
(28, 16, 'Hub USB-C Ugreen 7-in-1 100W', 650000, 1),
(29, 8, 'MacBook Pro 14 M4', 38990000, 1),
(30, 6, 'iPhone 15 128GB', 18990000, 1),
(31, 13, 'Samsung Galaxy Watch 7', 6490000, 1),
(32, 5, 'Samsung Galaxy S24 Ultra', 25490000, 1),
(33, 3, 'Sony WH-1000XM5', 6990000, 1),
(34, 14, 'Garmin Forerunner 165', 5990000, 1),
(35, 9, 'ASUS Zenbook 14 OLED', 21990000, 1),
(36, 3, 'Sony WH-1000XM5', 6990000, 2),
(37, 7, 'Xiaomi 14T Pro 5G', 14990000, 1),
(38, 15, 'Sạc nhanh Anker Nano 65W', 890000, 1),
(39, 10, 'Dell XPS 13 9340', 32990000, 1),
(40, 6, 'iPhone 15 128GB', 18990000, 1),
(41, 11, 'AirPods Pro 2 USB-C', 5490000, 1),
(42, 13, 'Samsung Galaxy Watch 7', 6490000, 1),
(43, 12, 'Loa JBL Charge 5', 3490000, 1),
(44, 1, 'iPhone 16 Pro 256GB', 26990000, 1),
(45, 4, 'Apple Watch Series 10', 9990000, 1),
(46, 2, 'MacBook Air M3 13 inch', 23490000, 1),
(47, 14, 'Garmin Forerunner 165', 5990000, 1),
(48, 15, 'Sạc nhanh Anker Nano 65W', 890000, 1),
(48, 16, 'Hub USB-C Ugreen 7-in-1 100W', 650000, 1),
(49, 3, 'Sony WH-1000XM5', 6990000, 1),
(50, 1, 'iPhone 16 Pro 256GB', 26990000, 1),
(51, 1, 'iPhone 16 Pro 256GB', 26990000, 1),
(51, 2, 'MacBook Air M3 13 inch', 23490000, 1),
(51, 6, 'iPhone 15 128GB', 18990000, 1),
(51, 10, 'Dell XPS 13 9340', 32990000, 1),
(51, 14, 'Garmin Forerunner 165', 5990000, 1),
(52, 15, 'Sạc nhanh Anker Nano 65W', 890000, 1),
(53, 5, 'Samsung Galaxy S24 Ultra', 25490000, 1),
(53, 8, 'MacBook Pro 14 M4', 38990000, 2),
(53, 12, 'Loa JBL Charge 5', 3490000, 1),
(54, 11, 'AirPods Pro 2 USB-C', 5490000, 1);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `products`
--

CREATE TABLE `products` (
  `id` int(10) UNSIGNED NOT NULL,
  `sku` varchar(40) NOT NULL,
  `name` varchar(160) NOT NULL,
  `brand` varchar(100) NOT NULL,
  `category` varchar(50) NOT NULL,
  `price` int(10) UNSIGNED NOT NULL,
  `old_price` int(10) UNSIGNED DEFAULT NULL,
  `stock` int(10) UNSIGNED NOT NULL DEFAULT 0,
  `image` varchar(255) NOT NULL DEFAULT '',
  `badge` varchar(30) NOT NULL DEFAULT '',
  `active` tinyint(1) NOT NULL DEFAULT 1,
  `description` text DEFAULT NULL,
  `specifications` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `products`
--

INSERT INTO `products` (`id`, `sku`, `name`, `brand`, `category`, `price`, `old_price`, `stock`, `image`, `badge`, `active`, `description`, `specifications`) VALUES
(1, 'NVT-IP16P', 'iPhone 16 Pro 256GB', 'Apple', 'Điện thoại', 26990000, 28990000, 23, 'assets/iphone.webp', 'Bán chạy', 1, NULL, NULL),
(2, 'NVT-MBA-M3', 'MacBook Air M3 13 inch', 'Apple', 'Laptop', 23490000, 25990000, 18, 'assets/macbook.webp', '−10%', 1, NULL, NULL),
(3, 'NVT-XM5', 'Sony WH-1000XM5', 'Sony', 'Âm thanh', 6990000, 8490000, 3, 'assets/sony.webp', '−18%', 1, NULL, NULL),
(4, 'NVT-AW10', 'Apple Watch Series 10', 'Apple', 'Đồng hồ', 9990000, 10490000, 4, 'assets/watch.webp', 'Mới', 1, NULL, NULL),
(5, 'NVT-S24U', 'Samsung Galaxy S24 Ultra', 'Samsung', 'Điện thoại', 25490000, 29990000, 14, 'assets/samsung s24.jfif', '−15%', 1, NULL, NULL),
(6, 'NVT-IP15', 'iPhone 15 128GB', 'Apple', 'Điện thoại', 18990000, 21490000, 20, 'assets/iphone 15.jfif', 'Bán chạy', 1, NULL, NULL),
(7, 'NVT-XM14T', 'Xiaomi 14T Pro 5G', 'Xiaomi', 'Điện thoại', 14990000, 16990000, 12, 'assets/xiaomi 14t.jfif', '−12%', 1, NULL, NULL),
(8, 'NVT-MBP14', 'MacBook Pro 14 M4', 'Apple', 'Laptop', 38990000, 40990000, 0, 'assets/macbook pro 18.jfif', 'Mới', 1, NULL, NULL),
(9, 'NVT-ZEN14', 'ASUS Zenbook 14 OLED', 'ASUS', 'Laptop', 21990000, 24490000, 9, 'assets/ASUS zenbook.jfif', '−10%', 1, NULL, NULL),
(10, 'NVT-XPS13', 'Dell XPS 13 9340', 'Dell', 'Laptop', 32990000, NULL, 7, 'assets/dell xps.jfif', '', 1, NULL, NULL),
(11, 'NVT-APP2', 'AirPods Pro 2 USB-C', 'Apple', 'Âm thanh', 5490000, 6190000, 25, 'assets/airpod pro.jfif', 'Bán chạy', 1, NULL, NULL),
(12, 'NVT-JBLC5', 'Loa JBL Charge 5', 'JBL', 'Âm thanh', 3490000, 3990000, 13, 'assets/load jbl.jfif', '−13%', 1, NULL, NULL),
(13, 'NVT-GW7', 'Samsung Galaxy Watch 7', 'Samsung', 'Đồng hồ', 6490000, 7490000, 11, 'assets/samsung watch 7.jfif', '−13%', 1, NULL, NULL),
(14, 'NVT-G165', 'Garmin Forerunner 165', 'Garmin', 'Đồng hồ', 5990000, NULL, 3, 'assets/garmin forunner.jfif', '', 1, NULL, NULL),
(15, 'NVT-ANK65', 'Sạc nhanh Anker Nano 65W', 'Anker', 'Phụ kiện', 890000, 1090000, 42, 'assets/anker nano.jfif', '−18%', 1, NULL, NULL),
(16, 'NVT-UGR100', 'Hub USB-C Ugreen 7-in-1 100W', 'Ugreen', 'Phụ kiện', 650000, 790000, 35, 'assets/hub usb.jfif', '', 1, NULL, NULL);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `support_messages`
--

CREATE TABLE `support_messages` (
  `id` int(10) UNSIGNED NOT NULL,
  `ticket_id` int(10) UNSIGNED NOT NULL,
  `author_id` int(10) UNSIGNED NOT NULL,
  `author_type` enum('customer','admin') NOT NULL,
  `message` text NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `support_messages`
--

INSERT INTO `support_messages` (`id`, `ticket_id`, `author_id`, `author_type`, `message`, `created_at`) VALUES
(1, 1, 1, 'customer', 'Chào shop, mình vừa đặt đơn #NVT-0050. Không biết mai bên mình có giao được trong sáng không ạ?', '2026-12-15 16:50:00'),
(2, 2, 1, 'customer', 'Mình mới nhận Apple Watch Series 10, cho hỏi máy được bảo hành chính hãng bao lâu và có hỗ trợ 1 đổi 1 không?', '2026-12-11 09:20:00'),
(3, 2, 2, 'admin', 'Chào bạn, sản phẩm được bảo hành chính hãng Apple 12 tháng toàn quốc và NOVA TECH hỗ trợ 1 đổi 1 trong 30 ngày đầu nếu có lỗi phần cứng từ nhà sản xuất.', '2026-12-11 10:05:00'),
(4, 3, 3, 'customer', 'Đơn #NVT-0048 mình đặt giao về Cầu Giấy, nhờ shop note giúp shipper giao sau 14h chiều nhé.', '2026-12-15 13:40:00'),
(5, 4, 4, 'customer', 'Cho mình hỏi máy Xiaomi 14T Pro 5G bản chính hãng tại shop có kèm củ sạc và cáp trong hộp không?', '2026-12-13 15:00:00'),
(6, 4, 2, 'admin', 'Dạ máy nguyên seal chính hãng có kèm cáp sạc USB-C và ốp lưng silicon trong hộp, củ sạc nhanh sẽ mua rời hoặc dùng kèm củ sạc PD 65W trở lên ạ.', '2026-12-13 15:35:00'),
(7, 4, 4, 'customer', 'Cảm ơn shop đã tư vấn rõ ràng, mình đã nhận được hàng rồi nhé.', '2026-12-13 16:10:00'),
(8, 5, 6, 'customer', 'Đơn #NVT-0041 của mình hiện đang giao từ hôm qua, cho mình hỏi dự kiến mấy giờ hôm nay tới Tây Hồ ạ?', '2026-12-14 19:15:00'),
(9, 5, 2, 'admin', 'Chào anh Bảo, đơn #NVT-0041 đã đến kho giao khu vực Tây Hồ sáng nay, bưu tá sẽ liên hệ giao trước 17h hôm nay ạ.', '2026-12-15 08:30:00'),
(10, 6, 7, 'customer', 'Mình muốn xuất hóa đơn VAT công ty cho đơn #NVT-0047. Shop hướng dẫn mình gửi mã số thuế với ạ.', '2026-12-15 12:15:00'),
(11, 7, 8, 'customer', 'Mình muốn đổi địa chỉ giao hàng mặc định cho các đơn sau thì chỉnh ở mục nào trên web vậy shop?', '2026-12-12 14:10:00'),
(12, 7, 2, 'admin', 'Chào anh Huy, hệ thống sẽ tự động gợi ý theo địa chỉ của đơn hàng gần nhất. Khi đặt đơn mới anh chỉ cần nhập địa chỉ mới, hoặc với đơn đang Chờ xác nhận anh có thể bấm Đổi địa chỉ ngay trong chi tiết đơn hàng.', '2026-12-12 14:45:00'),
(13, 8, 9, 'customer', 'Mình mới mua ASUS Zenbook 14 OLED, không biết mẫu Hub USB-C Ugreen 7-in-1 bên shop có xuất được màn hình 4K qua HDMI không?', '2026-12-13 18:00:00'),
(14, 8, 2, 'admin', 'Dạ hoàn toàn tương thích ạ, cổng HDMI của Hub Ugreen 7-in-1 hỗ trợ xuất hình ảnh 4K và sạc xuyên qua công suất tối đa 100W.', '2026-12-14 08:25:00'),
(15, 8, 9, 'customer', 'Ok cảm ơn shop, để mình đặt thêm 1 chiếc kèm đơn sau.', '2026-12-14 09:00:00'),
(16, 9, 11, 'customer', 'mom', '2026-12-16 00:13:01'),
(17, 9, 11, 'customer', 'o0kjfydu', '2026-12-16 00:13:05'),
(18, 9, 11, 'customer', 'hrs', '2026-12-16 00:13:10'),
(19, 9, 14, 'admin', 'ijdtuhvmbvycyuhbkjxrfvzRDgv,', '2026-12-16 00:18:20');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `support_tickets`
--

CREATE TABLE `support_tickets` (
  `id` int(10) UNSIGNED NOT NULL,
  `user_id` int(10) UNSIGNED NOT NULL,
  `order_id` int(10) UNSIGNED DEFAULT NULL,
  `category` enum('order','product','account','other') NOT NULL,
  `subject` varchar(140) NOT NULL,
  `status` enum('open','answered','closed') NOT NULL DEFAULT 'open',
  `created_at` datetime NOT NULL DEFAULT current_timestamp(),
  `updated_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `support_tickets`
--

INSERT INTO `support_tickets` (`id`, `user_id`, `order_id`, `category`, `subject`, `status`, `created_at`, `updated_at`) VALUES
(1, 1, 50, 'order', 'Nhờ kiểm tra thời gian giao đơn iPhone 16 Pro', 'open', '2026-12-15 16:50:00', '2026-12-15 16:50:00'),
(2, 1, 26, 'product', 'Hỏi chính sách bảo hành Apple Watch Series 10', 'answered', '2026-12-11 09:20:00', '2026-12-11 10:05:00'),
(3, 3, 48, 'order', 'Xin đổi giờ giao hàng sang buổi chiều', 'open', '2026-12-15 13:40:00', '2026-12-15 13:40:00'),
(4, 4, 37, 'product', 'Xiaomi 14T Pro có kèm củ sạc nhanh trong hộp không?', 'closed', '2026-12-13 15:00:00', '2026-12-13 16:10:00'),
(5, 6, 41, 'order', 'Kiểm tra tình trạng vận chuyển đơn AirPods Pro 2', 'answered', '2026-12-14 19:15:00', '2026-12-15 08:30:00'),
(6, 7, 47, 'order', 'Hỗ trợ xuất hóa đơn VAT cho đơn Garmin', 'open', '2026-12-15 12:15:00', '2026-12-15 12:15:00'),
(7, 8, NULL, 'account', 'Hướng dẫn cập nhật lại thông tin nhận hàng mặc định', 'answered', '2026-12-12 14:10:00', '2026-12-12 14:45:00'),
(8, 9, 35, 'other', 'Tư vấn chọn hub USB-C tương thích ASUS Zenbook 14', 'closed', '2026-12-13 18:00:00', '2026-12-14 09:00:00'),
(9, 11, 51, 'order', 'jhkj', 'closed', '2026-12-16 00:13:01', '2026-12-16 00:18:23');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `users`
--

CREATE TABLE `users` (
  `id` int(10) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(190) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role` enum('customer','admin') NOT NULL DEFAULT 'customer',
  `created_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password_hash`, `role`, `created_at`) VALUES
(1, 'Nguyễn Minh Khôi', '12345678@gmail.com', '$2y$10$.CVY2uWiXvOksf7myzGrJu1t4RdJ6JtMjqG3LN.y2RvfJzfH6HjW2', 'customer', '2026-12-01 09:15:00'),
(2, 'Quản trị viên NOVA', '123456789@gmail.com', '$2y$10$HkrNFct05h6zq1ACO6VSMe4MScELG3AKAy5.dyAth4qzutsq2Bori', 'admin', '2026-12-01 09:00:00'),
(3, 'Trần Thu Hà', 'thuha.tran@gmail.com', '$2y$10$.CVY2uWiXvOksf7myzGrJu1t4RdJ6JtMjqG3LN.y2RvfJzfH6HjW2', 'customer', '2026-12-02 10:20:00'),
(4, 'Lê Hoàng Nam', 'hoangnam.le@gmail.com', '$2y$10$.CVY2uWiXvOksf7myzGrJu1t4RdJ6JtMjqG3LN.y2RvfJzfH6HjW2', 'customer', '2026-12-04 14:35:00'),
(5, 'Phạm Ngọc Anh', 'ngocanh.pham@gmail.com', '$2y$10$.CVY2uWiXvOksf7myzGrJu1t4RdJ6JtMjqG3LN.y2RvfJzfH6HjW2', 'customer', '2026-12-06 08:50:00'),
(6, 'Hoàng Quốc Bảo', 'quocbao.hoang@gmail.com', '$2y$10$.CVY2uWiXvOksf7myzGrJu1t4RdJ6JtMjqG3LN.y2RvfJzfH6HjW2', 'customer', '2026-12-08 16:10:00'),
(7, 'Vũ Thanh Thảo', 'thanhthao.vu@gmail.com', '$2y$10$.CVY2uWiXvOksf7myzGrJu1t4RdJ6JtMjqG3LN.y2RvfJzfH6HjW2', 'customer', '2026-12-10 11:05:00'),
(8, 'Đặng Đức Huy', 'duchuy.dang@gmail.com', '$2y$10$.CVY2uWiXvOksf7myzGrJu1t4RdJ6JtMjqG3LN.y2RvfJzfH6HjW2', 'customer', '2026-12-11 19:22:00'),
(9, 'Bùi Phương Linh', 'phuonglinh.bui@gmail.com', '$2y$10$.CVY2uWiXvOksf7myzGrJu1t4RdJ6JtMjqG3LN.y2RvfJzfH6HjW2', 'customer', '2026-12-13 09:40:00'),
(10, 'Ngô Tuấn Kiệt', 'tuankiet.ngo@gmail.com', '$2y$10$.CVY2uWiXvOksf7myzGrJu1t4RdJ6JtMjqG3LN.y2RvfJzfH6HjW2', 'customer', '2026-12-14 15:18:00'),
(11, 'admin', 'admin@admin.admin.vn', '$2y$10$KR7PPAHqca5un.r.EuKCHuxkQkuV7LIhzVLM2441tsBZMuKsUXsKC', 'customer', '2026-12-16 00:10:14'),
(14, 'adminq', 'admin@admin.admin.vn.com', '$2y$10$wAjg86CCBZKXzfGyGDKd0egVaMgUC/8snvxbCG/4cPG15/0ySzdmO', 'admin', '2026-12-16 00:16:13');

--
-- Chỉ mục cho các bảng đã đổ
--

--
-- Chỉ mục cho bảng `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `one_order_per_request` (`user_id`,`request_key`),
  ADD KEY `orders_created` (`created_at`),
  ADD KEY `orders_completed` (`completed_at`),
  ADD KEY `orders_status_created` (`status`,`created_at`);

--
-- Chỉ mục cho bảng `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`order_id`,`product_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Chỉ mục cho bảng `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `sku` (`sku`);

--
-- Chỉ mục cho bảng `support_messages`
--
ALTER TABLE `support_messages`
  ADD PRIMARY KEY (`id`),
  ADD KEY `support_thread` (`ticket_id`,`id`),
  ADD KEY `author_id` (`author_id`);

--
-- Chỉ mục cho bảng `support_tickets`
--
ALTER TABLE `support_tickets`
  ADD PRIMARY KEY (`id`),
  ADD KEY `support_user_recent` (`user_id`,`updated_at`),
  ADD KEY `support_status_recent` (`status`,`updated_at`),
  ADD KEY `order_id` (`order_id`);

--
-- Chỉ mục cho bảng `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT cho các bảng đã đổ
--

--
-- AUTO_INCREMENT cho bảng `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=55;

--
-- AUTO_INCREMENT cho bảng `products`
--
ALTER TABLE `products`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT cho bảng `support_messages`
--
ALTER TABLE `support_messages`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT cho bảng `support_tickets`
--
ALTER TABLE `support_tickets`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT cho bảng `users`
--
ALTER TABLE `users`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- Các ràng buộc cho các bảng đã đổ
--

--
-- Các ràng buộc cho bảng `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Các ràng buộc cho bảng `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`),
  ADD CONSTRAINT `order_items_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`);

--
-- Các ràng buộc cho bảng `support_messages`
--
ALTER TABLE `support_messages`
  ADD CONSTRAINT `support_messages_ibfk_1` FOREIGN KEY (`ticket_id`) REFERENCES `support_tickets` (`id`),
  ADD CONSTRAINT `support_messages_ibfk_2` FOREIGN KEY (`author_id`) REFERENCES `users` (`id`);

--
-- Các ràng buộc cho bảng `support_tickets`
--
ALTER TABLE `support_tickets`
  ADD CONSTRAINT `support_tickets_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `support_tickets_ibfk_2` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
