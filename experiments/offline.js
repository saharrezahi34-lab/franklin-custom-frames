const status = document.querySelector('#swStatus');
document.querySelector('#registerWorker').addEventListener('click', async () => {
  if (!('serviceWorker' in navigator)) { status.textContent = 'Service workers are not supported in this browser.'; return; }
  try { const registration = await navigator.serviceWorker.register('/experiments/sw.js'); await navigator.serviceWorker.ready; status.textContent = `Registered. Scope: ${registration.scope}. Reload online once to populate the cache.`; }
  catch (error) { status.textContent = `Registration failed: ${error.message}`; }
});
document.querySelector('#checkWorker').addEventListener('click', async () => {
  const registration = await navigator.serviceWorker.getRegistration('/experiments/');
  status.textContent = registration ? `Service worker found. Scope: ${registration.scope}` : 'No service worker registration found.';
});
