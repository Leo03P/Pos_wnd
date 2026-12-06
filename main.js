const { app, BrowserWindow, Menu, ipcMain } = require("electron");
const path = require("path");

ipcMain.handle("printers", async (e) => {
  const list = await e.sender.getPrintersAsync();
  return list.map((p) => ({ name: p.name, isDefault: !!p.isDefault }));
});

ipcMain.handle("print", (e, name) =>
  new Promise((resolve) => {
    const opts = { silent: !!name, printBackground: true, margins: { marginType: "none" } };
    if (name) opts.deviceName = name;
    e.sender.print(opts, (ok, err) => resolve({ ok: !!ok, err: err || "" }));
  })
);

function crear() {
  const w = new BrowserWindow({
    width: 1100, height: 800, title: "El Clave",
    icon: path.join(__dirname, "icon.png"),
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, preload: path.join(__dirname, "preload.js") }
  });
  Menu.setApplicationMenu(null);
  w.loadFile(path.join(__dirname, "index.html"));
}
app.whenReady().then(crear);
app.on("window-all-closed", () => app.quit());
