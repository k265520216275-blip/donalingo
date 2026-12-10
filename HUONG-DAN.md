# donalingo – bản có tài khoản

> Sản phẩm thử nghiệm thiết kế và nghiên cứu, lấy cảm hứng từ Duolingo, phục vụ tiến trình học tập cá nhân. Không liên kết với Duolingo.

Bản này giống hệt web học trong thư mục `web` (5 môn học, bài học, ôn tập, kiểm tra, sổ tay, 39 mô hình 3D) nhưng có thêm **đăng nhập**, **đăng ký** và **trang quản trị** để duyệt thành viên. Mỗi tài khoản có tiến độ học riêng.

## Các môn học

Khi mở web (hoặc ngay sau khi đăng nhập), màn hình đầu tiên là **chọn môn**. Đang học muốn đổi môn thì bấm **Đổi môn** ở thanh phía trên trang. Mỗi môn có lộ trình, ôn tập, kiểm tra và sổ tay riêng. XP, chuỗi ngày và mục tiêu hằng ngày tính chung cho mọi môn.

| Môn | Nguồn nội dung | Số chương |
|---|---|---|
| Khoa học Trái Đất & Môi trường | 6 file PDF chương và 2 phiếu học tập trong thư mục dự án. Có 39 mô hình 3D | 6 |
| Kinh tế chính trị Mác – Lênin | Tự soạn theo khung giáo trình của Bộ GD&ĐT dành cho bậc đại học hệ không chuyên lý luận chính trị (NXB Chính trị quốc gia Sự thật, 2021) | 6 |
| Giải tích 1 | Tự soạn theo mục lục giáo trình "Giải tích 1" (5 chương: hàm số, giới hạn và liên tục, đạo hàm và vi phân, tích phân, chuỗi). Ký hiệu toán hiển thị bằng font toán (Cambria Math có sẵn trên Windows) | 5 |
| Pháp luật đại cương | Tự soạn theo khung giáo trình Pháp luật đại cương cho sinh viên không chuyên luật, cập nhật luật hiện hành | 6 |
| Đại số tuyến tính | Theo mục lục "Bài giảng đại số tuyến tính" (3 chương). Lý thuyết theo 26 dạng lấy từ bộ ôn tập OnTap_DSTT tự soạn trước đó, thêm bài Hệ Cramer và hệ thuần nhất; 196 câu hỏi, mỗi bài ít nhất 7 câu. Công thức hiển thị bằng KaTeX | 3 |

Nội dung ba môn Kinh tế chính trị, Giải tích 1 và Pháp luật đại cương được viết lại bằng lời tóm tắt, không chép nguyên văn giáo trình. Nên đối chiếu với giáo trình và bài giảng trên lớp trước khi thi.

## Chạy web

1. Cần cài **Node.js** (máy này đã có sẵn).
2. Nhấp đúp **`start.bat`** trong thư mục `web-tai-khoan` (hoặc chạy `node server.js` trong thư mục đó).
3. Mở trình duyệt:
   - Trên máy này: <http://localhost:8081>
   - Từ điện thoại hoặc máy khác **cùng mạng Wi‑Fi/LAN**: dùng địa chỉ `http://192.168.x.x:8081` hiện trong cửa sổ đen.
   - Lần đầu, Windows có thể hỏi cho phép Node.js qua tường lửa. Hãy chọn **Private network** (mạng riêng).
4. Bản này dùng cổng **8081**, nên chạy được cùng lúc với bản không tài khoản (cổng 8080). Muốn đổi cổng: `set PORT=3000` rồi `node server.js`.

## Chia sẻ qua Internet (Cloudflare Tunnel)

Dùng khi muốn người ở xa (không cùng Wi‑Fi) vào học. Dữ liệu vẫn nằm trên máy này.

1. Đăng ký tài khoản quản trị viên trước, **ngay trên máy này** tại <http://localhost:8081>. Người vào qua Internet không thể trở thành quản trị viên đầu tiên.
2. Nhấp đúp **`chia-se-internet.bat`**. Tệp này mở một cửa sổ máy chủ và một cửa sổ đường hầm.
3. Trong cửa sổ đường hầm, tìm dòng có địa chỉ `https://....trycloudflare.com`. Đó là đường dẫn gửi cho mọi người.
4. Muốn ngừng chia sẻ: đóng cả hai cửa sổ.

