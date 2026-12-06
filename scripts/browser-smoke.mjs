// Run against the built app and a disposable Chromium profile. See README.md.
import assert from 'node:assert/strict';
import { writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ELEMENTS } from '../src/elements.js';
import { ELEMENT_IMAGES } from '../src/element-images.js';
import { questionText } from '../src/game.js';
import { LESSONS, LESSON_QUESTIONS } from '../src/lessons.js';

const base = process.argv[2] || 'http://localhost:8000/';
const debuggerUrl = process.argv[3] || 'http://127.0.0.1:9224';
const targets = await (await fetch(`${debuggerUrl}/json`)).json();
const page = targets.find(t => t.type === 'page');
assert.ok(page, 'Chromium needs a page target');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { ws.addEventListener('open', resolve, { once: true }); ws.addEventListener('error', reject, { once: true }); });
let serial = 0;
const pending = new Map(), exceptions = [], failures = [];
ws.addEventListener('message', event => {
  const message = JSON.parse(event.data);
  if (message.id) {
    const request = pending.get(message.id); pending.delete(message.id);
    if (message.error) request.reject(Error(JSON.stringify(message.error))); else request.resolve(message.result);
  }
  if (message.method === 'Runtime.exceptionThrown') exceptions.push(message.params.exceptionDetails);
  if (message.method === 'Network.responseReceived' && message.params.response.status >= 400) failures.push(message.params.response.url);
});
function cdp(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++serial; pending.set(id, { resolve, reject }); ws.send(JSON.stringify({ id, method, params }));
  });
}
async function evaluate(expression) {
  const result = await cdp('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  return result.result.value;
}
async function wait(expression) {
  for (let i = 0; i < 100; i++) {
    if (await evaluate(expression)) return;
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  throw Error(`Timed out: ${expression}`);
}
const click = selector => evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);
async function key(key, code = key) {
  const windowsVirtualKeyCode = { Enter: 13, Escape: 27, ' ': 32 }[key];
  await cdp('Input.dispatchKeyEvent', { type: 'keyDown', key, code, windowsVirtualKeyCode, ...(key === 'Enter' ? { text: '\r' } : {}) });
  await cdp('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode });
}
async function mouseClick(x, y) {
  await cdp('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
  await cdp('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
}
async function checkImageDialog(number) {
  const photo = ELEMENT_IMAGES[number];
  await click('#openElementImage');
  await wait(`document.getElementById('elementImageDialog').open && document.getElementById('enlargedElementImage').complete && document.getElementById('enlargedElementImage').naturalWidth>0`);
  assert.equal(await evaluate(`document.activeElement.id`), 'closeElementImage');
  assert.equal(await evaluate(`document.getElementById('elementImageTitle').textContent`), ELEMENTS[number - 1].name);
  assert.equal(await evaluate(`document.getElementById('enlargedElementImage').getAttribute('src')`), photo.src);
  assert.equal(await evaluate(`document.getElementById('enlargedElementImage').alt`), photo.alt);
  assert.equal(await evaluate(`document.getElementById('enlargedElementCaption').textContent`), photo.caption);
  assert.equal(await evaluate(`document.getElementById('enlargedElementAuthor').textContent`), photo.author);
  assert.equal(await evaluate(`document.getElementById('enlargedElementSource').getAttribute('href')`), photo.source);
  assert.equal(await evaluate(`document.getElementById('enlargedElementLicense').getAttribute('href')`), photo.licenseFile ?? photo.licenseUrl);
  assert.equal(await evaluate(`(()=>{
    const dialog=document.getElementById('elementImageDialog'), image=document.getElementById('enlargedElementImage');
    const d=dialog.getBoundingClientRect(), r=image.getBoundingClientRect();
    return d.left>=0 && d.right<=innerWidth && d.top>=0 && d.bottom<=innerHeight && dialog.scrollWidth<=dialog.clientWidth && r.width<=image.naturalWidth && Math.abs(r.width/r.height-image.naturalWidth/image.naturalHeight)<.02;
  })()`), true, 'dialog fits the viewport and photo keeps its proportions without upscaling');
}
const choose = (id, value) => evaluate(`document.getElementById(${JSON.stringify(id)}).value=${JSON.stringify(String(value))};document.getElementById(${JSON.stringify(id)}).dispatchEvent(new Event('change'))`);
const attempts = () => evaluate(`Object.values(JSON.parse(localStorage.getItem('chemistryQuiz:progress')||'{}').entries||{}).reduce((n,e)=>n+e.attempts,0)`);
async function target(topic) {
  const prompt = await evaluate(`document.getElementById('question').textContent`);
  const element = ELEMENTS.find(e => questionText({ topic, number: e.number }) === prompt);
  assert.ok(element, `Recognised ${topic} question: ${prompt}`); return element.number;
}
async function answer(topic, correct = true) {
  const number = await target(topic);
  let selected = number;
  if (!correct) selected = topic === 'find' ? (number === 1 ? 2 : 1)
    : await evaluate(`Number([...document.querySelectorAll('#choices button')].find(b=>Number(b.dataset.answer)!==${number}).dataset.answer)`);
  await click(topic === 'find' ? `.element[data-number="${selected}"]` : `#choices [data-answer="${selected}"]`);
  assert.equal(await evaluate(`document.getElementById('elementInfo').hidden`), false);
  assert.ok((await evaluate(`document.getElementById('feedback').textContent`)).includes(ELEMENTS[number - 1].name));
  return number;
}
try {
  await cdp('Page.enable'); await cdp('Runtime.enable'); await cdp('Network.enable');
  await cdp('Storage.clearDataForOrigin', { origin: new URL(base).origin, storageTypes: 'all' });
  await cdp('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1100, deviceScaleFactor: 1, mobile: false });
  await cdp('Page.navigate', { url: base });
  await wait(`document.querySelectorAll('.element').length===118`);
  await wait(`Boolean(navigator.serviceWorker.controller)`);
  const search = query => evaluate(`document.getElementById('searchInput').value=${JSON.stringify(query)};document.getElementById('searchInput').dispatchEvent(new Event('input'))`);
  await search(' fe ');
  assert.equal(await evaluate(`document.querySelector('#searchResults button').textContent`), '26 · Fe · Eisen');
  await click('#searchResults button');
  assert.equal(await evaluate(`document.getElementById('elementName').textContent`), 'Eisen');
  assert.equal(await evaluate(`document.activeElement.dataset.number`), '26');
  await search('118');
  await evaluate(`document.getElementById('searchInput').focus()`);
  await key('Enter');
  assert.equal(await evaluate(`document.getElementById('elementName').textContent`), 'Oganesson');
  assert.equal(await evaluate(`document.activeElement.dataset.number`), '118');
  await search('unknown');
  assert.equal(await evaluate(`document.getElementById('searchResults').hidden`), true);
  assert.ok((await evaluate(`document.getElementById('searchStatus').textContent`)).includes('Keine Elemente'));
  await evaluate(`document.getElementById('searchInput').focus()`);
  await key('Escape');
  assert.equal(await evaluate(`document.getElementById('searchInput').value`), '');
  await search('stoff');
  assert.equal(await evaluate(`document.querySelectorAll('#searchResults button').length`), 4);
  await click('#clearSearch');
  assert.equal(await evaluate(`document.activeElement.id`), 'searchInput');
  assert.equal(await evaluate(`document.getElementById('searchStatus').textContent`), '');
  for (const [number, photo] of Object.entries(ELEMENT_IMAGES).filter(([, image]) => image.src)) {
    await click(`.element[data-number="${number}"]`);
    await wait(`!document.getElementById('elementImage').hidden && document.getElementById('elementImage').naturalWidth>0`);
    assert.equal(await evaluate(`document.getElementById('elementImage').getAttribute('src')`), photo.src);
    assert.equal(await evaluate(`document.getElementById('elementImageCaption').textContent`), photo.caption);
  }
  await evaluate(`window.oldElementImage=document.getElementById('elementImage')`);
  await click('.element[data-number="118"]');
  await evaluate(`window.oldElementImage.dispatchEvent(new Event('load'));window.oldElementImage.dispatchEvent(new Event('error'));delete window.oldElementImage`);
  assert.equal(await evaluate(`document.getElementById('elementImagePlaceholder').hidden`), false);
  assert.ok((await evaluate(`document.getElementById('elementImageCaption').textContent`)).includes('Oganesson'));
  assert.equal(await evaluate(`document.getElementById('openElementImage').disabled`), true);
  await click('#openElementImage');
  assert.equal(await evaluate(`document.getElementById('elementImageDialog').open`), false);
  await click('.element[data-number="6"]');
  await wait(`!document.getElementById('elementImage').hidden`);
  await evaluate(`document.getElementById('elementImage').src='data:image/webp,invalid'`);
  await wait(`document.getElementById('elementImage').hidden && !document.getElementById('elementImagePlaceholder').hidden`);
  assert.ok((await evaluate(`document.getElementById('elementImageCaption').textContent`)).includes('nicht geladen'));
  assert.equal(await evaluate(`document.getElementById('openElementImage').disabled`), true);
  await click('#openElementImage');
  assert.equal(await evaluate(`document.getElementById('elementImageDialog').open`), false);
  for (const number of [1, 93, 98]) {
    await click(`.element[data-number="${number}"]`);
    await wait(`!document.getElementById('elementImage').hidden`);
    await checkImageDialog(number);
    await click('#closeElementImage');
    await wait(`!document.getElementById('elementImageDialog').open && document.activeElement.id==='openElementImage'`);
  }
  await key('Enter');
  await wait(`document.getElementById('elementImageDialog').open`);
  await key('Escape');
  await wait(`!document.getElementById('elementImageDialog').open && document.activeElement.id==='openElementImage'`);
  await key(' ', 'Space');
  await wait(`document.getElementById('elementImageDialog').open`);
  const inside = await evaluate(`(()=>{const r=document.getElementById('elementImageDialog').getBoundingClientRect();return {x:r.left+3,y:r.top+3}})()`);
  await mouseClick(inside.x, inside.y);
  assert.equal(await evaluate(`document.getElementById('elementImageDialog').open`), true, 'clicking dialog padding leaves it open');
  await mouseClick(2, 2);
  await wait(`!document.getElementById('elementImageDialog').open && document.activeElement.id==='openElementImage'`);
  await click('.element[data-number="2"]');
  assert.equal(await evaluate(`document.getElementById('pool').value`), 'first20');
  await evaluate(`document.querySelector('.element[data-number="1"]').focus()`);
  await cdp('Input.dispatchKeyEvent', { type: 'keyDown', key: 'ArrowRight', code: 'ArrowRight' });
  await cdp('Input.dispatchKeyEvent', { type: 'keyUp', key: 'ArrowRight', code: 'ArrowRight' });
  assert.equal(await evaluate(`document.activeElement.dataset.number`), '2');
  await cdp('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Enter', code: 'Enter', text: '\r', unmodifiedText: '\r', windowsVirtualKeyCode: 13, nativeVirtualKeyCode: 13 });
  await cdp('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Enter', code: 'Enter' });
  await wait(`document.getElementById('elementName').textContent==='Helium'`);
  const scrollState = () => evaluate(`(()=>{
    const sidebar=document.querySelector('.sidebar'), info=document.getElementById('elementInfo');
    return {page:scrollY,sidebar:sidebar.scrollTop,infoTop:info.getBoundingClientRect().top};
  })()`);
  const cellVisible = number => evaluate(`(()=>{
    const cell=document.querySelector('.element[data-number="${number}"]').getBoundingClientRect();
    const table=document.getElementById('tableScroll'), viewport=table.getBoundingClientRect();
    return cell.top>=viewport.top && cell.bottom<=viewport.top+table.clientHeight
      && cell.left>=viewport.left && cell.right<=viewport.left+table.clientWidth;
  })()`);
  for (const [width, height] of [[1440, 900], [900, 600]]) {
    await cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
    await evaluate(`document.getElementById('tableScroll').scrollIntoView({block:'end'});document.getElementById('tableScroll').scrollTop=0`);
    await evaluate(`new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))`);
    assert.equal(await evaluate(`document.getElementById('tableScroll').scrollHeight>document.getElementById('tableScroll').clientHeight`), true);
    const before = await scrollState();
    const point = await evaluate(`(()=>{const r=document.getElementById('tableScroll').getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+Math.min(100,r.height/2)}})()`);
    const wheel = () => cdp('Input.dispatchMouseEvent', { type: 'mouseWheel', ...point, deltaX: 0, deltaY: 2000 });
    await wheel();
    await wait(`document.getElementById('tableScroll').scrollTop>0`);
    await evaluate(`new Promise(resolve=>setTimeout(resolve,200))`);
    assert.deepEqual(await scrollState(), before, `table wheel leaves page and infobox stationary at ${width}x${height}`);
    await wheel();
    await evaluate(`new Promise(resolve=>setTimeout(resolve,200))`);
    assert.deepEqual(await scrollState(), before, 'wheel at table boundary does not scroll the page');
    await click('.element[data-number="118"]');
    assert.equal(await cellVisible(118), true, 'selection reveals bottom-right element');
    await click('.element[data-number="1"]');
    assert.equal(await cellVisible(1), true, 'selection reveals top-left element');
    assert.equal((await scrollState()).page, before.page, 'revealing an element does not move the page');
    await evaluate(`document.querySelector('.element[data-number="70"]').focus();document.getElementById('tableScroll').scrollTop=0`);
    await cdp('Input.dispatchKeyEvent', { type: 'keyDown', key: 'ArrowDown', code: 'ArrowDown' });
    await cdp('Input.dispatchKeyEvent', { type: 'keyUp', key: 'ArrowDown', code: 'ArrowDown' });
    assert.equal(await evaluate(`document.activeElement.dataset.number`), '102');
    assert.equal(await cellVisible(102), true, 'arrow navigation reveals the focused bottom-row element');
    await click('.element[data-number="2"]');
  }
  for (const [width, height] of [[390, 844], [320, 568], [640, 360]]) {
    await cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: true });
    await click('.element[data-number="35"]');
    await wait(`!document.getElementById('elementImage').hidden`);
    assert.equal(await evaluate(`(()=>{
      const image=document.getElementById('elementImage'), frame=image.parentElement;
      return image.clientWidth<=frame.clientWidth && image.clientHeight<=frame.clientHeight;
    })()`), true, 'thumbnail fits inside its compact frame');
    const layout = () => evaluate(`(()=>{
      const table=document.getElementById('tableScroll').getBoundingClientRect();
      const info=document.getElementById('elementInfo').getBoundingClientRect();
      return {tableVisible:Math.min(innerHeight,table.bottom)-Math.max(0,table.top),infoBottom:info.bottom,infoHeight:info.height};
    })()`);
    const compact = await layout();
    assert.ok(compact.tableVisible >= height / 2 - 1, `table retains half the viewport at ${width}x${height}`);
    assert.ok(compact.infoBottom <= height + 1, 'profile fits below the visible table');
    await evaluate(`document.getElementById('elementImageCredits').open=true`);
    const expanded = await layout();
    assert.equal(expanded.tableVisible, compact.tableVisible, 'expanding credits does not displace the table');
    assert.ok(expanded.infoBottom <= height + 1, 'expanded credits stay within the available profile height');
    const before = await scrollState();
    await evaluate(`document.getElementById('elementInfo').scrollTop=10000`);
    assert.ok(await evaluate(`document.getElementById('elementInfo').scrollTop>0`), 'long profile scrolls internally');
    assert.deepEqual(await scrollState(), before, 'scrolling the profile leaves page and table in place');
    await click('.element[data-number="61"]');
    assert.equal(await evaluate(`document.getElementById('elementInfo').scrollTop`), 0, 'new selection starts at the top of the profile');
    for (const number of [1, 93]) {
      await click(`.element[data-number="${number}"]`);
      await wait(`!document.getElementById('elementImage').hidden`);
      await checkImageDialog(number);
      if (number === 93) {
        const screenshot = await cdp('Page.captureScreenshot', { format: 'png' });
        await writeFile(join(tmpdir(), `chemistryquiz-image-dialog-${width}.png`), Buffer.from(screenshot.data, 'base64'));
      }
      await click('#closeElementImage');
    }
    await click('.element[data-number="35"]');
    const screenshot = await cdp('Page.captureScreenshot', { format: 'png' });
    await writeFile(join(tmpdir(), `chemistryquiz-compact-${width}.png`), Buffer.from(screenshot.data, 'base64'));
  }
  for (const width of [1440, 390, 320]) {
    await cdp('Emulation.setDeviceMetricsOverride', { width, height: 1000, deviceScaleFactor: 1, mobile: width < 500 });
    await click('.element[data-number="6"]');
    await wait(`!document.getElementById('elementImage').hidden`);
    assert.equal(await evaluate(`document.getElementById('elementImage').getBoundingClientRect().width <= 160`), true);
    await click('.element[data-number="2"]');
    assert.equal(await evaluate(`document.documentElement.scrollWidth <= innerWidth`), true, `no page overflow at ${width}px`);
    if (width < 500) {
      assert.equal(await evaluate(`document.getElementById('tableScroll').scrollWidth > document.getElementById('tableScroll').clientWidth`), true);
      assert.equal(await evaluate(`document.getElementById('tableScroll').scrollHeight > document.getElementById('tableScroll').clientHeight`), true, 'phone table scrolls vertically');
      await cdp('Emulation.setTouchEmulationEnabled', { enabled: true });
      await evaluate(`document.getElementById('tableScroll').scrollIntoView({block:'end'});document.getElementById('tableScroll').scrollTop=0;document.getElementById('tableScroll').scrollLeft=0`);
      await evaluate(`new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))`);
      const before = await scrollState();
      const point = await evaluate(`(()=>{const r=document.getElementById('tableScroll').getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()`);
      const swipe = async (deltaX, deltaY) => {
        await cdp('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ ...point, id: 1 }] });
        for (let step = 1; step <= 10; step++) {
          await cdp('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: point.x + deltaX * step / 10, y: point.y + deltaY * step / 10, id: 1 }] });
          await new Promise(resolve => setTimeout(resolve, 20));
        }
        await cdp('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        await evaluate(`new Promise(resolve=>setTimeout(resolve,300))`);
      };
      await swipe(0, -200);
      await wait(`document.getElementById('tableScroll').scrollTop>0`);
      assert.ok(await evaluate(`document.getElementById('tableScroll').scrollTop>0`), 'vertical touch swipe scrolls the phone table');
      assert.deepEqual(await scrollState(), before, 'vertical touch swipe leaves page and infobox stationary');
      await swipe(-100, 0);
      await wait(`document.getElementById('tableScroll').scrollLeft>0`);
      assert.ok(await evaluate(`document.getElementById('tableScroll').scrollLeft>0`), 'horizontal touch swipe scrolls the phone table');
      await evaluate(`document.getElementById('tableScroll').scrollTop=document.getElementById('tableScroll').scrollHeight`);
      await swipe(0, -200);
      assert.deepEqual(await scrollState(), before, 'touch swipe at table boundary does not scroll the page');
      await click('.element[data-number="118"]');
      assert.equal(await cellVisible(118), true, 'phone selection reveals bottom-right element');
      await click('.element[data-number="1"]');
      assert.equal(await cellVisible(1), true, 'phone selection reveals top-left element');
      await cdp('Emulation.setTouchEmulationEnabled', { enabled: false });
    }
    assert.equal(await evaluate(`[...document.querySelectorAll('.modeCard strong')].every(e=>e.scrollWidth<=e.clientWidth)`), true, 'mode names fit within cards');
    const screenshot = await cdp('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true });
    const path = join(tmpdir(), `chemistryquiz-${width}.png`);
    await writeFile(path, Buffer.from(screenshot.data, 'base64')); console.log(`Screenshot: ${path}`);
  }
  for (const topic of ['find', 'symbol', 'number']) {
    await click(`[data-mode="${topic}"]`); await choose('count', 5);
    if (await evaluate(`document.getElementById('autoNext').checked`)) await click('#autoNext');
    await click('#start');
    assert.equal(await evaluate(`document.getElementById('elementSearch').hidden`), true, 'search is unavailable during quiz rounds');
    const first = await target(topic);
    if (topic === 'find') {
      for (const [width, height] of [[1440, 900], [900, 600]]) {
        await cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
        await evaluate(`document.getElementById('questionBar').scrollIntoView({block:'nearest'});window.scrollTo(0,document.documentElement.scrollHeight)`);
        await evaluate(`new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))`);
        assert.equal(await evaluate(`(()=>{
          const q=document.getElementById('questionBar').getBoundingClientRect();
          const table=document.getElementById('tableSection').getBoundingClientRect();
          return q.top>=0 && q.bottom<=innerHeight && q.right<=table.left;
        })()`), true, `desktop question stays visible to the left after scrolling at ${width}x${height}`);
      }
      await cdp('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    }
    if (topic === 'find') {
      assert.equal(await evaluate(`[...document.querySelectorAll('.elementLabel')].every(e=>e.textContent==='')`), true);
      assert.equal(await evaluate(`document.querySelector('.element[data-number="${first}"]').getAttribute('aria-label').includes(${JSON.stringify(ELEMENTS[first - 1].name)})`), false);
    } else {
      assert.equal(await evaluate(`document.getElementById('tableSection').hidden && document.getElementById('elementInfo').hidden`), true);
      assert.equal(await evaluate(`document.querySelectorAll('#choices button').length`), 4);
    }
    await answer(topic, false);
    if (topic === 'find') {
      assert.equal(await cellVisible(first), true, 'quiz feedback reveals the answer within the table');
      await evaluate(`window.scrollTo(0,document.documentElement.scrollHeight)`);
      await evaluate(`new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))`);
      assert.equal(await evaluate(`(()=>{const q=document.getElementById('questionBar').getBoundingClientRect();return q.top>=0&&q.bottom<=innerHeight})()`), true, 'desktop feedback and question stay visible after answering: '+JSON.stringify(await evaluate(`(()=>{const q=document.getElementById('questionBar'),s=document.querySelector('.sidebar');return {question:q.getBoundingClientRect().toJSON(),sidebar:s.getBoundingClientRect().toJSON(),scroll:s.scrollTop,height:innerHeight}})()`)));
      const screenshot = await cdp('Page.captureScreenshot', { format: 'png' });
      await writeFile(join(tmpdir(), 'chemistryquiz-desktop-question.png'), Buffer.from(screenshot.data, 'base64'));
      await cdp('Emulation.setDeviceMetricsOverride', { width: 320, height: 1000, deviceScaleFactor: 1, mobile: true });
    }
    const before = await attempts();
    await click(`.element[data-number="${first}"]`);
    assert.equal(await attempts(), before, 'exploration after answering does not rescore');
    await click('#next');
    for (let i = 1; i < 5; i++) { await answer(topic); await click('#next'); }
    assert.equal(await evaluate(`document.getElementById('resultTitle').textContent`), '4 von 5 richtig');
    assert.equal(await evaluate(`document.querySelectorAll('#mistakeList li').length`), 1);
    await click('#retry');
    assert.equal(await target(topic), first);
    await answer(topic); await click('#next');
    assert.equal(await evaluate(`document.getElementById('resultTitle').textContent`), '1 von 1 richtig');
    assert.equal(await evaluate(`document.getElementById('recordMessage').textContent`), '', 'practice has no record');
  }
  assert.equal(await attempts(), 18);
  await click('#openProgress');
  assert.equal(await evaluate(`document.getElementById('progressDialog').open`), true);
  assert.ok((await evaluate(`document.getElementById('progressContent').textContent`)).includes('1 von 2 richtig'));
  await click('#closeProgress');
  await click('[data-mode="correction"]'); await click('#start');
  assert.equal(await evaluate(`document.getElementById('questionCount').textContent`), 'Frage 1 / 3');
  for (let i = 0; i < 3; i++) {
    const heading = await evaluate(`document.getElementById('questionTopic').textContent`);
    const topic = { 'Elemente finden': 'find', Elementsymbole: 'symbol', Ordnungszahlen: 'number' }[heading];
    await answer(topic); await click('#next');
  }
  assert.equal(await attempts(), 21);
  await click('#openProgress');
  assert.ok((await evaluate(`document.getElementById('progressContent').textContent`)).includes('Wiederholungen geschafft'));
  await click('#closeProgress');
  await click('#newRound');
  assert.equal(await evaluate(`document.getElementById('start').disabled`), true, 'no review available before its due date');
  await click('[data-mode="symbol"]');
  await click('#resetRecords'); await click('#cancelReset');
  assert.equal(await evaluate(`JSON.parse(localStorage.getItem('chemistryQuiz:records')).records['symbol:first20:5']`), 4);
  await click('#resetRecords'); await click('#resetCurrent');
  assert.equal(await evaluate(`JSON.parse(localStorage.getItem('chemistryQuiz:records')).records['symbol:first20:5']===undefined`), true);
  assert.equal(await evaluate(`JSON.parse(localStorage.getItem('chemistryQuiz:records')).records['find:first20:5']`), 4);
  await click('#resetRecords'); await click('#resetAll');
  assert.equal(await evaluate(`Object.keys(JSON.parse(localStorage.getItem('chemistryQuiz:records')).records).length`), 0);
  assert.equal(await attempts(), 21, 'resetting records keeps learning history');
  await click('#autoNext'); await click('#start'); await answer('symbol');
  await click('#openProgress');
  await new Promise(resolve => setTimeout(resolve, 1800));
  assert.equal(await evaluate(`document.getElementById('questionCount').textContent`), 'Frage 1 / 5', 'opening progress stops auto advance');
  await click('#closeProgress'); await click('#next'); await answer('symbol');
  await wait(`!document.getElementById('elementImage').hidden`);
  await click('#openElementImage');
  await new Promise(resolve => setTimeout(resolve, 1800));
  assert.equal(await evaluate(`document.getElementById('questionCount').textContent`), 'Frage 2 / 5', 'image viewer stops pending auto advance');
  await click('#closeElementImage');
  await new Promise(resolve => setTimeout(resolve, 1800));
  assert.equal(await evaluate(`document.getElementById('questionCount').textContent`), 'Frage 2 / 5', 'closing image viewer leaves manual continuation');
  await click('#next'); await answer('symbol');
  await wait(`document.getElementById('questionCount').textContent==='Frage 4 / 5'`);
  await click('#autoNext');
  await choose('pool', 'noble');
  assert.equal(await evaluate(`document.getElementById('quizStats').hidden`), true, 'pool change ends the current round');
  const saved = await attempts();
  const denied = await cdp('Page.addScriptToEvaluateOnNewDocument', { source: `Object.defineProperty(window,'localStorage',{get(){throw Error('storage denied for smoke test')}});` });
  await cdp('Page.reload'); await wait(`document.querySelectorAll('.element').length===118`);
  await click('.element[data-number="6"]');
  await wait(`!document.getElementById('elementImage').hidden && document.getElementById('elementImage').naturalWidth>0`);
  await click('[data-mode="symbol"]'); await click('#autoNext'); await click('#start'); await answer('symbol');
  assert.ok((await evaluate(`document.getElementById('storageStatus').textContent`)).includes('Sitzung'), 'blocked storage shows a warning while the quiz works');
  await cdp('Page.removeScriptToEvaluateOnNewDocument', { identifier: denied.identifier });
  await cdp('Page.reload'); await wait(`document.querySelectorAll('.element').length===118`);
  assert.equal(await attempts(), saved, 'answers persist across reload');
  assert.equal(await evaluate(`document.querySelector('[data-mode="learn"]').getAttribute('aria-pressed')`), 'true');
  await cdp('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
  await cdp('Page.reload'); await wait(`document.querySelectorAll('.element').length===118`);
  await click('[data-mode="symbol"]'); await click('#autoNext'); await click('#start'); await answer('symbol');
  assert.equal(await attempts(), saved + 1, 'quiz and saving work offline');
  // Learn and persist all six lessons while offline, then review lesson and element mistakes together.
  await click('[data-mode="chemistry"]');
  assert.equal(await evaluate(`document.querySelectorAll('[data-lesson]').length`), 6);
  async function answerLesson(correct = true) {
    const id = await evaluate(`document.getElementById('questionBar').dataset.questionId`);
    const data = LESSON_QUESTIONS.get(id); assert.ok(data, `Known lesson question: ${id}`);
    assert.equal(await evaluate(`document.getElementById('lessonArea').hidden && document.getElementById('tableSection').hidden && document.getElementById('elementInfo').hidden`), true, 'explanations and element profiles hidden during checks');
    const value = correct ? data.correct : data.options.find(o => o.id !== data.correct).id;
    await click(`#choices [data-answer="${value}"]`);
    assert.ok((await evaluate(`document.getElementById('feedback').textContent`)).includes(data.options.find(o => o.id === value).explanation));
    assert.equal(await evaluate(`document.documentElement.scrollWidth <= innerWidth`), true, 'lesson checks fit mobile width');
    const before = await attempts(); await click(`#choices [data-answer="${value}"]`);
    assert.equal(await attempts(), before, 'lesson double submission does not count');
  }
  for (const [index, lesson] of LESSONS.entries()) {
    await click(`[data-lesson="${lesson.id}"]`);
    assert.equal(await evaluate(`document.activeElement.id`), 'lessonHeading');
    await wait(`[...document.querySelectorAll('#lessonArea img')].every(i => i.complete && i.naturalWidth > 0 && i.alt.length > 10)`);
    assert.equal(await evaluate(`document.querySelectorAll('.lessonSection').length`), 3);
    await cdp('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
    assert.equal(await evaluate(`document.documentElement.scrollWidth <= innerWidth`), true, 'lesson fits mobile width');
    if (!index) {
      await cdp('Page.captureScreenshot', { format: 'png' }).then(s => writeFile(join(tmpdir(), 'chemistryquiz-lesson-mobile.png'), Buffer.from(s.data, 'base64')));
      await cdp('Page.reload'); await wait(`document.getElementById('resumeLesson')`);
      assert.equal(await evaluate(`document.querySelector('[data-mode="chemistry"]').getAttribute('aria-pressed')`), 'true', 'reload opens lesson overview');
      await click('#resumeLesson');
      await evaluate(`document.getElementById('startLessonChecks').focus()`); await key('Enter');
      await answerLesson(false);
      await new Promise(resolve => setTimeout(resolve, 1800));
      assert.equal(await evaluate(`document.getElementById('questionCount').textContent`), 'Frage 1 / 3', 'lesson explanations advance manually');
      await cdp('Page.reload'); await wait(`document.getElementById('resumeLesson')`);
      assert.equal(await evaluate(`JSON.parse(localStorage.getItem('chemistryQuiz:lessons')).entries.bausteine`), undefined, 'unfinished checks do not complete lesson');
      await click('#resumeLesson');
    }
    await click('#startLessonChecks');
    for (let i = 0; i < 3; i++) { await answerLesson(!(index === 0 && i === 0)); await click('#next'); }
    assert.equal(await evaluate(`document.getElementById('resultTitle').textContent`), `${index ? 3 : 2} von 3 richtig`);
    assert.equal(await evaluate(`JSON.parse(localStorage.getItem('chemistryQuiz:lessons')).entries[${JSON.stringify(lesson.id)}].total`), 3);
    assert.equal(await evaluate(`document.getElementById('recordMessage').textContent`), '', 'lessons have no personal records');
    if (!index) {
      await click('#mistakeList button');
      assert.equal(await evaluate(`document.activeElement.closest('.lessonSection').id`), 'lesson-section-0', 'mistake links focus relevant explanation');
      await click('#startLessonChecks');
      for (let i = 0; i < 3; i++) { await answerLesson(i !== 0); await click('#next'); }
      await click('#retry'); await answerLesson(); await click('#next');
      assert.equal(await evaluate(`document.getElementById('resultTitle').textContent`), '1 von 1 richtig');
    }
    await click('#lessonOverview');
  }
  await click('#openProgress'); await choose('progressScope', 'lesson:bausteine');
  assert.ok((await evaluate(`document.getElementById('progressContent').textContent`)).includes('3 von 3'));
  assert.equal(await evaluate(`document.getElementById('progressPool').closest('label').hidden`), true);
  await choose('progressScope', 'element');
  assert.equal(await evaluate(`document.getElementById('progressPool').closest('label').hidden`), false);
  await click('#closeProgress');
  await click('[data-mode="symbol"]');
  await evaluate(`document.getElementById('autoNext').checked=false`);
  await click('#start'); await answer('symbol', false);
  await click('[data-mode="correction"]'); await click('#start');
  assert.equal(await evaluate(`document.getElementById('questionCount').textContent`), 'Frage 1 / 2');
  for (let i = 0; i < 2; i++) {
    const lesson = await evaluate(`Boolean(document.getElementById('questionBar').dataset.questionId)`);
    if (lesson) await answerLesson(); else await answer('symbol');
    await click('#next');
  }
  assert.equal(await evaluate(`document.getElementById('resultTitle').textContent`), '2 von 2 richtig');
  await cdp('Page.reload'); await wait(`document.getElementById('resumeLesson')`);
  assert.equal(await evaluate(`Object.keys(JSON.parse(localStorage.getItem('chemistryQuiz:lessons')).entries).length`), 6, 'lesson completion survives offline reload');
  await cdp('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  assert.deepEqual(exceptions, [], 'no browser exceptions'); assert.deepEqual(failures, [], 'no failed HTTP requests');
  console.log('Browser smoke passed: all modes, six lessons, mixed reviews, keyboard, mobile, persistence and offline reload.');
} catch (error) { console.error('Browser exceptions:', JSON.stringify(exceptions)); throw error; } finally { ws.close(); }
