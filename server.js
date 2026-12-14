// Máy chủ "donalingo" – bản có tài khoản, chạy trong mạng nội bộ, không cần cài thêm thư viện.
// Chạy:  node server.js   (hoặc nhấp đúp start.bat). Mặc định cổng 8081 để chạy song song với bản không tài khoản.
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');

const PORT = Number(process.env.PORT) || 8081;
const ROOT = __dirname;
const PUBLIC_DIR = path.join(ROOT, 'public');
const DATA_DIR = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : path.join(ROOT, 'data');
const PROGRESS_DIR = path.join(DATA_DIR, 'progress');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const SESSIONS_FILE = path.join(DATA_DIR, 'sessions.json');
const SESSION_DAYS = 30;
// Khi chạy trên Internet (Render, Railway…): đặt ADMIN_USERNAME + ADMIN_PASSWORD để tạo sẵn quản trị viên,
// lúc đó tắt quy tắc "tài khoản đầu tiên là quản trị viên". TRUST_PROXY=1 khi chạy sau proxy HTTPS.
const ADMIN_USERNAME = (process.env.ADMIN_USERNAME || '').trim().toLowerCase();
const FIRST_IS_ADMIN = !ADMIN_USERNAME;
const TRUST_PROXY = process.env.TRUST_PROXY === '1';
// Bản một người dùng (phần mềm trên máy cá nhân): không đăng nhập, không quản trị, chỉ nghe trên chính máy này.
const SINGLE = process.env.DONALINGO_SINGLE === '1';
const HOST = process.env.HOST || (SINGLE ? '127.0.0.1' : '0.0.0.0');
const LOCAL_USER = { id: 'ban', username: 'ban', name: process.env.DONALINGO_NAME || 'Bạn', role: 'member', status: 'approved', createdAt: '2026-01-01T00:00:00.000Z' };
// bản cá nhân: tên người học lưu trong profile.json cạnh tiến độ, đặt ở lần mở đầu và đổi trong Cài đặt
const PROFILE_FILE = path.join(DATA_DIR, 'profile.json');

fs.mkdirSync(PROGRESS_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.woff2': 'font/woff2',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
};
// Trang và tệp mở được khi chưa đăng nhập
const PUBLIC_FILES = new Set(['/login.html', '/login.js', '/styles.css', '/theme-bento.css', '/theme.js', '/healthz']);

