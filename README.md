# HardFire

Navegador local (Electron/Chromium) con servidor MCP en `127.0.0.1`, captura HAR y WebSocket, y un **relay** para que los runners locales usen la red y las cookies de una pestaña. Versión 1.5.1.

## Instalar en otro sistema (Windows)

Requisitos: [Node.js](https://nodejs.org) 22 o superior (con npm) y Git.

```powershell
git clone https://github.com/Shisetsu-Code/Hardfire-Final.git
cd Hardfire-Final
npm ci
```

`npm ci` instala las dependencias exactas de `package-lock.json`, incluido Electron (unos 300 MB). No hace falta nada más.

## Abrir

| Para qué | Cómo | Puerto |
|---|---|---|
| Uso manual y MCP | `Abrir HardFire.cmd` o `npm start` | `8765` |
| Runners en lote | `Abrir HardFire runners.cmd` | `8766` |

La instancia de runners usa un perfil propio (`%APPDATA%\HardFire-runners`): no toca tus cookies ni sesiones del perfil normal. Las dos se pueden abrir a la vez. Comprobar que responde: `http://127.0.0.1:8765/health` (o `8766`).

Opciones: `npm run start:headless` abre sin ventana; `HARDFIRE_MCP_PORT` cambia el puerto.

## Conectar un cliente MCP

El servidor MCP es `http://127.0.0.1:8765/mcp` (Streamable HTTP). En Claude Code:

```powershell
claude mcp add --transport http hardfire http://127.0.0.1:8765/mcp
```

El plugin para ChatGPT Desktop está en `plugin/HardFire` (`npm run plugin:zip` arma el paquete).

## Relay para runners

Solo acepta clientes locales sin cabecera `Origin`. Cada runner usa una pestaña de juego aislada (`hardfire_tab_new`).

| Endpoint | Qué hace |
|---|---|
| `POST /relay` | Una request HTTP con la sesión de la pestaña. Devuelve las redirecciones sin seguirlas y siembra cookies (`set_cookies` o cabecera `Cookie`). |
| `POST /relay/ws/open`, `/send`, `/recv`, `/close` | El WebSocket real de Chromium dentro de la pestaña. `recv` no pierde frames si un poll se corta. |
| `POST /relay/capture` | Abre una URL en la pestaña y devuelve las primeras requests del cliente oficial que coincidan, con su respuesta (también dentro de iframes). |

Los runners Rust ([Runner-final](https://github.com/Shisetsu-Code/Runner-final), rama `consolidado/codigo-vivo-20261209`) lo usan con `RUNNER_HARDFIRE=http://127.0.0.1:8766`.

## Tests

```powershell
npm test
```

Al 2026-12-09 fallan 7 que no tocan el relay: 5 del plugin empaquetado y 2 del fuzzer de Nolimit.

## Instalador

`npm run dist:win` arma un instalador NSIS en `dist/` con electron-builder.

## Documentación

`docs/` tiene la guía de Electron y Chat normal y los aprendizajes de integración.
