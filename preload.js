const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("winApi", {
  printers: () => ipcRenderer.invoke("printers"),
  print: (name) => ipcRenderer.invoke("print", name || "")
});
