const { app, BrowserWindow } = require('electron');
const path = require('path');

// Keep a reference to the main window so it is not garbage-collected.
let mainWindow;

function createWindow() {
  // BrowserWindow creates the native desktop window that hosts our React UI.
  mainWindow = new BrowserWindow({
    title: 'DOSE',
    width: 1100,
    height: 750,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      // preload.js runs in an isolated bridge before the React page loads.
      preload: path.join(__dirname, 'preload.js'),
      // contextIsolation keeps preload/Electron internals separate from webpage JS.
      contextIsolation: true,
      // nodeIntegration: false blocks the React UI from directly calling Node.js APIs.
      nodeIntegration: false,
    },
  });

  // In development, load the live Vite dev server; when packaged, load the built HTML file.
  if (!app.isPackaged) {
    mainWindow.loadURL('http://localhost:5173');
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// Electron emits 'ready' once it has finished initializing and can create windows.
app.whenReady().then(() => {
  createWindow();

  // On macOS, re-create a window when the dock icon is clicked and no windows are open.
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Quit the app when all windows are closed (standard behavior on Windows and Linux).
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
