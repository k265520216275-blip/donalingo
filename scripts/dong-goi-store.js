// Đóng gói donalingo cho Microsoft Store (MSIX/AppX).
// Lý do có script: makeappx.exe trong bộ nhớ đệm của electron-builder (thư mục "win-codesign@1.1.0\…")
// bị Windows báo "side-by-side configuration is incorrect"; chép bộ công cụ sang một thư mục thường thì chạy được.
// Script chép bộ công cụ sang %TEMP%\donalingo-kit rồi gọi electron-builder với ELECTRON_BUILDER_WINDOWS_KITS_PATH.
//
//   npm run dist:store            gói nộp Store (dùng identityName/publisher trong package.json)
//   npm run dist:store -- --thu   gói thử cài trên máy (tên gói donalingo.thu)
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const cache = process.env.ELECTRON_BUILDER_CACHE || path.join(process.env.LOCALAPPDATA || os.homedir(), 'electron-builder', 'Cache');
const kitDir = (() => {
  const base = path.join(cache, 'win-codesign@1.1.0');
  if (!fs.existsSync(base)) return null;
  const sub = fs.readdirSync(base).find((d) => d.startsWith('windows-kits-bundle-'));
  return sub ? path.join(base, sub, 'x64') : null;
})();

const cli = [path.join(ROOT, 'node_modules', 'electron-builder', 'cli.js'), '--win', 'appx', '--publish', 'never'];
if (process.argv.includes('--thu')) cli.push('-c.appx.identityName=donalingo.thu', '-c.appx.publisher=CN=donalingo-thu');

const env = { ...process.env };
if (kitDir) {
  const plain = path.join(os.tmpdir(), 'donalingo-kit');
  fs.mkdirSync(plain, { recursive: true });
  for (const f of fs.readdirSync(kitDir)) fs.copyFileSync(path.join(kitDir, f), path.join(plain, f));
  env.ELECTRON_BUILDER_WINDOWS_KITS_PATH = plain;
} else {
  // lần đầu chưa có bộ công cụ: electron-builder tự tải (toolsets.winCodeSign = 1.1.0); nếu lỗi side-by-side thì chạy lại lệnh này
  console.log('Chưa có bộ công cụ Windows trong bộ nhớ đệm, electron-builder sẽ tự tải. Nếu báo "spawn UNKNOWN", chạy lại lệnh này.');
}
const r = spawnSync(process.execPath, cli, { cwd: ROOT, env, stdio: 'inherit' });
process.exit(r.status ?? 1);
