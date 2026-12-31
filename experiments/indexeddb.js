const DB_NAME = 'franklin-frame-experiments';
const STORE_NAME = 'photos';
const KEY = 'sample-photo';
const fileInput = document.querySelector('#photoFile');
const preview = document.querySelector('#photoPreview');
const status = document.querySelector('#dbStatus');
let selectedBlob = null;

function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE_NAME);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
async function storeRequest(mode, operation) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, mode);
    const request = operation(transaction.objectStore(STORE_NAME));
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    transaction.oncomplete = () => db.close();
    transaction.onerror = () => reject(transaction.error);
  });
}
function showBlob(blob) {
  if (preview.src) URL.revokeObjectURL(preview.src);
  preview.src = URL.createObjectURL(blob);
  preview.hidden = false;
}
fileInput.addEventListener('change', () => {
  const file = fileInput.files?.[0];
  selectedBlob = file || null;
  if (!file) return;
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    selectedBlob = null; status.textContent = 'Please choose a JPG, PNG or WebP image.'; return;
  }
  showBlob(file); status.textContent = `${file.name} selected (${Math.round(file.size / 1024)} KB).`;
});
document.querySelector('#savePhoto').addEventListener('click', async () => {
  if (!selectedBlob) { status.textContent = 'Choose an image first.'; return; }
  try { await storeRequest('readwrite', store => store.put(selectedBlob, KEY)); status.textContent = 'Saved in IndexedDB. Reload the page, then choose Load saved photo.'; }
  catch (error) { status.textContent = `Save failed: ${error.message}`; }
});
document.querySelector('#loadPhoto').addEventListener('click', async () => {
  try { const blob = await storeRequest('readonly', store => store.get(KEY)); if (!blob) { status.textContent = 'No saved photo found.'; return; } selectedBlob = blob; showBlob(blob); status.textContent = 'Saved photo loaded from IndexedDB.'; }
  catch (error) { status.textContent = `Load failed: ${error.message}`; }
});
document.querySelector('#deletePhoto').addEventListener('click', async () => {
  try { await storeRequest('readwrite', store => store.delete(KEY)); selectedBlob = null; preview.hidden = true; status.textContent = 'Saved photo deleted.'; }
  catch (error) { status.textContent = `Delete failed: ${error.message}`; }
});
