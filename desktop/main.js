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

/* ---------- Cập nhật phiên bản mới từ GitHub Releases ----------
   Bộ cài Windows và AppImage Linux: tự tải trong nền, hỏi khởi động lại (hoặc tự cài khi đóng phần mềm).
   Bản portable và macOS (chưa ký số nên không tự cài được): chỉ báo có bản mới và mở trang tải về.
   Không có mạng hoặc GitHub lỗi: im lặng, lần mở sau kiểm tra lại. */
const RELEASES_URL = 'https://github.com/k265520216275-blip/donalingo/releases/latest';
function setupUpdates() {
  if (!app.isPackaged) return; // chạy thử từ mã nguồn: không kiểm tra
  const { autoUpdater } = require('electron-updater');
  const { dialog } = require('electron');
  const portable = !!process.env.PORTABLE_EXECUTABLE_DIR;
  const canInstall = (process.platform === 'win32' && !portable) || (process.platform === 'linux' && !!process.env.APPIMAGE);
  autoUpdater.autoDownload = canInstall;
  autoUpdater.autoInstallOnAppQuit = canInstall;
  autoUpdater.logger = null;
  const notes = (info) => {
    const n = Array.isArray(info.releaseNotes) ? info.releaseNotes.map((x) => x.note).join('\n') : info.releaseNotes || '';
    return String(n).replace(/<[^>]+>/g, '').trim().slice(0, 600);
  };
  autoUpdater.on('update-available', async (info) => {
    if (canInstall) return; // đang tự tải, chờ update-downloaded
    const r = await dialog.showMessageBox(win, {
      type: 'info', title: 'Có phiên bản mới', buttons: ['Mở trang tải về', 'Để sau'], defaultId: 0, cancelId: 1,
      message: `donalingo ${info.version} đã phát hành (bạn đang dùng ${app.getVersion()}).`,
      detail: `${notes(info) ? notes(info) + '\n\n' : ''}Tải bản mới rồi thay cho bản đang dùng. Tiến độ học vẫn giữ nguyên.`,
    });
    if (r.response === 0) shell.openExternal(RELEASES_URL);
  });
  autoUpdater.on('update-downloaded', async (info) => {
    const r = await dialog.showMessageBox(win, {
      type: 'info', title: 'Cập nhật đã sẵn sàng', buttons: ['Khởi động lại ngay', 'Để khi đóng phần mềm'], defaultId: 0, cancelId: 1,
      message: `Đã tải xong donalingo ${info.version}.`,
      detail: `${notes(info) ? notes(info) + '\n\n' : ''}Tiến độ học được giữ nguyên khi cập nhật.`,
    });
    if (r.response === 0) setImmediate(() => autoUpdater.quitAndInstall());
  });
  autoUpdater.on('error', () => {});
  autoUpdater.checkForUpdates().catch(() => {});
}

app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(async () => {
  try {
    createWindow(await startServer());
    setTimeout(setupUpdates, 3000);
  } catch (err) {
    const { dialog } = require('electron');
    dialog.showErrorBox('donalingo không khởi động được', String(err && err.message || err));
    app.quit();
  }
});
app.on('window-all-closed', () => app.quit());
