# Ghi chú sửa đổi và quy ước (bản có tài khoản)

Thư mục `web-tai-khoan` là bản tách riêng từ `web` (sau đợt 7), thêm đăng nhập và quản trị. Bài học, ôn tập, kiểm tra, mô hình 3D giống `web`. Khi sửa nội dung bài học hoặc mô hình ở một bản, hãy chép sang bản kia nếu muốn hai bản giống nhau.

Tệp này ghi lại những gì đã làm với web học và những quy ước cần giữ khi sửa tiếp. Đọc phần **Quy ước cần giữ** trước khi sửa bất cứ thứ gì.

## Lịch sử sửa đổi

### Đợt 1: dựng web học
- Web học lý thuyết kiểu Duolingo từ 6 tệp PDF chương và 2 phiếu học tập. Mỗi chương chia thành nhiều bài nhỏ, mỗi bài gồm thẻ lý thuyết rồi câu luyện tập.
- Máy chủ Node thuần (`server.js`, cổng 8080, dùng được trong mạng LAN), trang một tệp (`public/index.html` + `app.js` + `styles.css`), điều hướng bằng `#hash`.
- Tiến độ lưu ở `data/progress.json` và bản sao `progress.backup.json`.

### Đợt 2: ôn tập và kiểm tra
- Mục **Ôn tập**: lặp lại ngắt quãng (1 → 3 → 7 → 14 → 30 ngày) cho câu làm sai, ôn nhanh theo chương, thẻ mẹo nhớ, danh sách câu hay sai.
- Mục **Kiểm tra**: ngân hàng khoảng 250 câu (`content/bank.js`), đề nhanh 15 câu, đề tổng hợp 40 câu, đề tự chọn, chấm thang 10, lịch sử bài làm.

### Đợt 3: chỉnh giao diện theo unslop (chế độ chỉnh nhẹ, giữ Duolingo)
- Bỏ emoji trên khung giao diện, thay bằng icon nét (bộ lucide, hàm `ic()` trong `app.js`). Emoji chỉ còn trong nội dung bài học.
- Tiêu đề đậm tối đa 700, không viết hoa toàn bộ, không giãn chữ, không dấu chấm than.
- Logo và favicon vẽ phẳng bằng SVG.

### Đợt 4–6: mô hình 3D bằng Canvas 2D (đã thay thế ở đợt 7)
- Lần lượt có 18 mô hình (`public/models.js`, `public/models-2.js`), dùng bộ vẽ Canvas 2D tự viết.

### Đợt 7: chuyển mô hình 3D sang three.js và mở rộng lên 39 mô hình
- Thư viện three.js 0.187 (giấy phép MIT) để trong `public/vendor/three/`, chạy offline, nạp qua `importmap` trong `index.html`.
- Bộ dựng mới `public/models3d/engine.js`:
  - Một WebGLRenderer dùng chung cho mọi mô hình: vẽ từng cảnh rồi chép sang canvas 2D riêng của mô hình đó. Nhờ vậy trang Sổ tay mở nhiều mô hình cùng lúc vẫn không vượt giới hạn WebGL context.
  - Ánh sáng kiểu sa bàn: đèn trời, đèn chính có bóng đổ, đèn phụ.
  - Xoay bằng chuột hoặc vuốt. Cuộn chuột chỉ phóng to sau khi đã bấm vào mô hình, để không kẹt khi cuộn trang. Có nút phóng to, thu nhỏ và về góc ban đầu.
  - Điểm chạm đánh số: bấm vào thì camera bay tới và chú thích đổi theo. Rê chuột vào vật thì hiện tên, bấm vào thì đọc giải thích.
  - Nhãn chữ là HTML (CSS2DRenderer) nên chữ sắc nét, theo được giao diện sáng và tối.
- `public/models3d/meta.js` (script thường, nạp trước `app.js`) giữ danh mục mô hình gồm id, tên và bài học liên quan. `app.js` dùng danh mục này để chèn mô hình vào bài học và trang Mô hình 3D.
- Mô hình chia theo tệp: `c1.js`, `c2a.js`, `c2b.js`, `c3.js` (gồm cả `atmos`, `circulation`), `c4.js`, `c5.js`, `c6.js`. `index.js` nạp tất cả; một tệp lỗi không làm hỏng các tệp khác.
- Trang **Mô hình 3D** có tab theo chương thay cho danh sách nút dài.
- Đã gỡ bộ vẽ cũ `models.js`, `models-2.js`.
- Bản đồ trên quả địa cầu (`earthTexture`) vẽ từ bản đồ thô 10°, làm mờ bờ biển và thêm nhiễu để đường bờ tự nhiên. Màu sa mạc, rừng ôn đới, băng cực chuyển mềm theo vĩ độ.
- Đã kiểm tra cả 39 mô hình ở 1400×1000 và vài mô hình ở cỡ điện thoại, không có lỗi console. Trang Sổ tay chương II mở 16 mô hình cùng lúc vẫn chạy bình thường.

### Lưu ý kỹ thuật đã gặp
- Trong `engine.js`, `flow()` và `tube()` nhận cả mảng điểm lẫn đối tượng đường cong của three.js.
- Không đưa đối tượng (như `parent`) vào khóa bộ nhớ đệm vật liệu. Khóa được tạo bằng `JSON.stringify`, đối tượng vòng sẽ làm lỗi.
- Khi xóa một nhóm có nhãn HTML (CSS2DObject), phải gỡ cả phần tử nhãn khỏi DOM (`el.remove()`), nếu không nhãn sẽ còn lại trên màn hình.
- three.js 0.187 đã bỏ `PCFSoftShadowMap`. Dùng `PCFShadowMap`.
- Trình duyệt không vẽ trang ở tab nền hoặc khi khung trình duyệt bị ẩn (`startViewTransition`, `requestAnimationFrame` bị hoãn). Khi kiểm tra tự động, phải đưa tab lên trước rồi mới chụp ảnh.

### Đợt 8: bản có tài khoản (thư mục `web-tai-khoan`)
- `server.js` viết lại: tài khoản (`data/users.json`), phiên đăng nhập bằng cookie `sid` (HttpOnly, SameSite=Strict, 30 ngày; trong `data/sessions.json` chỉ lưu mã băm SHA-256 của token), tiến độ riêng từng người `data/progress/<id>.json`.
- Chưa đăng nhập thì mọi trang và tệp đều bị chặn, trừ `login.html`, `login.js`, `styles.css`. Trang HTML chuyển về `/login.html`, tệp khác trả 401.
- **Quy trình:** tài khoản đầu tiên là quản trị viên. Các tài khoản sau ở trạng thái `pending` cho tới khi được duyệt. Trạng thái `blocked` thì phiên bị xóa ngay.
- **API:**
  - Chung: `/api/register`, `/api/login`, `/api/logout`, `/api/me`, `/api/password`, `/api/progress`.
  - Quản trị: `GET /api/admin/users`, `POST /api/admin/users/<id>` với `action` là approve, block, make-admin, make-member, reset-password hoặc delete.
- **Bảo vệ:**
  - Mật khẩu băm scrypt kèm muối riêng.
  - Chặn 8 lần sai trong 10 phút.
  - POST/PUT chỉ nhận `Content-Type: application/json` (chống gửi biểu mẫu chéo trang).
  - Chặn đường dẫn thoát khỏi `public`.
  - Không tự khóa, xóa hay bỏ quyền chính mình. Luôn còn ít nhất một quản trị viên.