Lưu ý:
- Đường dẫn **đổi mỗi lần chạy lại**. Muốn đường dẫn cố định cần tài khoản Cloudflare và một tên miền riêng.
- Máy phải bật và hai cửa sổ phải mở thì người khác mới vào được.
- Máy cần cài `cloudflared` (đã cài trên máy này). Máy khác cài bằng: `winget install --id Cloudflare.cloudflared`.
- Đừng chạy `start.bat` cùng lúc với `chia-se-internet.bat`, vì cả hai cùng dùng cổng 8081.

## Mã nguồn trên GitHub

Mã nguồn được lưu ở repo **riêng tư** `k265520216275-blip/donalingo`. Thư mục `data/` không được đưa lên. Sau khi sửa mã, đẩy lên bằng `git add -A`, `git commit -m "..."`, `git push` trong thư mục này.

## Tài khoản

### Bước đầu tiên: tạo quản trị viên
- **Tài khoản đầu tiên đăng ký ngay trên máy này (localhost) tự động là quản trị viên** và dùng được ngay. Đăng ký qua mạng LAN hay Internet thì luôn ở trạng thái chờ duyệt.
- Vì vậy, sau khi chạy `start.bat` lần đầu, hãy tự đăng ký ngay trên máy này trước khi gửi địa chỉ cho người khác.
- Cửa sổ đen sẽ báo "Chưa có tài khoản nào" cho tới khi có người đăng ký.

### Thành viên đăng ký
- Mở web, chọn **Đăng ký**, nhập họ tên, tên đăng nhập (chữ thường không dấu, số, dấu `.` `_` `-`) và mật khẩu từ 6 ký tự trở lên.
- Tài khoản ở trạng thái **Chờ duyệt** và chưa đăng nhập được cho tới khi quản trị viên duyệt.

### Quản trị viên lọc thành viên
Mục **Quản trị** trên thanh điều hướng chỉ hiện với quản trị viên. Chấm đỏ cho biết số tài khoản đang chờ duyệt.
- Lọc theo **Chờ duyệt**, **Đang dùng**, **Đã khóa**, **Tất cả**, và tìm theo tên hoặc tên đăng nhập.
- Mỗi thành viên hiện ngày đăng ký, lần đăng nhập gần nhất, XP và số bài đã học.
- **Thao tác:**
  - **Duyệt** hoặc **Từ chối** tài khoản chờ duyệt. Từ chối là xóa đăng ký đó, người này có thể đăng ký lại.
  - **Khóa**: thành viên bị đăng xuất ngay và không đăng nhập được. Tiến độ học vẫn được giữ. **Mở khóa** để cho dùng lại.
  - **Đặt lại mật khẩu**: dùng khi thành viên quên mật khẩu. Quản trị viên nhập mật khẩu tạm rồi gửi cho họ.
  - **Cấp quyền** hoặc **Bỏ quyền quản trị**. Luôn phải còn ít nhất một quản trị viên.
  - **Xóa**: xóa vĩnh viễn tài khoản và tiến độ của thành viên đó.
- Quản trị viên không tự khóa, tự xóa hay tự bỏ quyền của mình được.

### Mỗi người tự quản lý tài khoản
Trong **Cài đặt** có tên tài khoản, nút **Đổi mật khẩu** và **Đăng xuất**. Đổi mật khẩu sẽ đăng xuất tài khoản khỏi các thiết bị khác.

### Bảo mật
- Mật khẩu được băm bằng scrypt, máy chủ không lưu mật khẩu gốc.
- Phiên đăng nhập kéo dài 30 ngày.
- Sai mật khẩu 8 lần trong 10 phút thì bị chặn đăng nhập 10 phút.
- Trong mạng nội bộ, web chạy bằng HTTP thường. Khi chia sẻ qua Cloudflare Tunnel, người dùng truy cập bằng HTTPS và cookie đăng nhập chỉ gửi qua HTTPS.
- Không mở cổng 8081 thẳng ra Internet trên modem. Hãy dùng `chia-se-internet.bat`.

## Dữ liệu được lưu ở đâu?

- `data/users.json`: danh sách tài khoản. `data/users.backup.json` là bản trước đó.
- `data/sessions.json`: các phiên đăng nhập.
- `data/progress/<mã tài khoản>.json`: tiến độ học của từng người, kèm một bản `.backup.json`.
- Muốn chuyển sang máy khác: chép cả thư mục `web-tai-khoan`.
- **Quên mật khẩu quản trị viên duy nhất:** nhờ một quản trị viên khác đặt lại. Nếu không còn ai, mở `data/users.json` và đổi `"role"` của một tài khoản đang dùng thành `"admin"`, hoặc xóa `users.json` để bắt đầu lại từ đầu (sẽ mất mọi tài khoản).

