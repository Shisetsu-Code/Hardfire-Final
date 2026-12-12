'use strict';
const test = require('node:test');
const assert = require('node:assert');
const tabs = require('../src/runner-tabs');

test('cierra sólo pestañas de runner sin uso y nunca una con un pedido en curso', async () => {
  const closed = []; const close = async id => { closed.push(id); };
  const t0 = Date.now(); const later = t0 + tabs.IDLE_MS + 60000;
  tabs.track(1, t0); tabs.track(2, t0);
  assert.deepEqual(await tabs.sweep(close, t0 + 1000), []);
  let finish; const running = tabs.use(2, () => new Promise(r => { finish = r; }));
  assert.deepEqual(await tabs.sweep(close, later), [1]);
  finish(); await running;
  assert.deepEqual(await tabs.sweep(close, Date.now() + 1000), []);
  assert.deepEqual(await tabs.sweep(close, Date.now() + tabs.IDLE_MS + 1), [2]);
  assert.equal(await tabs.use(99, async () => 'persona'), 'persona');
  assert.deepEqual(await tabs.sweep(close, later * 2), []);
  assert.deepEqual(closed, [1, 2]);
});