- **Giao diện:**
  - `login.html` + `login.js`: hai tab Đăng nhập và Đăng ký.
  - `app.js`: biến `ME`, mục **Quản trị** (`#admin`, hàm `viewAdmin`) chỉ hiện với quản trị viên, khung tài khoản trong Cài đặt, hộp đổi mật khẩu, hộp đặt lại mật khẩu.
  - Bộ nhớ tạm trong trình duyệt tách theo tài khoản (`tdx-progress-<id>`).
- Mặc định cổng 8081. Biến môi trường `DATA_DIR` cho phép dùng thư mục dữ liệu khác (dùng khi kiểm thử).
- Đã kiểm thử tự động 35 bước: đăng ký, duyệt, khóa, mở khóa, đặt lại và đổi mật khẩu, chặn đoán mật khẩu, phân quyền, tiến độ tách riêng, xóa. Đã thử thêm giao diện trên trình duyệt.

### Đợt 9: chia sẻ qua Internet
- Mã nguồn lên GitHub, repo riêng tư `k265520216275-blip/donalingo`. `.gitignore` loại `data/`.
- Thêm `package.json` (`npm start`), `README.md`, `chia-se-internet.bat` (máy chủ + `cloudflared tunnel --url http://localhost:8081`).
- `server.js`:
  - Tài khoản đầu tiên chỉ thành quản trị viên khi đăng ký trực tiếp từ `localhost`, không qua proxy (hàm `isLocalDirect`).
  - `TRUST_PROXY=1`: đọc IP từ `CF-Connecting-IP` hoặc `X-Forwarded-For`; cookie thêm `Secure` khi truy cập bằng HTTPS.
  - `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_NAME`: tạo sẵn quản trị viên khi chạy trên dịch vụ host. Khi đặt biến này, quy tắc tài khoản đầu tiên bị tắt.
  - `/healthz` trả `{ok:true}` không cần đăng nhập.

### Đợt 10: nhiều môn học, đổi tên thành donalingo
- Đổi tên web thành **donalingo** (tiêu đề, logo chữ "d" nền xanh, favicon, trang đăng nhập, máy chủ, tệp .bat). Khóa lưu trong trình duyệt vẫn giữ tiền tố `tdx-` để không mất tiến độ cũ.
- **Nhiều môn.** Mỗi chương có trường `subject` (mặc định `'tdmt'`). Danh sách môn nằm trong mảng `SUBJECTS` đầu `app.js`:
  - `tdmt` Khoa học Trái Đất & Môi trường (c1–c6, có mô hình 3D)
  - `ktct` Kinh tế chính trị Mác – Lênin (k1–k6, `content/ktct-*.js`)
  - `gt1` Giải tích 1 (g1–g5, `content/gt1.js`)
  - `pldc` Pháp luật đại cương (p1–p6, `content/pldc-*.js`)
- `UNITS`, `LESSONS` chỉ chứa chương và bài của môn đang chọn (`useSubject`). `ALL_UNITS`, `ALL_LESSONS`, `QUESTIONS` chứa mọi môn. Ôn tập, kiểm tra, lịch sử điểm, sổ tay, số bài đã học tính theo môn. XP, chuỗi ngày, mục tiêu ngày tính chung. Môn đang chọn lưu ở `S.settings.subject`.
- **Màn hình chọn môn** `#mon`: mở đầu tiên khi vào web (hash rỗng) và ngay sau khi đăng nhập. Màn hình này ẩn thanh menu, khung bên phải. Trong lúc học, thanh "môn · Đổi môn" phía trên dẫn về `#mon`. Mục Mô hình 3D chỉ hiện ở môn `tdmt`.
- **Font toán cho Giải tích:** class `subj-gt1` trên `body`, biến CSS `--math` (Cambria Math, STIX Two Math, Latin Modern Math, serif) áp dụng cho công thức, nội dung thẻ, câu hỏi, đáp án.
- **Dòng chủ quyền:** "© 2026 donalingo · Phát triển bởi Thomas Doan cho mục đích học tập và nghiên cứu". Ở trang đăng nhập nằm cuối trang. Trong web nằm cuối thanh menu trái; khi menu thu gọn (≤ 1100px) và ở màn hình chọn môn thì hiện ở cuối nội dung.
- Nội dung 3 môn mới do Claude tự soạn theo khung chương trình (không có tài liệu gốc trong thư mục), cần đối chiếu giáo trình. Các điểm nên kiểm tra lại: danh sách giải pháp thích ứng CMCN 4.0 (k6l4); thứ bậc văn bản QPPL theo Luật 2025 (p2l6); hệ thống tòa án sau 1/7/2025; các tội bỏ tử hình theo BLHS sửa đổi 2025; hình thức kỷ luật công chức theo luật 2025; quy ước tên lồi/lõm (g2l7).

### Đợt 11: môn Đại số tuyến tính, KaTeX
- Môn `dstt` (d1–d3, `content/dstt-1-3.js`), xếp theo mục lục "Bài giảng đại số tuyến tính":
  - Chương 1 Hệ phương trình tuyến tính – Ma trận – Định thức (7 bài)
  - Chương 2 Không gian véc tơ và ánh xạ tuyến tính (11 bài)
  - Chương 3 Giá trị riêng, véc tơ riêng và dạng toàn phương (8 bài, mở đầu bằng tích vô hướng)
- Nội dung lấy từ bộ ôn tập OnTap_DSTT (Google Apps Script, 26 dạng lý thuyết, 131 câu) bằng bộ chuyển đổi một lần: lý thuyết mỗi dạng thành 1 bài, câu hỏi của dạng đó thành phần luyện tập. Thẻ lý thuyết dùng loại mới `{ t: 'html', html }` (HTML tin cậy, đã lọc chỉ giữ thẻ định dạng; dấu < trong công thức đã đổi thành &lt;). Câu hỏi bỏ thẻ <b>/<br>, giữ LaTeX.
- **KaTeX 0.16.11** đóng gói ở `public/vendor/katex` (chỉ font woff2). Môn có `tex: true` trong `SUBJECTS` tự dựng công thức `$...$` và `$$...$$` trong `#view` và `#stage` nhờ MutationObserver (hàm `typeset`). Máy chủ thêm kiểu `.woff2`.

### Đợt 12: bổ sung Đại số tuyến tính, chỉnh nhẹ màn hình chọn môn
- Bài mới `d1l8` "Hệ Cramer và hệ thuần nhất" trong `content/dstt-cramer.js` (chèn sau `d1l6`).
- Câu hỏi bổ sung: `content/dstt-them-a.js` (chương 1, 3) và `content/dstt-them-b.js` (chương 2) đẩy thêm vào `quiz` của từng bài để bài nào cũng có ít nhất 7 câu. Tổng 196 câu.
- `dstt-1-3.js` không còn sinh lại bằng bộ chuyển đổi: biểu tượng một số bài đã sửa tay (d1l2, d1l3, d2l7, d3l3, d3l4, d3l7).
- Unslop chỉnh nhẹ: `SUBJECTS[].icon` giờ là tên biểu tượng nét (earth, coins, spline, scale, grid) vẽ bằng `ic()`; tiêu đề "Chọn môn học"; chỉ môn đang học có nút xanh; ghi chú thử nghiệm bỏ khung viền.

