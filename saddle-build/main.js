// نافذة ويندوز (Electron) بتفتح التطبيق من الملفات المحلية
const {app, BrowserWindow, Menu, shell} = require('electron');
const path = require('path');
function create() {
  const w = new BrowserWindow({width: 1200, height: 850, autoHideMenuBar: true, title: 'Saddle Template', webPreferences: {contextIsolation: true}});
  w.loadFile(path.join(__dirname, 'www', 'index.html'));
  w.webContents.setWindowOpenHandler(({url}) => { shell.openExternal(url); return {action: 'deny'}; });
}
app.whenReady().then(() => { Menu.setApplicationMenu(null); create(); app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) create(); }); });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
