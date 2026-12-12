'use strict';
// Cierra las pestañas que abrió un runner y quedaron sin uso. Un runner cierra
// las suyas al terminar; si muere antes, nadie más lo hace. Sólo se siguen las
// creadas en blanco y en segundo plano (hardfire_tab_new de un runner): las que
// abre una persona no entran nunca.
const IDLE_MS = Number(process.env.HARDFIRE_RUNNER_TAB_IDLE_MS) || 10 * 60 * 1000;
const tabs = new Map(); // id -> { busy, at }
let timer = null;

function track(id, now = Date.now()) { if (Number.isInteger(id)) tabs.set(id, { busy: 0, at: now }); }
function forget(id) { tabs.delete(id); }
/** Marca uso mientras dura `run`: una pestaña con un pedido en curso no se cierra. */
async function use(id, run) {
  const entry = tabs.get(id);
  if (!entry) return run();
  entry.busy += 1;
  try { return await run(); } finally { entry.busy -= 1; entry.at = Date.now(); }
}
function idle(now = Date.now()) {
  return [...tabs].filter(([, t]) => t.busy === 0 && now - t.at >= IDLE_MS).map(([id]) => id);
}
async function sweep(close, now = Date.now()) {
  const closed = [];
  for (const id of idle(now)) {
    tabs.delete(id);
    try { await close(id); closed.push(id); } catch { /* ya no existe */ }
  }
  return closed;
}
function start(close) {
  if (timer) return;
  timer = setInterval(() => { void sweep(close); }, 60 * 1000);
  timer.unref?.();
}
module.exports = { track, forget, use, idle, sweep, start, IDLE_MS };