### Đợt 13: Giải tích 1 theo mục lục giáo trình mới (5 chương)
- Gộp `gt1-1-2.js` và `gt1-3-4.js` thành một tệp `content/gt1.js` (đã xoá hai tệp cũ), dựng bằng một script một lần:
  - g1 Hàm số một biến số thực: g1n1, g1l2, g1n2, g1n3, g1n4
  - g2 Giới hạn và sự liên tục: g1l3, g1l4, g2n1, g1l6, g2n2, g1l5 (ngân hàng câu cũ của chương g1)
  - g3 Đạo hàm và vi phân: g2l1–g2l4, g2l6, g2l5, g2l7 (ngân hàng cũ g2)
  - g4 Tích phân: g3l4, g3l1, g3l2, g3l6, g4n1 (tính công), g3l3, g3l5 (ngân hàng cũ g3)
  - g5 Chuỗi: g5n1–g5n6 (ngân hàng mới)
- Mã bài cũ giữ nguyên (g1l*, g2l*, g3l* nay nằm ở chương khác) để tiến độ không mất; bài mới có mã `*n*`. Mã chương g1–g5 đổi nghĩa, nên lịch sử đề kiểm tra cũ của môn Giải tích có thể hiện tên chương khác.
- Bỏ bài g1l1 (sup/inf) và toàn bộ chương hàm nhiều biến (g4 cũ) vì không có trong mục lục.

## Quy ước cần giữ

### Nội dung
- Dữ kiện chỉ lấy từ bài học trong `public/content/*.js`, tức là từ slide. Không bịa số liệu. Kiến thức chung (cách vẽ, cơ chế phổ thông) thì được dùng, nhưng phải ghi rõ trong chú thích khi bài học không nói tới.
- Tỉ lệ phóng đại (vỏ Trái Đất, chỗ phình thủy triều, tầng ozone, khoảng cách hành tinh…) phải được nói rõ trong chú thích.
- Văn bản giao diện bằng tiếng Việt. Không emoji trên khung giao diện, không dấu chấm than. Nhãn và nút ngắn, không có dấu chấm cuối; chỉ đoạn văn nhiều câu mới có dấu chấm.

### Giao diện (unslop, chỉnh nhẹ giữ Duolingo)
- Khung giao diện yên tĩnh: dùng các biến màu trong `styles.css` (`--text`, `--muted`, `--line`, `--card`, `--soft`, `--green`, `--blue`…). Không thêm gradient nhiều màu, không quầng sáng màu, không chữ gradient.
- Màu sắc phong phú chỉ dành cho "điểm nhấn": mô hình 3D và nội dung bài.
- Icon: bộ lucide nét 1.75, cỡ 18px, qua hàm `ic()` hoặc thuộc tính `data-ic`.
- Chữ đậm tối đa 700 cho tiêu đề, 600 cho nhãn. Không viết hoa toàn bộ, không giãn chữ.
- Hiệu ứng chuyển động chỉ để giải thích: không lặp vô cớ, không nảy. Tôn trọng `prefers-reduced-motion` (mô hình không tự chạy khi người dùng tắt chuyển động).
- Khoảng cách theo lưới 4px.

### Mô hình 3D
- Thêm mô hình mới:
  1. Thêm `{ id, title, lessons }` vào `models3d/meta.js`, đúng thứ tự chương.
  2. Viết `def('id', { view, anim, setup(c) { … } })` trong tệp chương tương ứng.
  3. Tăng số `?v=` trong `index.html`.
- Mỗi mô hình có: một chú thích nền 2–4 câu qua `c.base()`; 3–5 điểm chạm đánh số qua `c.spot()` với giải thích lấy từ bài; `c.pick()` trên các vật chính; tối đa khoảng 6 nhãn; ít nhất một tương tác thật (`ui.seg`, `ui.toggle`, `ui.range`, `ui.steps`, `ui.play`).
- Phong cách sa bàn: vật liệu mờ, khối cắt lộ lớp, có bóng đổ (`c.ground()`), màu tự nhiên dịu. Một màu cam nhấn `#ff9600` cho dòng chảy và mũi tên.
- Mọi thứ phải nằm gọn trong khung ở tỉ lệ 4:3 (máy tính) và 1:1 (điện thoại).
- Không sửa `engine.js` cho riêng một mô hình. Tính năng dùng chung thì thêm vào engine, tính năng riêng thì viết trong tệp chương.
- Hàm `frame(dt, dtReal)` trả về từ `setup`: `dt` bằng 0 khi đang dừng, `dtReal` luôn chạy (dùng cho chuyển cảnh, camera).

### Tài khoản (bản `web-tai-khoan`)
- Không lưu mật khẩu gốc ở bất kỳ đâu. Không ghi mật khẩu ra log.
- Mọi API mới phải kiểm tra `currentUser(req)`. API quản trị phải kiểm tra `role === 'admin'`.
- POST/PUT mới đọc body qua `readBody`, để giữ kiểm tra `application/json`.
- Tệp nào cần mở khi chưa đăng nhập thì thêm vào `PUBLIC_FILES` trong `server.js`. Đừng thêm tệp nội dung bài học vào đó.
- Thay đổi cấu trúc `users.json` phải giữ tương thích với tài khoản cũ.

- Không đưa `data/` lên Git. Không nới lỏng `isLocalDirect`: đó là chỗ chặn người lạ chiếm quyền quản trị qua Internet.

### Nhiều môn
- Thêm môn: tệp `content/<môn>-*.js` đẩy chương vào `COURSE.units` với `subject`, mã chương và mã bài không trùng môn khác; câu hỏi thêm vào `BANK[mã chương]` bằng `(window.BANK ||= {})`; thêm vào `SUBJECTS`; thêm `<script>` vào `index.html` sau `bank.js` (vì `bank.js` gán lại `window.BANK`) và trước `app.js`.
- Hàm nào hiển thị theo môn phải dùng `UNITS`/`LESSONS`; tra cứu theo mã dùng `unitById`/`lessonById` (tìm trong mọi môn).
- Giữ dòng chủ quyền ở trang đăng nhập và thanh menu.
- Biểu tượng môn trong `SUBJECTS` là tên trong `ICONS` (biểu tượng nét), không dùng emoji. Emoji chỉ dùng trên nút bài học của lộ trình (chất Duolingo).
- Môn có công thức LaTeX: đặt `tex: true` trong `SUBJECTS`; viết `$...# Ghi chú sửa đổi và quy ước (bản có tài khoản)

Thư mục `web-tai-khoan` là bản tách riêng từ `web` (sau đợt 7), thêm đăng nhập và quản trị. Bài học, ôn tập, kiểm tra, mô hình 3D giống `web`. Khi sửa nội dung bài học hoặc mô hình ở một bản, hãy chép sang bản kia nếu muốn hai bản giống nhau.

Tệp này ghi lại những gì đã làm với web học và những quy ước cần giữ khi sửa tiếp. Đọc phần **Quy ước cần giữ** trước khi sửa bất cứ thứ gì.

## Lịch sử sửa đổi

### Đợt 1: dựng web học
- Web học lý thuyết kiểu Duolingo từ 6 tệp PDF chương và 2 phiếu học tập. Mỗi chương chia thành nhiều bài nhỏ, mỗi bài gồm thẻ lý thuyết rồi câu luyện tập.
- Máy chủ Node thuần (`server.js`, cổng 8080, dùng được trong mạng LAN), trang một tệp (`public/index.html` + `app.js` + `styles.css`), điều hướng bằng `#hash`.
- Tiến độ lưu ở `data/progress.json` và bản sao `progress.backup.json`.

