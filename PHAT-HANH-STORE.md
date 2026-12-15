# Phát hành donalingo lên Microsoft Store

Bản Store do Microsoft ký, nên Smart App Control và SmartScreen không chặn. Bản GitHub (NSIS, portable) vẫn phát hành song song như cũ.

## Một lần: tài khoản và tên ứng dụng

1. Đăng ký tài khoản nhà phát triển cá nhân tại Partner Center (storedeveloper.microsoft.com), xác minh danh tính theo hướng dẫn của Microsoft.
2. Apps and games → New product → MSIX or PWA app → giữ tên **donalingo** (nếu đã có người dùng, chọn tên khác, ví dụ "donalingo – học lý thuyết").
3. Mở sản phẩm → Product management → **Product identity**. Chép ba giá trị vào `package.json`, mục `build.appx`:
   - `Package/Identity/Name` → `identityName` (thay `THAY-BANG-Package-Identity-Name`)
   - `Package/Identity/Publisher` → `publisher` (dạng `CN=XXXXXXXX-XXXX-…`, thay `CN=THAY-BANG-Package-Identity-Publisher`)
   - `Package/Properties/PublisherDisplayName` → `publisherDisplayName`

Đã làm (15/12/2026): tài khoản nhà phát triển cá nhân, giữ tên **donalingo** (Store ID `9N8MDG53WVMD`, https://apps.microsoft.com/detail/9N8MDG53WVMD), điền Product identity vào `package.json`. Đã nộp bản 1.3.0 để duyệt ngày 15/12/2026 (Submission 1): miễn phí, mọi thị trường, Education → Study aids, độ tuổi 3+, trang giới thiệu tiếng Việt lấy từ `store/MO-TA-STORE.md` và `store/anh/`.

## Mỗi lần phát hành

1. Tăng `version` trong `package.json` như mọi lần phát hành (Store dùng số `X.Y.Z.0`, phải lớn hơn bản đã nộp).
2. `npm run dist:store` → tệp `dist/donalingo-X.Y.Z-store.appx`. Không cần ký: Store tự ký khi duyệt.
3. Partner Center → Start submission:
   - **Pricing and availability**: Free, mọi thị trường (hoặc chỉ Việt Nam).
   - **Properties**: Category = Education. Phần "uses restricted capabilities" ghi lý do cho `runFullTrust`: *Ứng dụng desktop Electron, chạy máy chủ nội bộ trên 127.0.0.1 để hiển thị bài học và lưu tiến độ vào thư mục người dùng chọn.*
   - **Privacy policy URL**: https://github.com/k265520216275-blip/donalingo/blob/main/CHINH-SACH-RIENG-TU.md
   - **Age ratings**: trả lời bảng hỏi IARC (ứng dụng học tập, không có nội dung người dùng chia sẻ, không mua bán).
   - **Packages**: tải tệp `.appx` lên.
   - **Store listings** (tiếng Việt): mô tả, ít nhất 1 ảnh chụp màn hình 1366×768 trở lên, biểu tượng lấy từ gói. Không dùng chữ "Duolingo" trong tên hay mô tả trên Store để tránh bị từ chối vì nhãn hiệu.
4. Submit to the Store. Microsoft duyệt thường vài ngày làm việc; bị từ chối thì đọc báo cáo, sửa, nộp lại.

## Thử gói trên máy trước khi nộp

Gói chưa ký không cài được khi có tệp `.exe`. Cách thử:

1. Bật Chế độ nhà phát triển: Cài đặt → Hệ thống → Dành cho nhà phát triển → Chế độ nhà phát triển.
2. `npm run dist:store -- --thu` rồi giải nén `dist/donalingo-X.Y.Z-store.appx` (đổi đuôi thành `.zip`) vào một thư mục, chạy `Add-AppxPackage -Register <thư mục>\AppxManifest.xml`.
3. Mở donalingo từ menu Start. Thử xong: `Get-AppxPackage donalingo.thu | Remove-AppxPackage`, rồi tắt lại Chế độ nhà phát triển nếu muốn.

## Khác biệt của bản Store

- Không tự cập nhật từ GitHub (`process.windowsStore`); Store tự cập nhật.
- Thư mục dữ liệu mặc định nằm trong vùng riêng của gói và bị xoá khi gỡ ứng dụng. Chọn thư mục riêng trong Cài đặt → Nơi lưu tiến độ thì dữ liệu được giữ.
- `makeappx.exe` trong bộ nhớ đệm electron-builder báo lỗi side-by-side trên Windows 11 26H2; `scripts/dong-goi-store.js` chép bộ công cụ sang `%TEMP%\donalingo-kit` để tránh lỗi.
