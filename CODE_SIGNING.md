# Code signing policy

donalingo đang xin tham gia chương trình ký số miễn phí cho phần mềm mã nguồn mở của SignPath Foundation. Khi đơn được duyệt, bộ cài Windows phát hành trên GitHub Releases sẽ được ký số theo chính sách dưới đây. Các bản phát hành trước đó chưa được ký.

Free code signing provided by [SignPath.io](https://about.signpath.io), certificate by [SignPath Foundation](https://signpath.org)

## Những gì được ký

- Chỉ ký các tệp của chính donalingo: `donalingo-Setup-<phiên bản>.exe`, `donalingo-<phiên bản>-portable.exe` và `donalingo.exe` bên trong.
- Mọi tệp được ký đều được đóng gói từ mã nguồn của kho này bằng GitHub Actions (`.github/workflows/release.yml`), chạy trên máy do GitHub cung cấp. Không ký tệp đóng gói trên máy cá nhân.
- Thư viện của bên khác (Electron, KaTeX, three.js) không được ký lại bằng chứng chỉ này.

## Vai trò

| Vai trò | Người |
| --- | --- |
| Committers và reviewers | [Thomas Doan (@k265520216275-blip)](https://github.com/k265520216275-blip) |
| Approvers | [Thomas Doan (@k265520216275-blip)](https://github.com/k265520216275-blip) |

- Mọi thay đổi gửi từ người ngoài nhóm (pull request) đều phải được người duy trì đọc và duyệt trước khi gộp.
- Mỗi lần ký một bản phát hành đều cần người duyệt bấm chấp thuận trên SignPath.
- Mọi thành viên trong nhóm bật xác thực hai lớp cho cả GitHub và SignPath.

## Quyền riêng tư

Phần mềm không gửi thông tin nào sang hệ thống mạng khác, trừ khi người dùng hoặc người cài đặt chủ động yêu cầu, với một ngoại lệ được nêu rõ dưới đây.

- Tiến độ học và tên người học chỉ lưu trên máy, trong thư mục người dùng chọn. donalingo không có tài khoản, không có quảng cáo, không thu thập số liệu sử dụng.
- **Kiểm tra cập nhật:** khi mở, phần mềm hỏi GitHub Releases của kho này xem có phiên bản mới không. Yêu cầu chỉ gửi tới máy chủ của GitHub và không chứa dữ liệu học tập; GitHub có thể ghi lại địa chỉ IP như với mọi lượt truy cập, theo [chính sách quyền riêng tư của GitHub](https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement).
- Liên kết ra ngoài trong bài học chỉ mở khi người dùng bấm vào, bằng trình duyệt mặc định.

## Gỡ cài đặt

Bộ cài Windows có trình gỡ cài đặt (Settings → Apps, hoặc `Uninstall donalingo.exe` trong thư mục cài). Gỡ phần mềm không xoá thư mục tiến độ học; người dùng tự xoá nếu muốn.
