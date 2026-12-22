const { contextBridge } = require('electron');

// contextBridge safely exposes a small, controlled API to the React frontend
// on window.electronAPI without exposing Node.js or full Electron APIs.
contextBridge.exposeInMainWorld('electronAPI', {
  platform: process.platform,
});