## Các mục chính

| Mục | Nội dung |
|---|---|
| 🏠 **Học** | 6 chương → 41 bài nhỏ. Mỗi bài gồm các thẻ lý thuyết (khái niệm, sơ đồ, bảng so sánh, mẹo nhớ) rồi 4–7 câu luyện tập. Câu sai sẽ quay lại cuối bài. Nút 🏆 cuối mỗi chương là bài kiểm tra chương. |
| 🔁 **Ôn tập** | Luyện các câu từng làm sai theo lịch lặp lại ngắt quãng (1 → 3 → 7 → 14 → 30 ngày); ôn nhanh theo chương; lật thẻ mẹo nhớ; danh sách câu hay sai nhất. |
| 📝 **Kiểm tra** | Ngân hàng ~250 câu trắc nghiệm. Đề nhanh 15 câu, đề tổng hợp 40 câu, hoặc tự chọn chương, số câu và thời gian. Chấm thang 10, thống kê theo chương, xem lại đáp án kèm giải thích, lưu lịch sử. |
| 📒 **Sổ tay** | Toàn bộ lý thuyết theo chương, có ô tìm kiếm và chế độ "chỉ hiện mẹo nhớ". |
| ⚙️ **Cài đặt** |Giao diện sáng/tối/theo hệ thống, âm thanh, mục tiêu XP mỗi ngày, xóa tiến độ. Tài khoản: đổi mật khẩu, đăng xuất. |
| 👥 **Quản trị** | Chỉ quản trị viên thấy: duyệt, khóa, xóa thành viên (xem phần Tài khoản). |

**Phím tắt:** `1`–`4` chọn đáp án · `Enter` kiểm tra/tiếp tục · `←` `→` chuyển câu khi làm bài kiểm tra · `Esc` thoát.

## Sửa hoặc thêm nội dung

- Lý thuyết và câu hỏi theo bài: `public/content/c1-c2.js`, `c3-c4.js`, `c5-c6.js`.
- Ngân hàng câu hỏi kiểm tra: `public/content/bank.js`. Mỗi câu có dạng `{ q: 'Câu hỏi', o: ['Đúng', 'Sai 1', 'Sai 2', 'Sai 3'], a: 0, why: 'Giải thích' }`. Phương án được xáo trộn khi hiển thị.
- Sau khi sửa, chỉ cần tải lại trang (F5).

## Mô hình 3D

Mục **Mô hình 3D** có 39 mô hình 3D (WebGL, thư viện three.js đi kèm, không cần Internet), chia theo tab chương:

- **Chương I:** tinh vân thành Hệ Mặt Trời, cấu tạo Trái Đất, quỹ đạo & các mùa, pha Mặt Trăng & Trái Đất dẹt, từ trường, trọng lực theo vĩ độ, GPS.
- **Chương II:** mạng tinh thể, đá xâm nhập & phun trào, vòng tuần hoàn đá, đá trầm tích, biến chất, than hóa, ranh giới mảng, đứt gãy, núi lửa, sóng địa chấn, phong hóa & đất.
- **Chương III:** vòng tuần hoàn nước, thủy triều, độ muối, thủy điện tích năng.
- **Chương IV:** các tầng khí quyển, thành phần không khí, hoàn lưu & Coriolis, gió biển – gió đất, bão, khối khí, nghịch nhiệt, điện gió.
- **Chương V:** sinh đới, chu trình carbon, phân hủy, chuỗi thức ăn & tháp năng lượng.
- **Chương VI:** biến đổi địa hình, mưa axit, tầng ozone, hiệu ứng nhà kính, phú dưỡng & khuếch đại sinh học.

Cách dùng:
- Kéo hoặc vuốt để xoay. Bấm vào mô hình rồi cuộn chuột để phóng to, hoặc dùng nút +, − ở góc phải. Nút mũi tên vòng (hoặc nhấp đúp) để về góc ban đầu.
- Bấm các **số tròn** để camera bay tới phần đó và đọc giải thích. Rê chuột vào một vật để xem tên, bấm vào để đọc chi tiết.
- Hàng nút bên dưới mô hình dùng để chạy hoặc dừng chuyển động, chọn trường hợp, kéo thanh trượt, hoặc đi qua từng bước của một quá trình.

Các mô hình cũng tự xuất hiện trong bài học liên quan (thẻ thứ 2 của bài) và trong Sổ tay. Mã nằm trong `public/models3d/`. Ghi chú kỹ thuật và quy ước khi sửa tiếp xem tại `GHI-CHU-SUA-DOI.md`.
