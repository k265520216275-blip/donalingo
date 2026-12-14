# donalingo

Trước khi sửa, đọc `GHI-CHU-SUA-DOI.md`: phần "Làm việc nhanh" (lệnh, phát hành, kiểm tra, lỗi đã gặp) và "Quy ước cần giữ". Sau mỗi đợt sửa đáng kể, thêm một mục "Đợt N" vào cuối tệp đó và cập nhật quy ước nếu có quy ước mới.

- Trả lời và viết giao diện bằng tiếng Việt.
- Kho GitHub công khai: không commit `data/`, tài liệu gốc (PDF, docx), `ho-so-signpath.md`, email hay thông tin cá nhân.
- Thay chuỗi bằng script: dùng `replace(a, () => b)` hoặc `split/join`, kiểm tra chuỗi gốc xuất hiện đúng một lần.
- Sửa giao diện: kiểm tra cả sáng/tối và cả Bento/Donalingo gốc; tăng `?v=` trong `index.html`.
- Phát hành: tăng `version`, đẩy `main`, đẩy thẻ `vX.Y.Z`; nếu cần cập nhật máy người dùng ngay thì `npm run dist:win` rồi cài lặng vào `D:\donalingo`.
