const DB_NAME = 'franklin-frame-designs';
const STORE = 'designs';
const VERSION = 1;

let databasePromise;

function openDB() {
  if (!('indexedDB' in globalThis)) {
    return Promise.reject(new Error('This browser does not support IndexedDB.'));
  }
  if (databasePromise) return databasePromise;

  databasePromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => {
        db.close();
        databasePromise = undefined;
      };
      resolve(db);
    };
    request.onerror = () => {
      databasePromise = undefined;
      reject(request.error || new Error('Could not open the design library.'));
    };
    request.onblocked = () => {
      databasePromise = undefined;
      reject(new Error('The design library is busy in another tab. Close the other tab and try again.'));
    };
  });

  return databasePromise;
}

function transact(mode, operation) {
  return openDB().then(db => new Promise((resolve, reject) => {
    let result;
    let transaction;
    try {
      transaction = db.transaction(STORE, mode);
      result = operation(transaction.objectStore(STORE));
    } catch (error) {
      reject(error);
      return;
    }
    transaction.oncomplete = () => resolve(result?.result);
    transaction.onerror = () => reject(transaction.error || new Error('The design could not be saved.'));
    transaction.onabort = () => reject(transaction.error || new Error('The design operation was cancelled.'));
  }));
}

export async function getDesigns() {
  const items = await transact('readonly', store => store.getAll());
  return (Array.isArray(items) ? items : []).sort((a, b) => (b.updated || 0) - (a.updated || 0));
}

export async function saveDesign(item) {
  if (!item || typeof item !== 'object' || typeof item.id !== 'string' || !item.id.trim()) {
    throw new TypeError('A design with a valid ID is required.');
  }
  await transact('readwrite', store => store.put(item));
  return item;
}

export async function deleteDesign(id) {
  if (typeof id !== 'string' || !id.trim()) {
    throw new TypeError('A valid design ID is required.');
  }
  await transact('readwrite', store => store.delete(id));
}
