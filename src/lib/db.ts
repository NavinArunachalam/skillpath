
const DB_NAME = 'SkillPathDB';
const DB_VERSION = 1;
const STORE_NAME = 'users';

export interface User {
  id?: number;
  name: string;
  email: string;
  password?: string;
  createdAt: string;
}

export const initDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject('Error opening database');
    request.onsuccess = () => resolve(request.result);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'email' });
      }
    };
  });
};

export const addUser = async (user: User): Promise<void> => {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.add(user);

    request.onsuccess = () => resolve();
    request.onerror = () => reject('Error adding user');
  });
};

export const getUser = async (email: string): Promise<User | null> => {
  const db = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.get(email);

    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject('Error fetching user');
  });
};