### Đợt 2: ôn tập và kiểm tra
- Mục **Ôn tập**: lặp lại ngắt quãng (1 → 3 → 7 → 14 → 30 ngày) cho câu làm sai, ôn nhanh theo chương, thẻ mẹo nhớ, danh sách câu hay sai.
- Mục **Kiểm tra**: ngân hàng khoảng 250 câu (`content/bank.js`), đề nhanh 15 câu, đề tổng hợp 40 câu, đề tự chọn, chấm thang 10, lịch sử bài làm.

### Đợt 3: chỉnh giao diện theo unslop (chế độ chỉnh nhẹ, giữ Duolingo)
- Bỏ emoji trên khung giao diện, thay bằng icon nét (bộ lucide, hàm `ic()` trong `app.js`). Emoji chỉ còn trong nội dung bài học.
- Tiêu đề đậm tối đa 700, không viết hoa toàn bộ, không giãn chữ, không dấu chấm than.
- Logo và favicon vẽ phẳng bằng SVG.

### Đợt 4–6: mô hình 3D bằng Canvas 2D (đã thay thế ở đợt 7)
- Lần lượt có 18 mô hình (`public/models.js`, `public/models-2.js`), dùng bộ vẽ Canvas 2D tự viết.

### Đợt 7: chuyển mô hình 3D sang three.js và mở rộng lên 39 mô hình
- Thư viện three.js 0.187 (giấy phép MIT) để trong `public/vendor/three/`, chạy offline, nạp qua `importmap` trong `index.html`.
- Bộ dựng mới `public/models3d/engine.js`:
  - Một WebGLRenderer dùng chung cho mọi mô hình: vẽ từng cảnh rồi chép sang canvas 2D riêng của mô hình đó. Nhờ vậy trang Sổ tay mở nhiều mô hình cùng lúc vẫn không vượt giới hạn WebGL context.
  - Ánh sáng kiểu sa bàn: đèn trời, đèn chính có bóng đổ, đèn phụ.
  - Xoay bằng chuột hoặc vuốt. Cuộn chuột chỉ phóng to sau khi đã bấm vào mô hình, để không kẹt khi cuộn trang. Có nút phóng to, thu nhỏ và về góc ban đầu.
  - Điểm chạm đánh số: bấm vào thì camera bay tới và chú thích đổi theo. Rê chuột vào vật thì hiện tên, bấm vào thì đọc giải thích.
  - Nhãn chữ là HTML (CSS2DRenderer) nên chữ sắc nét, theo được giao diện sáng và tối.
- `public/models3d/meta.js` (script thường, nạp trước `app.js`) giữ danh mục mô hình gồm id, tên và bài học liên quan. `app.js` dùng danh mục này để chèn mô hình vào bài học và trang Mô hình 3D.
- Mô hình chia theo tệp: `c1.js`, `c2a.js`, `c2b.js`, `c3.js` (gồm cả `atmos`, `circulation`), `c4.js`, `c5.js`, `c6.js`. `index.js` nạp tất cả; một tệp lỗi không làm hỏng các tệp khác.
- Trang **Mô hình 3D** có tab theo chương thay cho danh sách nút dài.
- Đã gỡ bộ vẽ cũ `models.js`, `models-2.js`.
- Bản đồ trên quả địa cầu (`earthTexture`) vẽ từ bản đồ thô 10°, làm mờ bờ biển và thêm nhiễu để đường bờ tự nhiên. Màu sa mạc, rừng ôn đới, băng cực chuyển mềm theo vĩ độ.
- Đã kiểm tra cả 39 mô hình ở 1400×1000 và vài mô hình ở cỡ điện thoại, không có lỗi console. Trang Sổ tay chương II mở 16 mô hình cùng lúc vẫn chạy bình thường.

### Lưu ý kỹ thuật đã gặp
- Trong `engine.js`, `flow()` và `tube()` nhận cả mảng điểm lẫn đối tượng đường cong của three.js.
- Không đưa đối tượng (như `parent`) vào khóa bộ nhớ đệm vật liệu. Khóa được tạo bằng `JSON.stringify`, đối tượng vòng sẽ làm lỗi.
- Khi xóa một nhóm có nhãn HTML (CSS2DObject), phải gỡ cả phần tử nhãn khỏi DOM (`el.remove()`), nếu không nhãn sẽ còn lại trên màn hình.
- three.js 0.187 đã bỏ `PCFSoftShadowMap`. Dùng `PCFShadowMap`.
- Trình duyệt không vẽ trang ở tab nền hoặc khi khung trình duyệt bị ẩn (`startViewTransition`, `requestAnimationFrame` bị hoãn). Khi kiểm tra tự động, phải đưa tab lên trước rồi mới chụp ảnh.

### Đợt 8: bản có tài khoản (thư mục `web-tai-khoan`)
- `server.js` viết lại: tài khoản (`data/users.json`), phiên đăng nhập bằng cookie `sid` (HttpOnly, SameSite=Strict, 30 ngày; trong `data/sessions.json` chỉ lưu mã băm SHA-256 của token), tiến độ riêng từng người `data/progress/<id>.json`.
- Chưa đăng nhập thì mọi trang và tệp đều bị chặn, trừ `login.html`, `login.js`, `styles.css`. Trang HTML chuyển về `/login.html`, tệp khác trả 401.
- **Quy trình:** tài khoản đầu tiên là quản trị viên. Các tài khoản sau ở trạng thái `pending` cho tới khi được duyệt. Trạng thái `blocked` thì phiên bị xóa ngay.
- **API:**
  - Chung: `/api/register`, `/api/login`, `/api/logout`, `/api/me`, `/api/password`, `/api/progress`.
  - Quản trị: `GET /api/admin/users`, `POST /api/admin/users/<id>` với `action` là approve, block, make-admin, make-member, reset-password hoặc delete.
- **Bảo vệ:**
  - Mật khẩu băm scrypt kèm muối riêng.
  - Chặn 8 lần sai trong 10 phút.
  - POST/PUT chỉ nhận `Content-Type: application/json` (chống gửi biểu mẫu chéo trang).
  - Chặn đường dẫn thoát khỏi `public`.
  - Không tự khóa, xóa hay bỏ quyền chính mình. Luôn còn ít nhất một quản trị viên.
- **Giao diện:**
  - `login.html` + `login.js`: hai tab Đăng nhập và Đăng ký.
  - `app.js`: biến `ME`, mục **Quản trị** (`#admin`, hàm `viewAdmin`) chỉ hiện với quản trị viên, khung tài khoản trong Cài đặt, hộp đổi mật khẩu, hộp đặt lại mật khẩu.
  - Bộ nhớ tạm trong trình duyệt tách theo tài khoản (`tdx-progress-<id>`).
