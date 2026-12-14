// Cầu nối an toàn giữa trang donalingo và phần mềm: chỉ mở đúng mấy chức năng về nơi lưu tiến độ.
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('donalingoDesktop', {
  version: () => ipcRenderer.invoke('app:version'),
  getDataDir: () => ipcRenderer.invoke('data-dir:get'),
  chooseDataDir: () => ipcRenderer.invoke('data-dir:choose'),
  resetDataDir: () => ipcRenderer.invoke('data-dir:reset'),
});