/* ---------- Lưu trữ JSON (ghi nguyên tử: tệp tạm → đổi tên) ---------- */
const readJson = (file, fallback) => { try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return fallback; } };
function writeJson(file, obj, backup = false) {
  if (backup && fs.existsSync(file)) fs.copyFileSync(file, file.replace(/\.json$/, '.backup.json'));
  const tmp = `${file}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(obj, null, 2), 'utf8');
  fs.renameSync(tmp, file);
}
let users = readJson(USERS_FILE, []);
if (SINGLE) { const pf = readJson(PROFILE_FILE, {}); if (pf.name) LOCAL_USER.name = pf.name; }
const hasName = () => { const pf = readJson(PROFILE_FILE, {}); return !!(process.env.DONALINGO_NAME || pf.name || pf.skipped); };
let sessions = readJson(SESSIONS_FILE, {}); // sha256(token) → { uid, exp }
const saveUsers = () => writeJson(USERS_FILE, users, true);
const saveSessions = () => writeJson(SESSIONS_FILE, sessions);
const progressFile = (uid) => path.join(PROGRESS_DIR, `${uid}.json`);

/* ---------- Mật khẩu & phiên ---------- */
function hashPassword(pw, salt = crypto.randomBytes(16).toString('hex')) {
  return { salt, hash: crypto.scryptSync(pw, salt, 64).toString('hex') };
}
function checkPassword(pw, user) {
  const h = crypto.scryptSync(pw, user.salt, 64);
  return crypto.timingSafeEqual(h, Buffer.from(user.hash, 'hex'));
}
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
function newSession(res, uid) {
  const token = crypto.randomBytes(32).toString('hex');
  sessions[sha(token)] = { uid, exp: Date.now() + SESSION_DAYS * 864e5 };
  saveSessions();
  res.setHeader('Set-Cookie', `sid=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${SESSION_DAYS * 86400}${secure(res.req)}`);
}
function endSession(req, res) {
  const t = cookie(req).sid; if (t) { delete sessions[sha(t)]; saveSessions(); }
  res.setHeader('Set-Cookie', `sid=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0${secure(req)}`);
}
function cookie(req) {
  const out = {};
  for (const p of (req.headers.cookie || '').split(';')) { const i = p.indexOf('='); if (i > 0) out[p.slice(0, i).trim()] = decodeURIComponent(p.slice(i + 1).trim()); }
  return out;
}
/** Người dùng của yêu cầu này, chỉ khi tài khoản đang được duyệt */
function currentUser(req) {
  if (SINGLE) return LOCAL_USER;
  const t = cookie(req).sid; if (!t) return null;
  const s = sessions[sha(t)]; if (!s) return null;
  if (s.exp < Date.now()) { delete sessions[sha(t)]; saveSessions(); return null; }
  const u = users.find((x) => x.id === s.uid);
  return u && u.status === 'approved' ? u : null;
}
const dropSessionsOf = (uid) => { for (const [k, s] of Object.entries(sessions)) if (s.uid === uid) delete sessions[k]; saveSessions(); };
const publicUser = (u) => ({ id: u.id, username: u.username, name: u.name, role: u.role, status: u.status, createdAt: u.createdAt, lastLogin: u.lastLogin || null });

/* ---------- Chặn đoán mật khẩu: 8 lần sai trong 10 phút ---------- */
const fails = new Map();
const clientIp = (req) => (TRUST_PROXY && (req.headers['cf-connecting-ip'] || String(req.headers['x-forwarded-for'] || '').split(',')[0].trim())) || req.socket.remoteAddress;
// Yêu cầu gửi thẳng từ chính máy chủ (không qua đường hầm hay proxy)
const isLocalDirect = (req) => ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(req.socket.remoteAddress) && !req.headers['cf-connecting-ip'] && !req.headers['x-forwarded-for'] && !req.headers['cf-ray'];
const secure = (req) => (req && (req.socket.encrypted || (TRUST_PROXY && (req.headers['x-forwarded-proto'] === 'https' || /"scheme":"https"/.test(req.headers['cf-visitor'] || '')))) ? '; Secure' : '');
const failKey = (req, name) => `${clientIp(req)}|${name}`;
function tooMany(key) { const f = fails.get(key); return f && f.n >= 8 && Date.now() - f.t < 10 * 60e3; }
function addFail(key) { const f = fails.get(key); fails.set(key, f && Date.now() - f.t < 10 * 60e3 ? { n: f.n + 1, t: f.t } : { n: 1, t: Date.now() }); }

/* ---------- Tiện ích HTTP ---------- */
function send(res, status, body, type = 'application/json; charset=utf-8') {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
  res.end(typeof body === 'string' ? body : JSON.stringify(body));
}
const fail = (res, status, error) => send(res, status, { ok: false, error });
function readBody(req, res, cb) {
  // Chỉ nhận JSON: chặn trang web khác gửi biểu mẫu thay người dùng
  if (!/^application\/json/i.test(req.headers['content-type'] || '')) return fail(res, 415, 'Yêu cầu không hợp lệ');
  let body = '';
  req.on('data', (c) => { body += c; if (body.length > 5e6) req.destroy(); });
  req.on('end', () => { let data; try { data = JSON.parse(body); } catch { return fail(res, 400, 'Dữ liệu không hợp lệ'); } cb(data || {}); });
}
const cleanName = (s) => String(s || '').trim().replace(/\s+/g, ' ').slice(0, 60);
const USERNAME = /^[a-z0-9._-]{3,32}$/;

/* ---------- API ---------- */
function api(req, res, url) {
  const p = url.pathname, m = req.method;
  // bản một người dùng: không có đăng ký, đăng nhập, đổi mật khẩu, quản trị
  if (SINGLE && (/^\/api\/(register|login|logout|password)$/.test(p) || p.startsWith('/api/admin/'))) return fail(res, 404, 'Bản cá nhân không dùng tài khoản');

  if (p === '/api/register' && m === 'POST') return readBody(req, res, (d) => {
    const username = String(d.username || '').trim().toLowerCase(), name = cleanName(d.name), pw = String(d.password || '');
    if (!USERNAME.test(username)) return fail(res, 400, 'Tên đăng nhập gồm 3–32 ký tự: chữ thường không dấu, số, dấu chấm, gạch dưới hoặc gạch ngang');
    if (!name) return fail(res, 400, 'Hãy nhập họ tên');
    if (pw.length < 6) return fail(res, 400, 'Mật khẩu cần ít nhất 6 ký tự');
    if (users.some((u) => u.username === username)) return fail(res, 409, 'Tên đăng nhập đã có người dùng');
    // tài khoản đầu tiên là quản trị viên, chỉ khi chưa đặt ADMIN_USERNAME và đăng ký ngay trên máy chủ (không qua Internet)
    const first = FIRST_IS_ADMIN && users.length === 0 && isLocalDirect(req);
    const u = { id: crypto.randomUUID(), username, name, role: first ? 'admin' : 'member', status: first ? 'approved' : 'pending', createdAt: new Date().toISOString(), ...hashPassword(pw) };
    users.push(u); saveUsers();
    send(res, 200, { ok: true, status: u.status, role: u.role });
  });

  if (p === '/api/login' && m === 'POST') return readBody(req, res, (d) => {
    const username = String(d.username || '').trim().toLowerCase(), key = failKey(req, username);
    if (tooMany(key)) return fail(res, 429, 'Sai quá nhiều lần. Hãy thử lại sau 10 phút');
    const u = users.find((x) => x.username === username);
    if (!u || !checkPassword(String(d.password || ''), u)) { addFail(key); return fail(res, 401, 'Sai tên đăng nhập hoặc mật khẩu'); }
    fails.delete(key);
    if (u.status === 'pending') return fail(res, 403, 'Tài khoản đang chờ quản trị viên duyệt');
    if (u.status === 'blocked') return fail(res, 403, 'Tài khoản đã bị khóa. Hãy liên hệ quản trị viên');
    u.lastLogin = new Date().toISOString(); saveUsers();
    newSession(res, u.id);
    send(res, 200, { ok: true, user: publicUser(u) });
  });

  if (p === '/api/logout' && m === 'POST') return readBody(req, res, () => { endSession(req, res); send(res, 200, { ok: true }); });

  const me = currentUser(req);
  if (!me) return fail(res, 401, 'Cần đăng nhập');

  if (p === '/api/me' && m === 'GET') {
    return send(res, 200, { ok: true, single: SINGLE, named: SINGLE ? hasName() : true, user: publicUser(me), pending: me.role === 'admin' ? users.filter((u) => u.status === 'pending').length : 0 });
  }

  if (p === '/api/profile' && m === 'PUT') {
    if (!SINGLE) return fail(res, 404, 'Không tìm thấy');
    return readBody(req, res, (d) => {
      // bỏ qua ở lần mở đầu: ghi nhận để không hỏi lại, vẫn gọi là "Bạn"
      if (d.skip === true) { fs.mkdirSync(DATA_DIR, { recursive: true }); writeJson(PROFILE_FILE, { ...readJson(PROFILE_FILE, {}), skipped: true }); return send(res, 200, { ok: true, user: publicUser(LOCAL_USER) }); }
      const name = cleanName(d.name).slice(0, 40);
      if (!name) return fail(res, 400, 'Hãy nhập tên của bạn');
      fs.mkdirSync(DATA_DIR, { recursive: true });
      writeJson(PROFILE_FILE, { ...readJson(PROFILE_FILE, {}), name });
      LOCAL_USER.name = name;
      send(res, 200, { ok: true, user: publicUser(LOCAL_USER) });
    });
  }

  if (p === '/api/password' && m === 'POST') return readBody(req, res, (d) => {
    if (!checkPassword(String(d.current || ''), me)) return fail(res, 400, 'Mật khẩu hiện tại không đúng');
    if (String(d.next || '').length < 6) return fail(res, 400, 'Mật khẩu mới cần ít nhất 6 ký tự');
    Object.assign(me, hashPassword(String(d.next))); saveUsers();
    // đăng xuất các thiết bị khác, giữ phiên hiện tại
    const cur = sha(cookie(req).sid);
    for (const [k, s] of Object.entries(sessions)) if (s.uid === me.id && k !== cur) delete sessions[k];
    saveSessions();
    send(res, 200, { ok: true });
  });

  if (p === '/api/progress') {
    if (m === 'GET') return send(res, 200, readJson(progressFile(me.id), null));
    if (m === 'PUT' || m === 'POST') return readBody(req, res, (data) => {
      if (typeof data !== 'object' || Array.isArray(data)) return fail(res, 400, 'Dữ liệu không hợp lệ');
      data.savedAt = new Date().toISOString();
      writeJson(progressFile(me.id), data, true);
      send(res, 200, { ok: true, savedAt: data.savedAt });
    });
  }

  /* ----- Quản trị ----- */
  if (p.startsWith('/api/admin/')) {
    if (me.role !== 'admin') return fail(res, 403, 'Chỉ quản trị viên được dùng chức năng này');

    if (p === '/api/admin/users' && m === 'GET') {
      return send(res, 200, { ok: true, me: me.id, users: users.map((u) => {
        const pr = readJson(progressFile(u.id), null);
        return { ...publicUser(u), xp: pr?.xp || 0, lessonsDone: pr ? Object.values(pr.lessons || {}).filter((l) => l.done).length : 0, savedAt: pr?.savedAt || null };
      }) });
    }

    const mm = p.match(/^\/api\/admin\/users\/([\w-]+)$/);
    if (mm && m === 'POST') return readBody(req, res, (d) => {
      const u = users.find((x) => x.id === mm[1]);
      if (!u) return fail(res, 404, 'Không tìm thấy tài khoản');
      const admins = users.filter((x) => x.role === 'admin' && x.status === 'approved');
      const self = u.id === me.id;
      switch (d.action) {
        case 'approve': u.status = 'approved'; break;
        case 'block':
          if (self) return fail(res, 400, 'Không thể tự khóa tài khoản của mình');
          u.status = 'blocked'; dropSessionsOf(u.id); break;
        case 'make-admin': u.role = 'admin'; break;
        case 'make-member':
          if (self) return fail(res, 400, 'Không thể tự bỏ quyền quản trị của mình');
          if (u.role === 'admin' && admins.length <= 1) return fail(res, 400, 'Cần giữ ít nhất một quản trị viên');
          u.role = 'member'; break;
        case 'reset-password': {
          const pw = String(d.password || '');
          if (pw.length < 6) return fail(res, 400, 'Mật khẩu mới cần ít nhất 6 ký tự');
          Object.assign(u, hashPassword(pw)); dropSessionsOf(u.id); break;
        }
        case 'delete':
          if (self) return fail(res, 400, 'Không thể tự xóa tài khoản của mình');
          users = users.filter((x) => x.id !== u.id); dropSessionsOf(u.id);
          for (const f of [progressFile(u.id), progressFile(u.id).replace(/\.json$/, '.backup.json')]) fs.rmSync(f, { force: true });
          saveUsers(); return send(res, 200, { ok: true });
        default: return fail(res, 400, 'Thao tác không hợp lệ');
      }
      saveUsers(); send(res, 200, { ok: true, user: publicUser(u) });
    });
  }

  fail(res, 404, 'Không có chức năng này');
}

/* ---------- Máy chủ ---------- */
/* Tạo sẵn quản trị viên từ biến môi trường (chỉ khi tên đăng nhập này chưa có) */
if (ADMIN_USERNAME && !users.some((u) => u.username === ADMIN_USERNAME)) {
  const pw = process.env.ADMIN_PASSWORD || '';
  if (!USERNAME.test(ADMIN_USERNAME) || pw.length < 8) {
    console.error('ADMIN_USERNAME không hợp lệ hoặc ADMIN_PASSWORD ngắn hơn 8 ký tự: chưa tạo quản trị viên.');
  } else {
    users.push({ id: crypto.randomUUID(), username: ADMIN_USERNAME, name: cleanName(process.env.ADMIN_NAME) || 'Quản trị viên', role: 'admin', status: 'approved', createdAt: new Date().toISOString(), ...hashPassword(pw) });
    saveUsers();
  }
}

const server = http.createServer((req, res) => {
  // bản một người dùng không có mật khẩu: chỉ nhận yêu cầu gửi tới chính máy này (chặn trang web lạ đổi tên miền trỏ về máy)
  if (SINGLE && !/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(req.headers.host || '')) return send(res, 403, 'Forbidden', 'text/plain');
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/healthz') return send(res, 200, { ok: true });
  if (url.pathname.startsWith('/api/')) return api(req, res, url);

  let rel; try { rel = decodeURIComponent(url.pathname); } catch { return send(res, 400, 'Bad request', 'text/plain'); }
  if (rel === '/') rel = '/index.html';
  const isPublic = PUBLIC_FILES.has(rel);
  if (!isPublic && !currentUser(req)) {
    // trang HTML thì chuyển tới đăng nhập, tệp khác trả 401
    if (rel.endsWith('.html')) { res.writeHead(302, { Location: '/login.html', 'Cache-Control': 'no-store' }); return res.end(); }
    return send(res, 401, 'Cần đăng nhập', 'text/plain; charset=utf-8');
  }
  if (rel === '/login.html' && currentUser(req)) { res.writeHead(302, { Location: '/', 'Cache-Control': 'no-store' }); return res.end(); }
  const file = path.normalize(path.join(PUBLIC_DIR, rel));
  if (!file.startsWith(PUBLIC_DIR + path.sep)) return send(res, 403, 'Forbidden', 'text/plain');
  fs.readFile(file, (err, buf) => {
    if (err) return send(res, 404, 'Không tìm thấy', 'text/plain; charset=utf-8');
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
    res.end(buf);
  });
});

server.listen(PORT, HOST, () => {
  if (SINGLE) { console.log(`donalingo (bản cá nhân) đang chạy: http://localhost:${server.address().port}  ·  dữ liệu: ${DATA_DIR}`); return; }
  console.log('\ndonalingo (bản có tài khoản) đang chạy\n');
  console.log(`   Trên máy này:      http://localhost:${PORT}`);
  for (const list of Object.values(os.networkInterfaces())) {
    for (const ni of list || []) if (ni.family === 'IPv4' && !ni.internal) console.log(`   Trong mạng nội bộ: http://${ni.address}:${PORT}`);
  }
  console.log(`\n   Tài khoản và tiến độ lưu tại: ${DATA_DIR}`);
  if (FIRST_IS_ADMIN && !users.length) console.log(`   Chưa có tài khoản nào: hãy mở http://localhost:${PORT} trên chính máy này và đăng ký, tài khoản đó sẽ là quản trị viên.`);
  if (ADMIN_USERNAME) console.log(`   Quản trị viên được tạo từ biến môi trường: @${ADMIN_USERNAME}`);
  console.log('   Nhấn Ctrl + C để tắt.\n');
});

module.exports = server;
