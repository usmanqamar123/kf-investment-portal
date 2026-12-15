
const DB_NAME = "kf_investment_documents";
const STORE_NAME = "memorandums";
const DB_VERSION = 1;

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !window.indexedDB) {
      reject(new Error("IndexedDB is not available."));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const database = request.result;

      if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME, {
          keyPath: "propertyId",
        });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error || new Error("Unable to open document storage."));
  });
}

export async function saveMemorandum(propertyId, file) {
  const database = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);

    store.put({
      propertyId: String(propertyId),
      name: file.name,
      size: file.size,
      type: file.type,
      file,
    });

    transaction.oncomplete = () => {
      database.close();
      resolve({
        name: file.name,
        size: file.size,
        storageKey: String(propertyId),
      });
    };

    transaction.onerror = () => {
      database.close();
      reject(transaction.error || new Error("Unable to save memorandum."));
    };

    transaction.onabort = () => {
      database.close();
      reject(transaction.error || new Error("Memorandum storage was cancelled."));
    };
  });
}

export async function getMemorandum(propertyId) {
  const database = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, "readonly");
    const request = transaction.objectStore(STORE_NAME).get(String(propertyId));

    request.onsuccess = () => {
      resolve(request.result || null);
    };

    request.onerror = () => {
      reject(request.error || new Error("Unable to retrieve memorandum."));
    };

    transaction.oncomplete = () => database.close();
    transaction.onerror = () => database.close();
  });
}

export async function deleteMemorandum(propertyId) {
  const database = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, "readwrite");

    transaction.objectStore(STORE_NAME).delete(String(propertyId));

    transaction.oncomplete = () => {
      database.close();
      resolve();
    };

    transaction.onerror = () => {
      database.close();
      reject(transaction.error || new Error("Unable to delete memorandum."));
    };

    transaction.onabort = () => {
      database.close();
      reject(transaction.error || new Error("Memorandum deletion was cancelled."));
    };
  });
}