- Mặc định cổng 8081. Biến môi trường `DATA_DIR` cho phép dùng thư mục dữ liệu khác (dùng khi kiểm thử).
- Đã kiểm thử tự động 35 bước: đăng ký, duyệt, khóa, mở khóa, đặt lại và đổi mật khẩu, chặn đoán mật khẩu, phân quyền, tiến độ tách riêng, xóa. Đã thử thêm giao diện trên trình duyệt.

### Đợt 9: chia sẻ qua Internet
- Mã nguồn lên GitHub, repo riêng tư `k265520216275-blip/donalingo`. `.gitignore` loại `data/`.
- Thêm `package.json` (`npm start`), `README.md`, `chia-se-internet.bat` (máy chủ + `cloudflared tunnel --url http://localhost:8081`).
- `server.js`:
  - Tài khoản đầu tiên chỉ thành quản trị viên khi đăng ký trực tiếp từ `localhost`, không qua proxy (hàm `isLocalDirect`).
  - `TRUST_PROXY=1`: đọc IP từ `CF-Connecting-IP` hoặc `X-Forwarded-For`; cookie thêm `Secure` khi truy cập bằng HTTPS.
  - `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_NAME`: tạo sẵn quản trị viên khi chạy trên dịch vụ host. Khi đặt biến này, quy tắc tài khoản đầu tiên bị tắt.
  - `/healthz` trả `{ok:true}` không cần đăng nhập.

### Đợt 10: nhiều môn học, đổi tên thành donalingo
- Đổi tên web thành **donalingo** (tiêu đề, logo chữ "d" nền xanh, favicon, trang đăng nhập, máy chủ, tệp .bat). Khóa lưu trong trình duyệt vẫn giữ tiền tố `tdx-` để không mất tiến độ cũ.
- **Nhiều môn.** Mỗi chương có trường `subject` (mặc định `'tdmt'`). Danh sách môn nằm trong mảng `SUBJECTS` đầu `app.js`:
  - `tdmt` Khoa học Trái Đất & Môi trường (c1–c6, có mô hình 3D)
  - `ktct` Kinh tế chính trị Mác – Lênin (k1–k6, `content/ktct-*.js`)
  - `gt1` Giải tích 1 (g1–g5, `content/gt1.js`)
  - `pldc` Pháp luật đại cương (p1–p6, `content/pldc-*.js`)
- `UNITS`, `LESSONS` chỉ chứa chương và bài của môn đang chọn (`useSubject`). `ALL_UNITS`, `ALL_LESSONS`, `QUESTIONS` chứa mọi môn. Ôn tập, kiểm tra, lịch sử điểm, sổ tay, số bài đã học tính theo môn. XP, chuỗi ngày, mục tiêu ngày tính chung. Môn đang chọn lưu ở `S.settings.subject`.
- **Màn hình chọn môn** `#mon`: mở đầu tiên khi vào web (hash rỗng) và ngay sau khi đăng nhập. Màn hình này ẩn thanh menu, khung bên phải. Trong lúc học, thanh "môn · Đổi môn" phía trên dẫn về `#mon`. Mục Mô hình 3D chỉ hiện ở môn `tdmt`.
- **Font toán cho Giải tích:** class `subj-gt1` trên `body`, biến CSS `--math` (Cambria Math, STIX Two Math, Latin Modern Math, serif) áp dụng cho công thức, nội dung thẻ, câu hỏi, đáp án.
- **Dòng chủ quyền:** "© 2026 donalingo · Phát triển bởi Thomas Doan cho mục đích học tập và nghiên cứu". Ở trang đăng nhập nằm cuối trang. Trong web nằm cuối thanh menu trái; khi menu thu gọn (≤ 1100px) và ở màn hình chọn môn thì hiện ở cuối nội dung.
- Nội dung 3 môn mới do Claude tự soạn theo khung chương trình (không có tài liệu gốc trong thư mục), cần đối chiếu giáo trình. Các điểm nên kiểm tra lại: danh sách giải pháp thích ứng CMCN 4.0 (k6l4); thứ bậc văn bản QPPL theo Luật 2025 (p2l6); hệ thống tòa án sau 1/7/2025; các tội bỏ tử hình theo BLHS sửa đổi 2025; hình thức kỷ luật công chức theo luật 2025; quy ước tên lồi/lõm (g2l7).

### Đợt 11: môn Đại số tuyến tính, KaTeX
- Môn `dstt` (d1–d3, `content/dstt-1-3.js`), xếp theo mục lục "Bài giảng đại số tuyến tính":
  - Chương 1 Hệ phương trình tuyến tính – Ma trận – Định thức (7 bài)
  - Chương 2 Không gian véc tơ và ánh xạ tuyến tính (11 bài)
  - Chương 3 Giá trị riêng, véc tơ riêng và dạng toàn phương (8 bài, mở đầu bằng tích vô hướng)
- Nội dung lấy từ bộ ôn tập OnTap_DSTT (Google Apps Script, 26 dạng lý thuyết, 131 câu) bằng bộ chuyển đổi một lần: lý thuyết mỗi dạng thành 1 bài, câu hỏi của dạng đó thành phần luyện tập. Thẻ lý thuyết dùng loại mới `{ t: 'html', html }` (HTML tin cậy, đã lọc chỉ giữ thẻ định dạng; dấu < trong công thức đã đổi thành &lt;). Câu hỏi bỏ thẻ <b>/<br>, giữ LaTeX.
- **KaTeX 0.16.11** đóng gói ở `public/vendor/katex` (chỉ font woff2). Môn có `tex: true` trong `SUBJECTS` tự dựng công thức `$...$` và `$$...$$` trong `#view` và `#stage` nhờ MutationObserver (hàm `typeset`). Máy chủ thêm kiểu `.woff2`.

## Quy ước cần giữ

### Nội dung
- Dữ kiện chỉ lấy từ bài học trong `public/content/*.js`, tức là từ slide. Không bịa số liệu. Kiến thức chung (cách vẽ, cơ chế phổ thông) thì được dùng, nhưng phải ghi rõ trong chú thích khi bài học không nói tới.
- Tỉ lệ phóng đại (vỏ Trái Đất, chỗ phình thủy triều, tầng ozone, khoảng cách hành tinh…) phải được nói rõ trong chú thích.
- Văn bản giao diện bằng tiếng Việt. Không emoji trên khung giao diện, không dấu chấm than. Nhãn và nút ngắn, không có dấu chấm cuối; chỉ đoạn văn nhiều câu mới có dấu chấm.

### Giao diện (unslop, chỉnh nhẹ giữ Duolingo)
- Khung giao diện yên tĩnh: dùng các biến màu trong `styles.css` (`--text`, `--muted`, `--line`, `--card`, `--soft`, `--green`, `--blue`…). Không thêm gradient nhiều màu, không quầng sáng màu, không chữ gradient.
- Màu sắc phong phú chỉ dành cho "điểm nhấn": mô hình 3D và nội dung bài.
- Icon: bộ lucide nét 1.75, cỡ 18px, qua hàm `ic()` hoặc thuộc tính `data-ic`.
- Chữ đậm tối đa 700 cho tiêu đề, 600 cho nhãn. Không viết hoa toàn bộ, không giãn chữ.
- Hiệu ứng chuyển động chỉ để giải thích: không lặp vô cớ, không nảy. Tôn trọng `prefers-reduced-motion` (mô hình không tự chạy khi người dùng tắt chuyển động).
- Khoảng cách theo lưới 4px.

