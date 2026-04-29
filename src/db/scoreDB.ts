import { initDB } from './index';
import type { Score, User } from '@/types/game';

export interface ScoreWithUser extends Score {
  userName: string;
  userAvatar: string;
}

const userCache = new Map<string, User>();

async function loadAllUsers(): Promise<Map<string, User>> {
  const db = await initDB();
  const users = await db.getAll('users');
  users.forEach(u => userCache.set(u.id, u));
  return userCache;
}

function getUserName(userId: string): string {
  const user = userCache.get(userId);
  return user?.name || '未知用户';
}

function getUserAvatar(userId: string): string {
  const user = userCache.get(userId);
  return user?.avatar || 'default-1';
}

export const scoreDB = {
  async add(score: Omit<Score, 'id'>): Promise<string> {
    const db = await initDB();
    const id = crypto.randomUUID();
    await db.put('scores', { ...score, id });
    return id;
  },
  
  async get(id: string): Promise<Score | null> {
    const db = await initDB();
    return db.get('scores', id);
  },
  
  async getByUserId(userId: string): Promise<Score[]> {
    const db = await initDB();
    return db.getAllFromIndex('scores', 'userId', userId);
  },
  
  async getTopScores(difficulty?: number, limit = 10): Promise<Score[]> {
    const db = await initDB();
    const tx = db.transaction('scores', 'readonly');
    const store = tx.objectStore('scores');
    const index = difficulty ? store.index('difficulty') : store;
    
    const scores: Score[] = difficulty
      ? await index.getAll(difficulty)
      : await store.getAll();
    
    return scores
      .sort((a, b) => a.elapsedMs - b.elapsedMs)
      .slice(0, limit);
  },
  
  async getTopScoresWithUsers(difficulty?: number, limit = 10): Promise<ScoreWithUser[]> {
    await loadAllUsers();
    
    const scores = await this.getTopScores(difficulty, limit);
    
    return scores.map(score => ({
      ...score,
      userName: getUserName(score.userId),
      userAvatar: getUserAvatar(score.userId),
    }));
  },
  
  async delete(id: string): Promise<void> {
    const db = await initDB();
    await db.delete('scores', id);
  },
};