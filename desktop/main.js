// donalingo bản phần mềm (Electron): chạy máy chủ donalingo ở chế độ một người dùng ngay trong ứng dụng
// rồi mở trong một cửa sổ riêng. Không cần cài Node.js, không cần tài khoản, không ra Internet.
const { app, BrowserWindow, shell, Menu } = require('electron');
const path = require('path');
const net = require('net');

// Chỉ cho mở một cửa sổ: mở lần hai thì đưa cửa sổ cũ lên trước
if (!app.requestSingleInstanceLock()) app.quit();
app.setAppUserModelId('vn.donalingo.app');

// Cổng cố định để cài đặt lưu trong trình duyệt (sáng/tối, phong cách) giữ nguyên giữa các lần mở;
// nếu cổng đang bận thì lấy một cổng trống bất kỳ.
const PREFERRED_PORT = 47821;
const portFree = (port) => new Promise((resolve) => {
  const s = net.createServer().once('error', () => resolve(false)).once('listening', () => s.close(() => resolve(true)));
  s.listen(port, '127.0.0.1');
});

let win = null;

async function startServer() {
  process.env.DONALINGO_SINGLE = '1';
  process.env.HOST = '127.0.0.1';
  process.env.PORT = String((await portFree(PREFERRED_PORT)) ? PREFERRED_PORT : 0);
  // Tiến độ học lưu trong thư mục dữ liệu của ứng dụng, ví dụ %APPDATA%\donalingo\data trên Windows
  process.env.DATA_DIR = path.join(app.getPath('userData'), 'data');
  const server = require('../server.js');
  if (!server.listening) await new Promise((resolve, reject) => server.once('listening', resolve).once('error', reject));
  return server.address().port;
}

function createWindow(port) {
  const origin = `http://localhost:${port}`;
  win = new BrowserWindow({
    width: 1280, height: 840, minWidth: 380, minHeight: 560,
    title: 'donalingo', icon: path.join(__dirname, '..', 'build', 'icon.png'),
    backgroundColor: '#e8e8e6', autoHideMenuBar: true, show: false,
    webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: false },
  });
  Menu.setApplicationMenu(null);
  win.once('ready-to-show', () => win.show());
  // Liên kết ra ngoài (nguồn tham khảo…) mở bằng trình duyệt mặc định, không mở trong ứng dụng
  win.webContents.setWindowOpenHandler(({ url }) => { if (!url.startsWith(origin)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith(origin)) { e.preventDefault(); shell.openExternal(url); } });
  win.loadURL(`${origin}/`);
  win.on('closed', () => { win = null; });
}

app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(async () => {
  try {
    createWindow(await startServer());
  } catch (err) {
    const { dialog } = require('electron');
    dialog.showErrorBox('donalingo không khởi động được', String(err && err.message || err));
    app.quit();
  }
});
app.on('window-all-closed', () => app.quit());
