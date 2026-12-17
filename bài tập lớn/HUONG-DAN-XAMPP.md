# Code lỏ tranh tày trên XAMPP

## Cài mới với dữ liệu mẫu

1. Giải nén thư mục `code-lo-tranh-tay-cau-hinh` vào `C:\xampp\htdocs\`.
2. Bật **Apache** và **MySQL** trong XAMPP. Dùng PHP 8.0 trở lên, bật `pdo_mysql` và `mbstring` trong `php.ini`.
3. Mở [phpMyAdmin](http://localhost/phpmyadmin/) và **Import** file `database/nova_tech.sql`. File tạo cơ sở dữ liệu `nova_tech` cùng 16 sản phẩm và dữ liệu mẫu từ bản gốc. Chỉ nhập file này khi cài mới vì script tạo lại các bảng.
4. Nếu cổng hoặc tài khoản MySQL trên máy khác mặc định XAMPP, sửa `app/config.php`.
5. Mở [trang khách hàng](http://localhost/code-lo-tranh-tay-cau-hinh/index.html) và đăng ký tài khoản dùng để quản trị. Sau đó mở tab **SQL** của cơ sở dữ liệu `nova_tech` trong phpMyAdmin và chạy lệnh dưới đây với đúng email vừa đăng ký.

```sql
UPDATE users
SET role = 'admin'
WHERE email = 'email-quan-tri@example.com';
```

6. Mở [trang quản lý](http://localhost/code-lo-tranh-tay-cau-hinh/quan-ly.html). Tạo một tài khoản khác ở trang khách hàng khi cần thử riêng vai trò người mua.

## Nâng cấp bản đang dùng

1. Sao lưu database và thư mục website đang dùng.
2. Trong phpMyAdmin, nhập **`database/nang_cap_chi_tiet_san_pham.sql`**. File thêm hai cột nếu còn thiếu và giữ dữ liệu hiện có. Nếu database dùng tên khác, sửa dòng `USE nova_tech;` theo tên đó trước khi nhập.
3. Giải nén thư mục `code-lo-tranh-tay-cau-hinh` trực tiếp vào `htdocs`. File `index.html` phải nằm ở `C:\xampp\htdocs\code-lo-tranh-tay-cau-hinh\index.html`. Chép cấu hình MySQL đang dùng và các ảnh bạn đã thêm nếu có.
4. Mở [trang chủ](http://localhost/code-lo-tranh-tay-cau-hinh/) và [quản lý sản phẩm](http://localhost/code-lo-tranh-tay-cau-hinh/quan-ly.html#san-pham) theo địa chỉ của thư mục mới. Nếu Apache chạy cổng khác, giữ nguyên cổng của máy bạn trong các địa chỉ này.

## Thêm thông tin và cấu hình máy

- **Khách hàng:** Bấm ảnh hoặc tên sản phẩm trên trang chủ. Địa chỉ trang chi tiết có dạng `san-pham.html?id=1`.
- **Quản trị:** Vào [Quản lý → Sản phẩm](http://localhost/code-lo-tranh-tay-cau-hinh/quan-ly.html#san-pham), bấm **Thêm sản phẩm**, tên sản phẩm hoặc **Sửa thông tin** để mở trang nhập riêng. Điền mô tả và nhấn **Thêm thông số** để nhập từng cặp tên và giá trị, ví dụ `RAM` và `16 GB`. Gợi ý tên thông số sẽ đổi theo danh mục.
- **Kiểm tra:** Nhấn **Lưu sản phẩm** rồi bấm **Xem trang khách hàng** nếu sản phẩm đang hiển thị. Cấu hình mới được lưu trong MySQL và hiện khi khách mở sản phẩm.

## Thử một đơn hàng

Khách có thể [tạo tài khoản](http://localhost/code-lo-tranh-tay-cau-hinh/dang-ky.html), [đăng nhập](http://localhost/code-lo-tranh-tay-cau-hinh/dang-nhap.html) và mở [giỏ hàng](http://localhost/code-lo-tranh-tay-cau-hinh/gio-hang.html) từ thanh điều hướng. Chọn sản phẩm, sửa số lượng trong giỏ, nhập thông tin người nhận rồi đặt đơn COD. Nếu chưa đăng nhập khi bấm thanh toán, trang sẽ đưa khách qua đăng nhập rồi trở về giỏ. Khách có thể xem đơn trong **Tài khoản → Đơn hàng của tôi**.

Quản trị viên vào **Đơn hàng**, mở mã đơn và cập nhật theo luồng **Chờ xác nhận → Đã xác nhận → Đang giao → Hoàn tất**. Việc hủy một đơn đang chờ hoặc đã xác nhận sẽ hoàn tồn kho một lần. Báo cáo tính doanh thu của các đơn đã hoàn tất trong kỳ. Bảng tổng quan hiển thị dữ liệu bán hàng sau khi phát sinh đơn và cập nhật trạng thái.

Trong **Sản phẩm**, có thể thêm, sửa và ẩn sản phẩm. Để thay ảnh, chép ảnh WebP, PNG hoặc JPG vào `assets`, rồi nhập đường dẫn như `assets/ban-phim.webp`. Ảnh truy cập cùng website nên có thể dùng trên thiết bị khác khi thiết bị đó truy cập được máy chủ.

## Hỗ trợ khách hàng

Khách mở [Hỗ trợ](http://localhost/code-lo-tranh-tay-cau-hinh/ho-tro.html) để đọc câu hỏi thường gặp để xem hướng dẫn. Phần này mở được ngay cả khi chưa đăng nhập. Sau khi đăng nhập, khách có thể chọn chủ đề, đính kèm một đơn thuộc tài khoản của mình, gửi yêu cầu và theo dõi phản hồi tại **Yêu cầu của tôi**.

Quản trị viên chọn **Hỗ trợ khách hàng** trong trình đơn quản lý, lọc theo trạng thái, mở yêu cầu và gửi phản hồi. Yêu cầu đã đóng có thể được quản trị viên mở lại. Phản hồi hiển thị trong website.

## Cập nhật hiệu ứng chuột

Nếu đang dùng bản có trang chi tiết sản phẩm, chép các file mới vào thư mục đang chạy. Giữ cấu hình MySQL và ảnh cửa hàng của bạn. Cập nhật hiệu ứng chuột không cần chạy SQL. Hiệu ứng dùng chuột trên thiết bị hỗ trợ rê con trỏ và tự tắt theo tùy chọn giảm chuyển động của hệ điều hành.

## Cấu trúc

| Thành phần | Chức năng |
|---|---|
| `assets/css/pointer-effects.css`, `assets/js/pointer-effects.js` | Vệt lửa xanh theo đường chuột và hiệu ứng rê lên thẻ sản phẩm |
| `index.html`, `quan-ly.html` | Cửa hàng và quản trị |
| `san-pham.html`, `assets/js/product-page.js` | Chi tiết sản phẩm cho khách |
| `quan-ly-san-pham.html`, `assets/js/admin-product-page.js` | Trang thêm và sửa cấu hình máy |
| `assets/css/product-pages.css`, `assets/js/product-specs.js` | Giao diện hai trang và xử lý các dòng cấu hình |
| `app/products.php` | Lấy và lưu thông tin sản phẩm |
| `dang-nhap.html`, `dang-ky.html`, `gio-hang.html` | Đăng nhập, tạo tài khoản và giỏ hàng |
| `ho-tro.html`, `support.js` | Câu hỏi thường gặp, yêu cầu và phản hồi hỗ trợ |
| `style.css`, `main.js` | Bố cục giao diện và các thao tác |
| `api.php` | Xử lý yêu cầu từ giao diện |
| `app/bootstrap.php`, `app/shop.php` | Kết nối, phiên đăng nhập và nghiệp vụ |
| `database/nova_tech.sql` | Bảng và sản phẩm mẫu của Code lỏ tranh tày |

Bộ mã dùng COD và dành cho chạy thử trên XAMPP. Điều chỉnh thông tin giao hàng, tài khoản MySQL và cấu hình máy chủ nếu triển khai ra ngoài môi trường làm bài.