### Mô hình 3D
- Thêm mô hình mới:
  1. Thêm `{ id, title, lessons }` vào `models3d/meta.js`, đúng thứ tự chương.
  2. Viết `def('id', { view, anim, setup(c) { … } })` trong tệp chương tương ứng.
  3. Tăng số `?v=` trong `index.html`.
- Mỗi mô hình có: một chú thích nền 2–4 câu qua `c.base()`; 3–5 điểm chạm đánh số qua `c.spot()` với giải thích lấy từ bài; `c.pick()` trên các vật chính; tối đa khoảng 6 nhãn; ít nhất một tương tác thật (`ui.seg`, `ui.toggle`, `ui.range`, `ui.steps`, `ui.play`).
- Phong cách sa bàn: vật liệu mờ, khối cắt lộ lớp, có bóng đổ (`c.ground()`), màu tự nhiên dịu. Một màu cam nhấn `#ff9600` cho dòng chảy và mũi tên.
- Mọi thứ phải nằm gọn trong khung ở tỉ lệ 4:3 (máy tính) và 1:1 (điện thoại).
- Không sửa `engine.js` cho riêng một mô hình. Tính năng dùng chung thì thêm vào engine, tính năng riêng thì viết trong tệp chương.
- Hàm `frame(dt, dtReal)` trả về từ `setup`: `dt` bằng 0 khi đang dừng, `dtReal` luôn chạy (dùng cho chuyển cảnh, camera).

### Tài khoản (bản `web-tai-khoan`)
- Không lưu mật khẩu gốc ở bất kỳ đâu. Không ghi mật khẩu ra log.
- Mọi API mới phải kiểm tra `currentUser(req)`. API quản trị phải kiểm tra `role === 'admin'`.
- POST/PUT mới đọc body qua `readBody`, để giữ kiểm tra `application/json`.
- Tệp nào cần mở khi chưa đăng nhập thì thêm vào `PUBLIC_FILES` trong `server.js`. Đừng thêm tệp nội dung bài học vào đó.
- Thay đổi cấu trúc `users.json` phải giữ tương thích với tài khoản cũ.

- Không đưa `data/` lên Git. Không nới lỏng `isLocalDirect`: đó là chỗ chặn người lạ chiếm quyền quản trị qua Internet.

### Nhiều môn
- Thêm môn: tệp `content/<môn>-*.js` đẩy chương vào `COURSE.units` với `subject`, mã chương và mã bài không trùng môn khác; câu hỏi thêm vào `BANK[mã chương]` bằng `(window.BANK ||= {})`; thêm vào `SUBJECTS`; thêm `<script>` vào `index.html` sau `bank.js` (vì `bank.js` gán lại `window.BANK`) và trước `app.js`.
- Hàm nào hiển thị theo môn phải dùng `UNITS`/`LESSONS`; tra cứu theo mã dùng `unitById`/`lessonById` (tìm trong mọi môn).
 trong chuỗi, nhớ nhân đôi dấu `\\` trong chuỗi JS. Không dùng `# Ghi chú sửa đổi và quy ước (bản có tài khoản)

Thư mục `web-tai-khoan` là bản tách riêng từ `web` (sau đợt 7), thêm đăng nhập và quản trị. Bài học, ôn tập, kiểm tra, mô hình 3D giống `web`. Khi sửa nội dung bài học hoặc mô hình ở một bản, hãy chép sang bản kia nếu muốn hai bản giống nhau.

Tệp này ghi lại những gì đã làm với web học và những quy ước cần giữ khi sửa tiếp. Đọc phần **Quy ước cần giữ** trước khi sửa bất cứ thứ gì.

## Lịch sử sửa đổi

### Đợt 1: dựng web học
- Web học lý thuyết kiểu Duolingo từ 6 tệp PDF chương và 2 phiếu học tập. Mỗi chương chia thành nhiều bài nhỏ, mỗi bài gồm thẻ lý thuyết rồi câu luyện tập.
- Máy chủ Node thuần (`server.js`, cổng 8080, dùng được trong mạng LAN), trang một tệp (`public/index.html` + `app.js` + `styles.css`), điều hướng bằng `#hash`.
- Tiến độ lưu ở `data/progress.json` và bản sao `progress.backup.json`.

### Đợt 2: ôn tập và kiểm tra
- Mục **Ôn tập**: lặp lại ngắt quãng (1 → 3 → 7 → 14 → 30 ngày) cho câu làm sai, ôn nhanh theo chương, thẻ mẹo nhớ, danh sách câu hay sai.
- Mục **Kiểm tra**: ngân hàng khoảng 250 câu (`content/bank.js`), đề nhanh 15 câu, đề tổng hợp 40 câu, đề tự chọn, chấm thang 10, lịch sử bài làm.

### Đợt 3: chỉnh giao diện theo unslop (chế độ chỉnh nhẹ, giữ Duolingo)
- Bỏ emoji trên khung giao diện, thay bằng icon nét (bộ lucide, hàm `ic()` trong `app.js`). Emoji chỉ còn trong nội dung bài học.
- Tiêu đề đậm tối đa 700, không viết hoa toàn bộ, không giãn chữ, không dấu chấm than.
- Logo và favicon vẽ phẳng bằng SVG.

### Đợt 4–6: mô hình 3D bằng Canvas 2D (đã thay thế ở đợt 7)
- Lần lượt có 18 mô hình (`public/models.js`, `public/models-2.js`), dùng bộ vẽ Canvas 2D tự viết.

### Đợt 7: chuyển mô hình 3D sang three.js và mở rộng lên 39 mô hình
- Thư viện three.js 0.187 (giấy phép MIT) để trong `public/vendor/three/`, chạy offline, nạp qua `importmap` trong `index.html`.
- Bộ dựng mới `public/models3d/engine.js`:
  - Một WebGLRenderer dùng chung cho mọi mô hình: vẽ từng cảnh rồi chép sang canvas 2D riêng của mô hình đó. Nhờ vậy trang Sổ tay mở nhiều mô hình cùng lúc vẫn không vượt giới hạn WebGL context.
  - Ánh sáng kiểu sa bàn: đèn trời, đèn chính có bóng đổ, đèn phụ.
  - Xoay bằng chuột hoặc vuốt. Cuộn chuột chỉ phóng to sau khi đã bấm vào mô hình, để không kẹt khi cuộn trang. Có nút phóng to, thu nhỏ và về góc ban đầu.
  - Điểm chạm đánh số: bấm vào thì camera bay tới và chú thích đổi theo. Rê chuột vào vật thì hiện tên, bấm vào thì đọc giải thích.
  - Nhãn chữ là HTML (CSS2DRenderer) nên chữ sắc nét, theo được giao diện sáng và tối.
- `public/models3d/meta.js` (script thường, nạp trước `app.js`) giữ danh mục mô hình gồm id, tên và bài học liên quan. `app.js` dùng danh mục này để chèn mô hình vào bài học và trang Mô hình 3D.
- Mô hình chia theo tệp: `c1.js`, `c2a.js`, `c2b.js`, `c3.js` (gồm cả `atmos`, `circulation`), `c4.js`, `c5.js`, `c6.js`. `index.js` nạp tất cả; một tệp lỗi không làm hỏng các tệp khác.
- Trang **Mô hình 3D** có tab theo chương thay cho danh sách nút dài.
- Đã gỡ bộ vẽ cũ `models.js`, `models-2.js`.
- Bản đồ trên quả địa cầu (`earthTexture`) vẽ từ bản đồ thô 10°, làm mờ bờ biển và thêm nhiễu để đường bờ tự nhiên. Màu sa mạc, rừng ôn đới, băng cực chuyển mềm theo vĩ độ.
- Đã kiểm tra cả 39 mô hình ở 1400×1000 và vài mô hình ở cỡ điện thoại, không có lỗi console. Trang Sổ tay chương II mở 16 mô hình cùng lúc vẫn chạy bình thường.

