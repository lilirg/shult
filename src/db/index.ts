import { openDB } from 'idb';

export const DB_NAME = 'schulte-game-db';
export const DB_VERSION = 1;

export const initDB = async () => {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      // 用户表
      if (!db.objectStoreNames.contains('users')) {
        const userStore = db.createObjectStore('users', { keyPath: 'id' });
        userStore.createIndex('name', 'name', { unique: false });
      }
      // 成绩表
      if (!db.objectStoreNames.contains('scores')) {
        const scoreStore = db.createObjectStore('scores', { keyPath: 'id' });
        scoreStore.createIndex('userId', 'userId', { unique: false });
        scoreStore.createIndex('difficulty', 'difficulty', { unique: false });
        scoreStore.createIndex('createdAt', 'createdAt', { unique: false });
      }
    },
  });
};