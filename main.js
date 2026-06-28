const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const summarize = require('./summarize');
const fs = require('fs');

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadFile('index.html');
}

app.whenReady().then(() => {
  createWindow();
});

// ✅ Handle summarizeFile
ipcMain.handle('summarizeFile', async (event, filePath, precision, model, mode) => {
  try {
    const summary = await summarize(filePath, precision);
    return { success: true, summary };
  } catch (err) {
    return { success: false, error: err.message };
  }
});

// ✅ Handle saveSummary
ipcMain.handle('saveSummary', async (event, summaryText) => {
  const { canceled, filePath } = await dialog.showSaveDialog({
    title: 'Save Summary',
    defaultPath: 'summary.txt',
    filters: [{ name: 'Text Files', extensions: ['txt'] }]
  });

  if (!canceled && filePath) {
    fs.writeFileSync(filePath, summaryText, 'utf8');
    return { success: true };
  } else {
    return { success: false, error: 'Save canceled' };
  }
});