### Lưu ý kỹ thuật đã gặp
- Trong `engine.js`, `flow()` và `tube()` nhận cả mảng điểm lẫn đối tượng đường cong của three.js.
- Không đưa đối tượng (như `parent`) vào khóa bộ nhớ đệm vật liệu. Khóa được tạo bằng `JSON.stringify`, đối tượng vòng sẽ làm lỗi.
- Khi xóa một nhóm có nhãn HTML (CSS2DObject), phải gỡ cả phần tử nhãn khỏi DOM (`el.remove()`), nếu không nhãn sẽ còn lại trên màn hình.
- three.js 0.187 đã bỏ `PCFSoftShadowMap`. Dùng `PCFShadowMap`.
- Trình duyệt không vẽ trang ở tab nền hoặc khi khung trình duyệt bị ẩn (`startViewTransition`, `requestAnimationFrame` bị hoãn). Khi kiểm tra tự động, phải đưa tab lên trước rồi mới chụp ảnh.

### Đợt 8: bản có tài khoản (thư mục `web-tai-khoan`)
- `server.js` viết lại: tài khoản (`data/users.json`), phiên đăng nhập bằng cookie `sid` (HttpOnly, SameSite=Strict, 30 ngày; trong `data/sessions.json` chỉ lưu mã băm SHA-256 của token), tiến độ riêng từng người `data/progress/<id>.json`.
- Chưa đăng nhập thì mọi trang và tệp đều bị chặn, trừ `login.html`, `login.js`, `styles.css`. Trang HTML chuyển về `/login.html`, tệp khác trả 401.
- **Quy trình:** tài khoản đầu tiên là quản trị viên. Các tài khoản sau ở trạng thái `pending` cho tới khi được duyệt. Trạng thái `blocked` thì phiên bị xóa ngay.
- **API:**
  - Chung: `/api/register`, `/api/login`, `/api/logout`, `/api/me`, `/api/password`, `/api/progress`.
  - Quản trị: `GET /api/admin/users`, `POST /api/admin/users/<id>` với `action` là approve, block, make-admin, make-member, reset-password hoặc delete.
- **Bảo vệ:**
  - Mật khẩu băm scrypt kèm muối riêng.
  - Chặn 8 lần sai trong 10 phút.
  - POST/PUT chỉ nhận `Content-Type: application/json` (chống gửi biểu mẫu chéo trang).
  - Chặn đường dẫn thoát khỏi `public`.
  - Không tự khóa, xóa hay bỏ quyền chính mình. Luôn còn ít nhất một quản trị viên.
- **Giao diện:**
  - `login.html` + `login.js`: hai tab Đăng nhập và Đăng ký.
  - `app.js`: biến `ME`, mục **Quản trị** (`#admin`, hàm `viewAdmin`) chỉ hiện với quản trị viên, khung tài khoản trong Cài đặt, hộp đổi mật khẩu, hộp đặt lại mật khẩu.
  - Bộ nhớ tạm trong trình duyệt tách theo tài khoản (`tdx-progress-<id>`).
- Mặc định cổng 8081. Biến môi trường `DATA_DIR` cho phép dùng thư mục dữ liệu khác (dùng khi kiểm thử).
- Đã kiểm thử tự động 35 bước: đăng ký, duyệt, khóa, mở khóa, đặt lại và đổi mật khẩu, chặn đoán mật khẩu, phân quyền, tiến độ tách riêng, xóa. Đã thử thêm giao diện trên trình duyệt.

### Đợt 9: chia sẻ qua Internet
- Mã nguồn lên GitHub, repo riêng tư `k265520216275-blip/donalingo`. `.gitignore` loại `data/`.
- Thêm `package.json` (`npm start`), `README.md`, `chia-se-internet.bat` (máy chủ + `cloudflared tunnel --url http://localhost:8081`).
- `server.js`:
  - Tài khoản đầu tiên chỉ thành quản trị viên khi đăng ký trực tiếp từ `localhost`, không qua proxy (hàm `isLocalDirect`).
  - `TRUST_PROXY=1`: đọc IP từ `CF-Connecting-IP` hoặc `X-Forwarded-For`; cookie thêm `Secure` khi truy cập bằng HTTPS.
  - `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_NAME`: tạo sẵn quản trị viên khi chạy trên dịch vụ host. Khi đặt biến này, quy tắc tài khoản đầu tiên bị tắt.
  - `/healthz` trả `{ok:true}` không cần đăng nhập.

### Đợt 10: nhiều môn học, đổi tên thành donalingo
- Đổi tên web thành **donalingo** (tiêu đề, logo chữ "d" nền xanh, favicon, trang đăng nhập, máy chủ, tệp .bat). Khóa lưu trong trình duyệt vẫn giữ tiền tố `tdx-` để không mất tiến độ cũ.
- **Nhiều môn.** Mỗi chương có trường `subject` (mặc định `'tdmt'`). Danh sách môn nằm trong mảng `SUBJECTS` đầu `app.js`:
  - `tdmt` Khoa học Trái Đất & Môi trường (c1–c6, có mô hình 3D)
  - `ktct` Kinh tế chính trị Mác – Lênin (k1–k6, `content/ktct-*.js`)
  - `gt1` Giải tích 1 (g1–g5, `content/gt1.js`)
  - `pldc` Pháp luật đại cương (p1–p6, `content/pldc-*.js`)
- `UNITS`, `LESSONS` chỉ chứa chương và bài của môn đang chọn (`useSubject`). `ALL_UNITS`, `ALL_LESSONS`, `QUESTIONS` chứa mọi môn. Ôn tập, kiểm tra, lịch sử điểm, sổ tay, số bài đã học tính theo môn. XP, chuỗi ngày, mục tiêu ngày tính chung. Môn đang chọn lưu ở `S.settings.subject`.
- **Màn hình chọn môn** `#mon`: mở đầu tiên khi vào web (hash rỗng) và ngay sau khi đăng nhập. Màn hình này ẩn thanh menu, khung bên phải. Trong lúc học, thanh "môn · Đổi môn" phía trên dẫn về `#mon`. Mục Mô hình 3D chỉ hiện ở môn `tdmt`.
- **Font toán cho Giải tích:** class `subj-gt1` trên `body`, biến CSS `--math` (Cambria Math, STIX Two Math, Latin Modern Math, serif) áp dụng cho công thức, nội dung thẻ, câu hỏi, đáp án.
- **Dòng chủ quyền:** "© 2026 donalingo · Phát triển bởi Thomas Doan cho mục đích học tập và nghiên cứu". Ở trang đăng nhập nằm cuối trang. Trong web nằm cuối thanh menu trái; khi menu thu gọn (≤ 1100px) và ở màn hình chọn môn thì hiện ở cuối nội dung.
- Nội dung 3 môn mới do Claude tự soạn theo khung chương trình (không có tài liệu gốc trong thư mục), cần đối chiếu giáo trình. Các điểm nên kiểm tra lại: danh sách giải pháp thích ứng CMCN 4.0 (k6l4); thứ bậc văn bản QPPL theo Luật 2025 (p2l6); hệ thống tòa án sau 1/7/2025; các tội bỏ tử hình theo BLHS sửa đổi 2025; hình thức kỷ luật công chức theo luật 2025; quy ước tên lồi/lõm (g2l7).

