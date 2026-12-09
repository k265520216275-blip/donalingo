# Trái Đất Xanh – bản có tài khoản

Web học Khoa học Trái Đất & Môi trường: bài học, ôn tập, kiểm tra, sổ tay, 39 mô hình 3D, kèm đăng nhập, đăng ký và trang quản trị duyệt thành viên. Chỉ cần Node.js 20 trở lên, không có thư viện ngoài.

- Chạy trên máy: `npm start` (hoặc `start.bat`), mở http://localhost:8081
- Hướng dẫn dùng: `HUONG-DAN.md`. Ghi chú kỹ thuật và quy ước: `GHI-CHU-SUA-DOI.md`.

## Biến môi trường khi triển khai

| Biến | Ý nghĩa |
|---|---|
| `PORT` | Cổng (dịch vụ host thường tự đặt) |
| `DATA_DIR` | Thư mục lưu tài khoản và tiến độ; trỏ vào ổ đĩa lưu lâu dài, ví dụ `/var/data` |
| `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_NAME` | Tạo sẵn quản trị viên lúc khởi động (mật khẩu từ 8 ký tự). Khi đã đặt, tài khoản đăng ký đầu tiên không còn tự thành quản trị viên |
| `TRUST_PROXY=1` | Chạy sau proxy HTTPS: đọc IP thật và bật cookie Secure |

Thư mục `data/` không được đưa lên Git.
