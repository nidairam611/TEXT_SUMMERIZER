const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  summarizeFile: (filePath, precision, model, mode) =>
    ipcRenderer.invoke('summarizeFile', filePath, precision, model, mode),
  saveSummary: (text) => ipcRenderer.invoke('saveSummary', text)
});