### Đợt 11: môn Đại số tuyến tính, KaTeX
- Môn `dstt` (d1–d3, `content/dstt-1-3.js`), xếp theo mục lục "Bài giảng đại số tuyến tính":
  - Chương 1 Hệ phương trình tuyến tính – Ma trận – Định thức (7 bài)
  - Chương 2 Không gian véc tơ và ánh xạ tuyến tính (11 bài)
  - Chương 3 Giá trị riêng, véc tơ riêng và dạng toàn phương (8 bài, mở đầu bằng tích vô hướng)
- Nội dung lấy từ bộ ôn tập OnTap_DSTT (Google Apps Script, 26 dạng lý thuyết, 131 câu) bằng bộ chuyển đổi một lần: lý thuyết mỗi dạng thành 1 bài, câu hỏi của dạng đó thành phần luyện tập. Thẻ lý thuyết dùng loại mới `{ t: 'html', html }` (HTML tin cậy, đã lọc chỉ giữ thẻ định dạng; dấu < trong công thức đã đổi thành &lt;). Câu hỏi bỏ thẻ <b>/<br>, giữ LaTeX.
- **KaTeX 0.16.11** đóng gói ở `public/vendor/katex` (chỉ font woff2). Môn có `tex: true` trong `SUBJECTS` tự dựng công thức `$...$` và `$$...$$` trong `#view` và `#stage` nhờ MutationObserver (hàm `typeset`). Máy chủ thêm kiểu `.woff2`.

## Quy ước cần giữ

### Nội dung
- Dữ kiện chỉ lấy từ bài học trong `public/content/*.js`, tức là từ slide. Không bịa số liệu. Kiến thức chung (cách vẽ, cơ chế phổ thông) thì được dùng, nhưng phải ghi rõ trong chú thích khi bài học không nói tới.
- Tỉ lệ phóng đại (vỏ Trái Đất, chỗ phình thủy triều, tầng ozone, khoảng cách hành tinh…) phải được nói rõ trong chú thích.
- Văn bản giao diện bằng tiếng Việt. Không emoji trên khung giao diện, không dấu chấm than. Nhãn và nút ngắn, không có dấu chấm cuối; chỉ đoạn văn nhiều câu mới có dấu chấm.

### Giao diện (unslop, chỉnh nhẹ giữ Duolingo)
- Khung giao diện yên tĩnh: dùng các biến màu trong `styles.css` (`--text`, `--muted`, `--line`, `--card`, `--soft`, `--green`, `--blue`…). Không thêm gradient nhiều màu, không quầng sáng màu, không chữ gradient.
- Màu sắc phong phú chỉ dành cho "điểm nhấn": mô hình 3D và nội dung bài.
- Icon: bộ lucide nét 1.75, cỡ 18px, qua hàm `ic()` hoặc thuộc tính `data-ic`.
- Chữ đậm tối đa 700 cho tiêu đề, 600 cho nhãn. Không viết hoa toàn bộ, không giãn chữ.
- Hiệu ứng chuyển động chỉ để giải thích: không lặp vô cớ, không nảy. Tôn trọng `prefers-reduced-motion` (mô hình không tự chạy khi người dùng tắt chuyển động).
- Khoảng cách theo lưới 4px.

### Mô hình 3D
- Thêm mô hình mới:
  1. Thêm `{ id, title, lessons }` vào `models3d/meta.js`, đúng thứ tự chương.
  2. Viết `def('id', { view, anim, setup(c) { … } })` trong tệp chương tương ứng.
  3. Tăng số `?v=` trong `index.html`.
- Mỗi mô hình có: một chú thích nền 2–4 câu qua `c.base()`; 3–5 điểm chạm đánh số qua `c.spot()` với giải thích lấy từ bài; `c.pick()` trên các vật chính; tối đa khoảng 6 nhãn; ít nhất một tương tác thật (`ui.seg`, `ui.toggle`, `ui.range`, `ui.steps`, `ui.play`).
- Phong cách sa bàn: vật liệu mờ, khối cắt lộ lớp, có bóng đổ (`c.ground()`), màu tự nhiên dịu. Một màu cam nhấn `#ff9600` cho dòng chảy và mũi tên.
- Mọi thứ phải nằm gọn trong khung ở tỉ lệ 4:3 (máy tính) và 1:1 (điện thoại).
- Không sửa `engine.js` cho riêng một mô hình. Tính năng dùng chung thì thêm vào engine, tính năng riêng thì viết trong tệp chương.
- Hàm `frame(dt, dtReal)` trả về từ `setup`: `dt` bằng 0 khi đang dừng, `dtReal` luôn chạy (dùng cho chuyển cảnh, camera).

### Tài khoản (bản `web-tai-khoan`)
- Không lưu mật khẩu gốc ở bất kỳ đâu. Không ghi mật khẩu ra log.
- Mọi API mới phải kiểm tra `currentUser(req)`. API quản trị phải kiểm tra `role === 'admin'`.
- POST/PUT mới đọc body qua `readBody`, để giữ kiểm tra `application/json`.
- Tệp nào cần mở khi chưa đăng nhập thì thêm vào `PUBLIC_FILES` trong `server.js`. Đừng thêm tệp nội dung bài học vào đó.
- Thay đổi cấu trúc `users.json` phải giữ tương thích với tài khoản cũ.

- Không đưa `data/` lên Git. Không nới lỏng `isLocalDirect`: đó là chỗ chặn người lạ chiếm quyền quản trị qua Internet.

### Nhiều môn
- Thêm môn: tệp `content/<môn>-*.js` đẩy chương vào `COURSE.units` với `subject`, mã chương và mã bài không trùng môn khác; câu hỏi thêm vào `BANK[mã chương]` bằng `(window.BANK ||= {})`; thêm vào `SUBJECTS`; thêm `<script>` vào `index.html` sau `bank.js` (vì `bank.js` gán lại `window.BANK`) và trước `app.js`.
- Hàm nào hiển thị theo môn phải dùng `UNITS`/`LESSONS`; tra cứu theo mã dùng `unitById`/`lessonById` (tìm trong mọi môn).
 cho nghĩa khác trong môn đó.

### Kỹ thuật
- Mỗi lần sửa CSS hoặc JS, tăng số `?v=` của tệp đó trong `index.html` để trình duyệt nạp bản mới.
- Máy chủ gửi `Cache-Control: no-store/no-cache`. Không cần công cụ build, không cần Internet.
- Không đổi cấu trúc `data/progress.json` nếu không có bước chuyển đổi dữ liệu cũ.
- Kiểm tra sau khi sửa:
  1. Mở `http://localhost:8080/?r=<số bất kỳ>#models/<id>` ở cả cỡ máy tính và điện thoại.
  2. Xem console có lỗi không.
  3. Thử chế độ tối.
