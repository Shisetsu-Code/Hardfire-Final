'use strict';
// Segunda instancia de HardFire para los runners: perfil propio y MCP/relay en
// 8766, ventana visible. No toca el perfil ni el puerto 8765 de uso manual.
const path = require('node:path');
const electron = require('electron');
electron.app.setPath('userData', path.join(electron.app.getPath('appData'), 'HardFire-runners'));
process.env.HARDFIRE_RUNNER_BROWSER = '1';
process.env.HARDFIRE_MCP_PORT = process.env.HARDFIRE_MCP_PORT || '8766';
process.env.HARDFIRE_HEADLESS = '0';
require(path.resolve(__dirname, '..', 'src', 'main.js'));
