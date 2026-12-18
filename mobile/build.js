// Dựng thư mục mobile/www (nội dung ứng dụng Android) từ public/:  node mobile/build.js
// Không sửa public/. Chỉ thêm lớp giả máy chủ (shim.js) và đổi vài câu chữ cho điện thoại.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const src = path.join(root, 'public'), out = path.join(__dirname, 'www');
fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(src, out, { recursive: true });
fs.copyFileSync(path.join(__dirname, 'shim.js'), path.join(out, 'mobile-shim.js'));

// thay đúng một lần, báo lỗi nếu chuỗi gốc đã đổi
const once = (file, a, b) => {
  const f = path.join(out, file), s = fs.readFileSync(f, 'utf8'), n = s.split(a).length - 1;
  if (n !== 1) throw new Error(`${file}: chuỗi xuất hiện ${n} lần: ${a.slice(0, 60)}`);
  fs.writeFileSync(f, s.split(a).join(b));
};

once('index.html', '<meta charset="utf-8">', '<meta charset="utf-8">\n  <script src="mobile-shim.js"></script>');
once('app.js', "'Tiến độ được lưu ngay trên máy tính này.'", "'Tiến độ được lưu ngay trên điện thoại này.'");
// bản điện thoại không có tài khoản: trang đăng nhập chuyển thẳng vào ứng dụng
fs.writeFileSync(path.join(out, 'login.html'), '<!DOCTYPE html><meta charset="utf-8"><script>location.replace("index.html")</script>');
fs.rmSync(path.join(out, 'login.js'), { force: true });

const version = require(path.join(root, 'package.json')).version;
console.log(`Đã dựng mobile/www cho donalingo ${version}`);
