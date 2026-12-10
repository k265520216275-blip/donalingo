'use strict';
/* Trang đăng nhập / đăng ký */
const $ = (s, r = document) => r.querySelector(s);
const tabs = [$('#tabLogin'), $('#tabRegister')], forms = [$('#formLogin'), $('#formRegister')];

function show(i, focus = true) {
  tabs.forEach((t, j) => { t.setAttribute('aria-selected', j === i); t.tabIndex = j === i ? 0 : -1; forms[j].hidden = j !== i; });
  if (focus) forms[i].querySelector('input').focus();
}
tabs.forEach((t, i) => {
  t.addEventListener('click', () => show(i));
  t.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const k = (i + 1) % 2; tabs[k].focus(); show(k); } });
});
if (location.hash === '#dang-ky') show(1, false);

function msg(form, text, kind = 'error') {
  const p = form.querySelector('.auth-msg');
  p.hidden = !text; p.textContent = text || ''; p.dataset.kind = kind;
}
async function post(url, data) {
  const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  let j = {}; try { j = await r.json(); } catch { }
  return { ok: r.ok, ...j };
}
async function busy(form, fn) {
  const b = form.querySelector('button[type="submit"]'); b.disabled = true;
  try { await fn(); } catch { msg(form, 'Không kết nối được máy chủ. Hãy kiểm tra start.bat còn chạy không'); } finally { b.disabled = false; }
}

forms[0].addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.currentTarget, d = Object.fromEntries(new FormData(f));
  if (!d.username || !d.password) return msg(f, 'Hãy nhập tên đăng nhập và mật khẩu');
  busy(f, async () => {
    const r = await post('/api/login', d);
    if (r.ok) location.replace('/#mon'); else msg(f, r.error || 'Đăng nhập không thành công');
  });
});

forms[1].addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.currentTarget, d = Object.fromEntries(new FormData(f));
  d.username = String(d.username || '').trim().toLowerCase(); f.username.value = d.username;
  if (!d.name.trim()) return msg(f, 'Hãy nhập họ tên');
  if (!/^[a-z0-9._-]{3,32}$/.test(d.username)) return msg(f, 'Tên đăng nhập gồm 3–32 ký tự: chữ thường không dấu, số, dấu chấm, gạch dưới hoặc gạch ngang');
  if (d.password.length < 6) return msg(f, 'Mật khẩu cần ít nhất 6 ký tự');
  if (d.password !== d.password2) return msg(f, 'Hai lần nhập mật khẩu chưa khớp');
  busy(f, async () => {
    const r = await post('/api/register', { name: d.name, username: d.username, password: d.password });
    if (!r.ok) return msg(f, r.error || 'Đăng ký không thành công');
    f.reset(); show(0, false);
    forms[0].username.value = d.username;
    msg(forms[0], r.role === 'admin'
      ? 'Đã tạo tài khoản quản trị viên đầu tiên. Bạn có thể đăng nhập ngay'
      : 'Đã gửi đăng ký. Bạn đăng nhập được sau khi quản trị viên duyệt', 'ok');
    forms[0].password.focus();
  });
});
