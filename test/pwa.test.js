import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, cp, readFile, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import vm from 'node:vm';
import { buildOfflineWorker } from '../scripts/build-pwa.mjs';
import { ELEMENT_IMAGES } from '../src/element-images.js';
import { DIAGRAMS } from '../src/lesson-view.js';

test('offline bundle includes every local file, changes version with content and respects subpath scopes', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'chemistryquiz-pwa-'));
  try {
    await cp('src', directory, { recursive: true });
    await cp('licenses', join(directory, 'licenses'), { recursive: true });
    const first = await buildOfflineWorker(directory);
    for (const path of ['index.html', 'elements.js', 'storage.js', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'manifest.webmanifest']) assert.ok(first.paths.includes(path));
    assert.ok(!first.paths.includes('sw.js'));
    assert.ok(first.paths.includes('element-images.js'));
    for (const path of ['lessons.js', 'lesson-view.js', 'questions.js', ...Object.keys(DIAGRAMS).map(id => `diagrams/${id}.svg`)]) assert.ok(first.paths.includes(path), path);
    for (const path of ['licenses/FAL-1.3.txt', 'licenses/GFDL-1.2.txt']) assert.ok(first.paths.includes(path));
    for (const image of Object.values(ELEMENT_IMAGES).filter(image => image.src)) assert.ok(first.paths.includes(image.src));
    assert.equal((await buildOfflineWorker(directory)).version, first.version);
    await writeFile(join(directory, 'version.txt'), 'new build');
    const second = await buildOfflineWorker(directory); assert.notEqual(first.version, second.version);
    const listeners = new Map(), contents = new Map(), removed = [];
    let claimed = false;
    const context = {
      URL, Request,
      self: { registration: { scope: 'https://example.test/ChemistryQuiz/' }, clients: { claim: async () => { claimed = true; } }, addEventListener: (type, listener) => listeners.set(type, listener) },
      caches: {
        open: async () => ({ addAll: async requests => { for (const request of requests) contents.set(request.url, `cached:${request.url}`); }, match: async key => contents.get(key) }),
        keys: async () => ['worldquiz:other', 'chemistryquiz:https://example.test/Other/:old', 'chemistryquiz:https://example.test/ChemistryQuiz/:old'],
        delete: async key => { removed.push(key); },
      },
      fetch: async request => `network:${request.url}`,
    };
    vm.runInNewContext(await readFile(join(directory, 'sw.js'), 'utf8'), context);
    let job;
    listeners.get('install')({ waitUntil: promise => { job = promise; } }); await job;
    assert.ok(contents.has('https://example.test/ChemistryQuiz/elements.js'));
    listeners.get('activate')({ waitUntil: promise => { job = promise; } }); await job;
    assert.equal(claimed, true);
    assert.deepEqual(removed, ['chemistryquiz:https://example.test/ChemistryQuiz/:old']);
    for (const url of ['https://example.test/ChemistryQuiz/', 'https://example.test/ChemistryQuiz/?source=pwa']) {
      let response;
      listeners.get('fetch')({ request: new Request(url), respondWith: promise => { response = promise; } });
      assert.equal(await response, 'cached:https://example.test/ChemistryQuiz/index.html');
    }
    let intercepted = false;
    listeners.get('fetch')({ request: new Request('https://de.wikipedia.org/wiki/Sauerstoff'), respondWith: () => { intercepted = true; } });
    assert.equal(intercepted, false);
    assert.equal(listeners.has('message'), false, 'updates use the natural worker lifecycle');
    const manifest = JSON.parse(await readFile(join(directory, 'manifest.webmanifest'), 'utf8'));
    assert.equal(manifest.start_url, './'); assert.equal(manifest.scope, './');
    for (const icon of manifest.icons) {
      const png = await readFile(join(directory, icon.src));
      assert.equal(png.subarray(1, 4).toString(), 'PNG');
      const size = Number(icon.sizes.split('x')[0]); assert.equal(png.readUInt32BE(16), size); assert.equal(png.readUInt32BE(20), size);
    }
  } finally { await rm(directory, { recursive: true, force: true }); }
});

test('installation handles standalone display, one-shot prompts and installation completion', async () => {
  const windowListeners = new Map(), buttonListeners = new Map();
  const button = { hidden: true, addEventListener: (type, listener) => buttonListeners.set(type, listener) };
  const status = { textContent: '' };
  let displayChanged;
  const standalone = { matches: true, addEventListener: (_, listener) => { displayChanged = listener; } };
  const context = {
    document: { querySelector: selector => selector === '#installApp' ? button : status },
    matchMedia: () => standalone,
    navigator: {},
    window: { addEventListener: (type, listener) => windowListeners.set(type, listener) },
  };
  // Supply the module URL when evaluating browser code in the VM script context.
  const source = (await readFile('src/pwa.js', 'utf8')).replace('import.meta.url', JSON.stringify('https://example.test/ChemistryQuiz/pwa.js'));
  vm.runInNewContext(source, context);
  assert.equal(status.textContent, 'Offline noch nicht verfügbar');
  let prompted = 0, prevented = false;
  const prompt = { preventDefault: () => { prevented = true; }, prompt: async () => { prompted++; throw Error('dismissed'); } };
  windowListeners.get('beforeinstallprompt')(prompt);
  assert.equal(prevented, true);
  assert.equal(button.hidden, true);
  standalone.matches = false;
  windowListeners.get('beforeinstallprompt')(prompt);
  assert.equal(button.hidden, false);
  await buttonListeners.get('click')();
  await buttonListeners.get('click')();
  assert.equal(prompted, 1);
  assert.equal(button.hidden, true);
  windowListeners.get('beforeinstallprompt')(prompt);
  standalone.matches = true; displayChanged();
  assert.equal(button.hidden, true);
  standalone.matches = false;
  windowListeners.get('beforeinstallprompt')(prompt);
  windowListeners.get('appinstalled')();
  assert.equal(button.hidden, true);
  await buttonListeners.get('click')();
  assert.equal(prompted, 1);
});
