// Build first and run with a disposable Chromium profile. See README.md.
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname } from 'node:path';

const directory = resolve('dist');
const workerSource = await readFile(resolve(directory, 'sw.js'), 'utf8');
const updatedWorkers = new Set();
const mime = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.svg': 'image/svg+xml', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const server = createServer(async (request, response) => {
  try {
    let path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const updated = updatedWorkers.has(path);
    if (path.startsWith('/ChemistryQuiz/')) path = path.slice('/ChemistryQuiz'.length);
    const file = resolve(directory, `.${path.endsWith('/') ? `${path}index.html` : path}`);
    if (!file.startsWith(`${directory}/`)) throw Error('Invalid path');
    const content = path === '/sw.js' && updated
      ? workerSource.replace(/const VERSION = "([a-f0-9]+)";/, 'const VERSION = "$1-update-test";')
      : await readFile(file);
    response.writeHead(200, { 'Content-Type': mime[extname(file)] || 'text/plain', 'Cache-Control': 'no-store' });
    response.end(content);
  } catch {
    response.writeHead(404);
    response.end();
  }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;
let ws;
try {
  const debuggerUrl = process.argv[2] || 'http://127.0.0.1:9224';
  const targets = await (await fetch(`${debuggerUrl}/json`)).json();
  ws = new WebSocket(targets.find(target => target.type === 'page').webSocketDebuggerUrl);
  await new Promise(resolve => ws.addEventListener('open', resolve, { once: true }));
  let serial = 0;
  const pending = new Map();
  const exceptions = [];
  ws.addEventListener('message', event => {
    const message = JSON.parse(event.data);
    if (message.id) {
      const task = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) task.reject(message.error);
      else task.resolve(message.result);
    }
    if (message.method === 'Runtime.exceptionThrown') exceptions.push(message.params.exceptionDetails);
  });
  function cdp(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = ++serial;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async function evaluate(expression) {
    const result = await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
    return result.result.value;
  }
  async function wait(expression) {
    for (let attempt = 0; attempt < 150; attempt++) {
      if (await evaluate(expression)) return;
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    throw Error(`Timed out: ${expression}`);
  }
  const click = selector => evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);
  const ready = () => wait(`document.querySelectorAll('.element').length === 118 && document.querySelector('#offlineStatus').textContent === 'Offline verfügbar'`);
  const storage = () => evaluate(`JSON.stringify(Object.fromEntries(Object.entries(localStorage).sort()))`);
  await cdp('Page.enable');
  await cdp('Runtime.enable');
  await cdp('Network.enable');
  for (const scope of ['/', '/ChemistryQuiz/']) {
    const base = `${origin}${scope}`;
    const prefix = `chemistryquiz:${base}:`;
    await cdp('Page.navigate', { url: base });
    await ready();
    await wait(`navigator.serviceWorker.controller?.scriptURL === ${JSON.stringify(`${base}sw.js`)}`);
    const manifest = await cdp('Page.getAppManifest');
    assert.deepEqual(manifest.errors, []);
    const data = JSON.parse(manifest.data);
    assert.equal(data.short_name, 'ChemistryQuiz');
    assert.equal(data.display, 'standalone');
    assert.equal(data.scope, './');
    assert.equal(data.start_url, './');
    const cacheNames = await evaluate(`caches.keys()`);
    const bundle = JSON.parse(workerSource.match(/const FILES = (.*);/)[1]);
    const cachedPaths = await evaluate(`(async()=>{
      const name=(await caches.keys()).find(name=>name.startsWith(${JSON.stringify(prefix)}));
      return (await (await caches.open(name)).keys()).map(request=>request.url);
    })()`);
    assert.deepEqual(cachedPaths.sort(), bundle.map(path => new URL(path, base).href).sort());
    await evaluate(`localStorage.setItem('pwa-test-preserve', 'saved')`);
    await cdp('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
    await cdp('Page.navigate', { url: `${base}?offline-test=1` });
    await ready();
    assert.equal(await evaluate(`localStorage.getItem('pwa-test-preserve')`), 'saved');
    await click('[data-mode="learn"]');
    await click('.element[data-number="6"]');
    await wait(`!document.querySelector('#elementImage').hidden && document.querySelector('#elementImage').naturalWidth>0`);
    assert.equal(await evaluate(`document.querySelector('#elementImage').getAttribute('src')`), 'images/elements/6.webp');
    for (const number of [2, 61, 87, 96]) {
      await click(`.element[data-number="${number}"]`);
      await wait(`!document.querySelector('#elementImage').hidden && document.querySelector('#elementImage').naturalWidth>0`);
      assert.equal(await evaluate(`document.querySelector('#elementImage').getAttribute('src')`), `images/elements/${number}.webp`);
    }
    await click('.element[data-number="118"]');
    assert.equal(await evaluate(`document.querySelector('#elementName').textContent`), 'Oganesson');
    for (const topic of ['find', 'symbol', 'number']) {
      await click(`[data-mode="${topic}"]`);
      await click('#start');
      // Any answer suffices to check offline scoring, feedback and persistence.
      await click(topic === 'find' ? '.element[data-number="1"]' : '#choices button');
      assert.equal(await evaluate(`document.querySelector('#elementInfo').hidden`), false);
      assert.ok(await evaluate(`document.querySelector('#feedback').textContent.length > 0`));
    }
    await click('[data-mode="chemistry"]');
    await click('[data-lesson="wasser"]');
    await wait(`[...document.querySelectorAll('#lessonArea img')].every(i => i.complete && i.naturalWidth > 0)`);
    await click('#startLessonChecks');
    for (let i = 0; i < 3; i++) {
      await click('#choices [data-answer="0"]'); await click('#next');
    }
    assert.equal(await evaluate(`document.getElementById('resultTitle').textContent`), '3 von 3 richtig');
    assert.equal(await evaluate(`JSON.parse(localStorage.getItem('chemistryQuiz:lessons')).entries.wasser.correct`), 3);
    const progress = await evaluate(`localStorage.getItem('chemistryQuiz:progress')`);
    assert.ok(progress);
    await cdp('Page.reload');
    await ready();
    assert.equal(await evaluate(`localStorage.getItem('chemistryQuiz:progress')`), progress);
    await click('[data-mode="correction"]');
    assert.equal(await evaluate(`document.querySelector('#settingsTitle').textContent`), 'Fehler & Wiederholen');
    await click('[data-mode="symbol"]');
    await click('#autoNext');
    await click('#start');
    await click('#choices button');
    await cdp('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
    const savedStorage = await storage();
    const question = await evaluate(`document.querySelector('#question').textContent`);
    await evaluate(`window.pwaUpdateMarker = 'round-still-open'`);
    updatedWorkers.add(`${scope}sw.js`);
    await evaluate(`(async()=>{await (await navigator.serviceWorker.getRegistration()).update()})()`);
    await wait(`(async()=>!!(await navigator.serviceWorker.getRegistration()).waiting)()`);
    assert.equal(await evaluate(`window.pwaUpdateMarker`), 'round-still-open');
    assert.equal(await evaluate(`document.querySelector('#question').textContent`), question);
    assert.equal(await evaluate(`document.querySelector('#offlineStatus').textContent`), 'Offline verfügbar');
    assert.equal(await storage(), savedStorage);
    // Navigating away removes the last client without skipWaiting or forced reload.
    await cdp('Page.navigate', { url: 'about:blank' });
    await new Promise(resolve => setTimeout(resolve, 1000));
    await cdp('Page.navigate', { url: base });
    await ready();
    await wait(`(async()=>{
      const registration=await navigator.serviceWorker.getRegistration();
      const names=(await caches.keys()).filter(name=>name.startsWith(${JSON.stringify(prefix)}));
      return !registration.waiting && names.length===1 && names[0].endsWith('-update-test');
    })()`);
    assert.equal(await storage(), savedStorage);
    for (const name of cacheNames.filter(name => !name.startsWith(prefix))) {
      assert.ok(await evaluate(`caches.has(${JSON.stringify(name)})`), 'Other scopes retain their caches');
    }
    console.log(`PWA checks passed at ${scope}: manifest, full cache, offline launch and answers, saved progress, waiting update and activation.`);
  }
  assert.deepEqual(exceptions, []);
} finally {
  ws?.close();
  await new Promise(resolve => server.close(resolve));
}
