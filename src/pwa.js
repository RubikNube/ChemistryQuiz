const status = document.getElementById('offlineStatus');
const install = document.getElementById('installApp');
const update = document.getElementById('updateApp');
let deferredPrompt, registration, reloading = false;
function connectionStatus() {
  status.textContent = !navigator.onLine ? 'Du bist offline.' : registration?.active ? 'Offline verfügbar' : '';
}
window.addEventListener('online', connectionStatus);
window.addEventListener('offline', connectionStatus);
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault(); deferredPrompt = event; install.hidden = false;
});
install.addEventListener('click', async () => {
  if (!deferredPrompt) return;
  try { await deferredPrompt.prompt(); await deferredPrompt.userChoice; }
  finally { deferredPrompt = null; install.hidden = true; }
});
window.addEventListener('appinstalled', () => { install.hidden = true; deferredPrompt = null; });
update.addEventListener('click', () => {
  if (!registration?.waiting) return;
  const request = new CustomEvent('chemistryquiz:update-request', { cancelable: true });
  if (!window.dispatchEvent(request)) return;
  reloading = true;
  registration.waiting.postMessage({ type: 'SKIP_WAITING' });
});
function showUpdate() {
  if (registration.waiting && navigator.serviceWorker.controller) {
    update.hidden = false; status.textContent = 'Eine neue Version ist verfügbar.';
  }
}
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloading) location.reload(); else connectionStatus();
  });
  try {
    registration = await navigator.serviceWorker.register('./sw.js');
    showUpdate();
    registration.addEventListener('updatefound', () => {
      const worker = registration.installing;
      worker?.addEventListener('statechange', () => { if (worker.state === 'installed') showUpdate(); });
    });
    await navigator.serviceWorker.ready;
    connectionStatus(); showUpdate();
  } catch { status.textContent = 'Offline-Speicherung ist in diesem Browser nicht verfügbar.'; }
} else connectionStatus();
