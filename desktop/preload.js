// Weborriari esaten dio ordenagailuko bertsioan dagoela (4, 6 edo 8 pista)
const { contextBridge } = require('electron');
contextBridge.exposeInMainWorld('kzDesk', { version: '1.29.0', platform: process.platform });
