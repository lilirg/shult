import { initDB } from './index';
import type { User } from '@/types/game';

export const userDB = {
  async add(user: User): Promise<string> {
    const db = await initDB();
    const id = crypto.randomUUID();
    await db.put('users', { ...user, id });
    return id;
  },
  
  async get(id: string): Promise<User | null> {
    const db = await initDB();
    return db.get('users', id);
  },
  
  async getAll(): Promise<User[]> {
    const db = await initDB();
    return db.getAll('users');
  },
  
  async update(user: User): Promise<void> {
    const db = await initDB();
    await db.put('users', user);
  },
  
  async delete(id: string): Promise<void> {
    const db = await initDB();
    await db.delete('users', id);
  },
};