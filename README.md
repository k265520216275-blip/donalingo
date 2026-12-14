# donalingo

> **Lưu ý:** donalingo chỉ là **sản phẩm thử nghiệm thiết kế và nghiên cứu**, lấy cảm hứng từ cách học của Duolingo và được điều chỉnh cho phù hợp với **tiến trình học tập cá nhân**. Đây không phải sản phẩm thương mại, không liên kết hay được Duolingo bảo trợ. Nội dung bài học soạn lại từ tài liệu học phần để tự ôn tập, xem mục [Nguồn nội dung](#nguồn-nội-dung).

Web học lý thuyết đại học theo bài nhỏ: mỗi chương chia thành nhiều bài nhỏ, học vài thẻ lý thuyết rồi luyện ngay bằng câu hỏi tương tác. Có ôn tập lặp lại ngắt quãng, đề kiểm tra chấm điểm, sổ tay tra cứu, mô hình 3D, cùng hệ thống tài khoản có quản trị viên duyệt thành viên.

Chạy bằng Node.js, **không cần cài thư viện nào**. Dữ liệu lưu thành tệp JSON ngay trong thư mục dự án.

## Các môn học

| Môn | Nội dung soạn theo | Chương | Bài | Câu hỏi |
|---|---|---|---|---|
| 🌏 Khoa học Trái Đất & Môi trường | Bài giảng 6 chương của học phần, kèm 39 mô hình 3D | 6 | 41 | 305 |
| 📕 Kinh tế chính trị Mác – Lênin | Giáo trình Bộ GD&ĐT cho bậc đại học hệ không chuyên lý luận chính trị (NXB Chính trị quốc gia Sự thật, 2021) | 6 | 36 | 301 |
| 📐 Giải tích 1 | Mục lục giáo trình "Giải tích 1": hàm số một biến, giới hạn và liên tục, đạo hàm và vi phân, tích phân, chuỗi (số, hàm, luỹ thừa, Fourier) | 5 | 31 | 274 |
| ⚖️ Pháp luật đại cương | Khung giáo trình Pháp luật đại cương cho sinh viên không chuyên luật, cập nhật luật hiện hành (Hiến pháp sửa đổi 2025, BLDS 2015, BLHS 2015 sửa đổi, Bộ luật Lao động 2019…) | 6 | 36 | 300 |
| 🧮 Đại số tuyến tính | Mục lục "Bài giảng đại số tuyến tính" (3 chương). Lý thuyết và câu hỏi lấy từ bộ ôn tập tác giả tự soạn, bổ sung bài Hệ Cramer và hệ thuần nhất, công thức hiển thị bằng KaTeX | 3 | 27 | 196 |

Nội dung được tự soạn thành bản tóm tắt theo khung chương trình của từng môn, không chép nguyên văn giáo trình. Hãy đối chiếu với giáo trình và bài giảng trên lớp trước khi thi.

## Tính năng

**Học**
- Lộ trình từng chương: các bài nối tiếp nhau, mỗi chương kết thúc bằng một bài kiểm tra.
- Thẻ lý thuyết nhiều dạng: khái niệm, sơ đồ các bước, bảng so sánh, ghi nhớ nhanh, công thức, mẹo nhớ.
- Câu hỏi tương tác: trắc nghiệm, đúng/sai, điền từ, sắp xếp thứ tự, ghép cặp. Trả lời xong có giải thích ngay.
- Môn Khoa học Trái Đất có 39 mô hình 3D tương tác (three.js): xoay, phóng to, bấm vào từng phần để xem chú thích.
- Môn Giải tích 1 hiển thị ký hiệu toán bằng font toán học. Môn Đại số tuyến tính viết công thức bằng LaTeX, hiển thị bằng KaTeX (đóng gói sẵn, chạy được không cần Internet).

**Ôn tập và kiểm tra**
- Câu làm sai được đưa vào lịch ôn theo phương pháp lặp lại ngắt quãng (1 → 3 → 7 → 14 → 30 ngày).
- Ôn nhanh theo chương, lật thẻ mẹo nhớ.
- Đề kiểm tra 15 câu, 40 câu hoặc tự chọn chương, số câu và thời gian. Chấm thang điểm 10 và lưu lịch sử.
- Sổ tay: toàn bộ lý thuyết theo chương, có tìm kiếm.

**Động lực học**
- XP, chuỗi ngày học, mục tiêu XP mỗi ngày, biểu đồ 7 ngày gần nhất.
- Giao diện sáng/tối, có âm thanh và hiệu ứng (tôn trọng cài đặt giảm chuyển động).

**Tài khoản**
- Đăng ký, đăng nhập. Tài khoản mới phải chờ quản trị viên duyệt.
- Trang quản trị: lọc thành viên chờ duyệt, đang dùng, đã khóa; duyệt, khóa, mở khóa, đặt lại mật khẩu, cấp quyền quản trị, xóa. Xem XP và số bài đã học của từng người.
- Mỗi người có tiến độ riêng, đổi mật khẩu và đăng xuất trong Cài đặt.

## Chạy trên máy

Cần **Node.js 20** trở lên.

```bash
git clone https://github.com/k265520216275-blip/donalingo.git
cd donalingo
npm start
```

Trên Windows có thể nhấp đúp `start.bat`. Sau đó mở <http://localhost:8081>.

- **Tài khoản đầu tiên đăng ký ngay trên máy chủ (localhost) sẽ là quản trị viên.** Hãy tự đăng ký trước khi cho người khác vào.
- Máy khác cùng mạng Wi‑Fi/LAN vào bằng địa chỉ `http://<IP-máy-chủ>:8081` hiện trong cửa sổ dòng lệnh.

## Bản phần mềm cho một người (không cần cài Node.js)

Phần mềm donalingo chạy ngay trên máy cá nhân trong một cửa sổ riêng: **không đăng nhập, không cần Internet**, tiến độ lưu trên chính máy đó.

**Tải về:** vào trang [Releases](https://github.com/k265520216275-blip/donalingo/releases) và chọn tệp hợp với máy:

| Hệ điều hành | Tệp | Cách dùng |
|---|---|---|
| Windows 10/11 (64-bit) | `donalingo-Setup-x.y.z.exe` | Bộ cài đặt: tạo lối tắt ngoài màn hình và trong menu Start |
| Windows 10/11 (64-bit) | `donalingo-x.y.z-portable.exe` | Bản chạy luôn, không cần cài (chép vào USB được) |
| macOS (chip Apple M) | `donalingo-x.y.z-mac-arm64.dmg` | Kéo vào thư mục Applications |
| macOS (chip Intel) | `donalingo-x.y.z-mac-x64.dmg` | Kéo vào thư mục Applications |
| Linux | `donalingo-x.y.z-linux.AppImage` | Cấp quyền chạy rồi mở |

- Phần mềm chưa ký số, nên lần đầu mở Windows có thể hiện "Windows protected your PC": bấm **More info → Run anyway**. macOS: nhấp chuột phải vào ứng dụng → **Open**.
- Lần mở đầu, donalingo hỏi tên để chào bạn; đổi tên trong **Cài đặt → Tên của bạn**. Tên lưu cùng thư mục với tiến độ.
- Tiến độ học mặc định lưu ở `%APPDATA%\donalingo\data` (Windows), `~/Library/Application Support/donalingo/data` (macOS), `~/.config/donalingo/data` (Linux). **Đổi được trong Cài đặt → Nơi lưu tiến độ** (ví dụ sang ổ D, USB hoặc thư mục OneDrive): phần mềm chép tiến độ sang thư mục mới, giữ bản cũ để an toàn, rồi khởi động lại. Gỡ phần mềm hay cập nhật đều không xoá tiến độ.
- **Cập nhật:** mỗi lần mở, phần mềm kiểm tra trang Releases. Bản cài đặt Windows và Linux tự tải bản mới trong nền rồi hỏi khởi động lại (hoặc tự cài khi đóng phần mềm). Bản portable và macOS chỉ báo có bản mới và mở trang tải về. Tiến độ học không mất khi cập nhật.
- **Cài đặt → Phong cách**: chọn **Bento** (mặc định) hoặc **Donalingo gốc**.

**Tự đóng gói từ mã nguồn** (cần Node.js 20 trở lên):

```bash
npm install
npm run desktop     # chạy thử trong cửa sổ phần mềm
npm run dist:win    # tạo bộ cài và bản portable cho Windows trong thư mục dist/
```

Trên macOS dùng `npm run dist:mac`, trên Linux dùng `npm run dist:linux`. **Phát hành bản cập nhật:** sửa `"version"` trong `package.json` (ví dụ `1.2.0`), commit, rồi đẩy thẻ cùng số: `git tag v1.2.0 && git push origin main v1.2.0`. GitHub Actions tự đóng gói cả ba hệ điều hành, đăng lên Releases, và phần mềm trên máy người dùng nhận bản mới ở lần mở tiếp theo.

Không cần phần mềm mà chỉ muốn bản web một người trên máy: `npm run start:ca-nhan` rồi mở <http://localhost:8081>.

## Giao diện Bento

Phong cách Bento (theo bộ "bento" của ScreenBench) nằm trong tệp riêng `public/theme-bento.css`, nạp sau `public/styles.css` và chỉ ghi đè: nền xám đá, khối màu tím oải hương, vàng nghệ, xanh chanh, nút đen dạng viên thuốc, thanh menu điện thoại nổi màu đen. Giao diện donalingo gốc vẫn nguyên trong `styles.css`; đổi qua lại trong **Cài đặt → Phong cách**.

## Chia sẻ qua Internet

`chia-se-internet.bat` chạy máy chủ và mở một đường hầm Cloudflare (cần cài `cloudflared`), cho ra địa chỉ dạng `https://….trycloudflare.com`. Địa chỉ này đổi mỗi lần chạy lại, và máy chủ phải bật thì người khác mới vào được.

Khi triển khai lên dịch vụ host chạy Node (Render, Railway, VPS…), dùng các biến môi trường:

| Biến | Ý nghĩa |
|---|---|
| `PORT` | Cổng lắng nghe (mặc định 8081) |
| `DATA_DIR` | Thư mục lưu tài khoản và tiến độ. Nên trỏ vào ổ đĩa lưu lâu dài |
| `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_NAME` | Tạo sẵn quản trị viên lúc khởi động (mật khẩu từ 8 ký tự). Khi đặt các biến này, quy tắc "tài khoản đầu tiên là quản trị viên" bị tắt |
| `TRUST_PROXY=1` | Chạy sau proxy HTTPS: đọc IP thật của người dùng và bật cookie `Secure` |

## Bảo mật

- Mật khẩu băm bằng scrypt với muối riêng. Máy chủ không lưu mật khẩu gốc.
- Phiên đăng nhập dùng cookie `HttpOnly`, `SameSite=Strict`. Trên đĩa chỉ lưu mã băm SHA‑256 của token.
- Sai mật khẩu 8 lần trong 10 phút thì bị chặn đăng nhập 10 phút.
- API ghi dữ liệu chỉ nhận `Content-Type: application/json` để chống gửi biểu mẫu chéo trang.
- Chưa đăng nhập thì không tải được bất kỳ trang hay tệp nội dung nào, trừ trang đăng nhập.
- Thư mục `data/` (tài khoản, phiên, tiến độ) không được đưa lên Git.

## Cấu trúc thư mục

```
server.js               Máy chủ HTTP: tệp tĩnh, tài khoản, phiên, tiến độ, API quản trị
start.bat               Chạy máy chủ trên Windows
chia-se-internet.bat    Chạy máy chủ và mở đường hầm Cloudflare
public/
  index.html            Khung ứng dụng
  login.html, login.js  Trang đăng nhập và đăng ký
  app.js                Toàn bộ logic giao diện: chọn môn, học, ôn tập, kiểm tra, sổ tay, quản trị
  styles.css            Giao diện
  content/              Nội dung các môn: mỗi tệp thêm chương vào COURSE.units và câu hỏi vào BANK
  models3d/             Mô hình 3D (three.js) của môn Khoa học Trái Đất
  vendor/three/         three.js (giấy phép MIT)
  vendor/katex/         KaTeX 0.16 (giấy phép MIT) hiển thị công thức LaTeX
data/                   Tạo tự động khi chạy, không đưa lên Git
HUONG-DAN.md            Hướng dẫn sử dụng chi tiết
GHI-CHU-SUA-DOI.md      Lịch sử thay đổi và quy ước khi sửa
```

## Thêm một môn mới

1. Tạo tệp trong `public/content/`, đẩy các chương vào `COURSE.units` với `subject: '<mã môn>'`. Mỗi chương gồm các bài (`lessons`), mỗi bài có thẻ lý thuyết (`cards`) và câu hỏi (`quiz`). Câu hỏi bổ sung cho đề kiểm tra đặt vào `BANK['<mã chương>']`. Xem các tệp có sẵn để biết định dạng.
2. Thêm môn vào mảng `SUBJECTS` ở đầu `public/app.js`.
3. Thêm thẻ `<script>` của tệp nội dung vào `public/index.html`, trước `app.js`.

## Công nghệ

HTML, CSS, JavaScript thuần (không framework) · Node.js `http` · three.js cho mô hình 3D · KaTeX cho công thức · lưu trữ bằng tệp JSON.

## Nhật ký cập nhật

**Giải tích 1 theo mục lục mới**
- Xếp lại thành 5 chương: Hàm số một biến số thực · Giới hạn và sự liên tục · Đạo hàm và vi phân · Tích phân · Chuỗi.
- Thêm 13 bài mới: cách biểu thị hàm số, biến đổi và kết hợp hàm, hàm chẵn/lẻ/tuần hoàn/đơn điệu, hàm ngược, quy tắc giới hạn và định nghĩa ε–δ, giới hạn tại vô cực và tiệm cận ngang, tính công, cùng 6 bài chương Chuỗi (chuỗi số, chuỗi dương, chuỗi đan dấu, dãy hàm và chuỗi hàm, chuỗi luỹ thừa, chuỗi Fourier).
- Bỏ phần hàm nhiều biến và sup/inf vì không có trong mục lục. Các bài cũ được giữ nguyên mã nên tiến độ đã học không mất.

**Đại số tuyến tính**
- Thêm môn, xếp theo mục lục "Bài giảng đại số tuyến tính": 3 chương, lý thuyết theo dạng, công thức LaTeX hiển thị bằng KaTeX đóng gói sẵn.
- Thêm bài riêng **Hệ Cramer và hệ thuần nhất** (mục 1.6) với 3 thẻ lý thuyết và 7 câu hỏi.
- Bổ sung 65 câu hỏi để mọi bài có ít nhất 7 câu (tổng 196 câu). Mọi phép tính đã được kiểm tra lại bằng máy.

**Giao diện**
- Màn hình chọn môn: tiêu đề "Chọn môn học" thay cho lời chào; biểu tượng nét thay emoji cho từng môn; chỉ môn đang học có nút "Học tiếp", các môn khác là thẻ bấm được; ghi chú sản phẩm thử nghiệm thành dòng chữ nhạt.
- Biểu tượng các bài Đại số tuyến tính đồng bộ với các môn khác.

**Trước đó**
- Đổi tên thành donalingo, thêm 4 môn (Kinh tế chính trị, Giải tích 1, Pháp luật đại cương, Đại số tuyến tính), màn hình chọn môn sau khi đăng nhập, font toán cho Giải tích, dòng chủ quyền, ghi chú sản phẩm thử nghiệm.
- `chia-se-internet.bat` tự thử lại khi Cloudflare báo lỗi 429 và không mở máy chủ trùng.

Chi tiết từng đợt sửa và quy ước khi sửa tiếp: xem `GHI-CHU-SUA-DOI.md`.

## Tác giả

© 2026 donalingo · Phát triển bởi **Thomas Doan** cho mục đích học tập và nghiên cứu.

Đây là sản phẩm thử nghiệm thiết kế và nghiên cứu, lấy cảm hứng từ cách học của Duolingo, phù hợp với tiến trình học tập cá nhân. "Duolingo" là nhãn hiệu của Duolingo, Inc.; dự án này không liên kết với Duolingo.

## Ký số

Code signing policy: xem [CODE_SIGNING.md](CODE_SIGNING.md). donalingo đang xin chương trình ký số miễn phí của SignPath Foundation cho bộ cài Windows; khi chưa được ký, Windows có thể hiện cảnh báo SmartScreen lúc cài (bấm **More info → Run anyway**).

## Giấy phép

Mã nguồn phát hành theo [giấy phép MIT](LICENSE): được dùng, sửa và chia sẻ tự do, kể cả cho mục đích khác, miễn giữ lại dòng ghi bản quyền và nội dung giấy phép. Giấy phép này **chỉ áp dụng cho mã nguồn**, không áp dụng cho nội dung bài học trong `public/content/`.

Thư viện và tài nguyên của bên khác (Lucide, KaTeX, three.js, ScreenBench, Electron) giữ giấy phép riêng: xem [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

## Nguồn nội dung

- **Khoa học Trái Đất và Môi trường:** soạn lại từ slide bài giảng 6 chương và 2 phiếu hoạt động học tập của giảng viên học phần. Phần lớn được viết lại thành thẻ ngắn, nhưng một số định nghĩa và số liệu giữ gần nguyên văn bài giảng. Bản quyền tài liệu gốc thuộc tác giả bài giảng.
- **Kinh tế chính trị Mác – Lênin:** tự soạn theo giáo trình của Bộ GD&ĐT (2021, hệ không chuyên).
- **Đại số tuyến tính, Giải tích 1:** soạn theo mục lục bài giảng và giáo trình của học phần.
- **Pháp luật đại cương:** tự soạn theo khung giáo trình, cập nhật văn bản luật hiện hành.

Nội dung chỉ dùng để tự ôn tập, không thay thế giáo trình. Nếu bạn là tác giả tài liệu gốc và muốn chỉnh sửa hoặc gỡ phần nội dung liên quan, hãy mở một issue trên GitHub, nội dung sẽ được xử lý ngay.

donalingo không liên kết hay được Duolingo bảo trợ. "Duolingo" là nhãn hiệu của Duolingo, Inc.
