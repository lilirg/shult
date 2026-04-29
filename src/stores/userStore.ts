import { useState, useCallback } from 'react';
import type { User } from '@/types/game';
import { userDB } from '@/db/userDB';

let currentUser: User | null = null;
const listeners = new Set<() => void>();

export const useUserStore = () => {
  const [user, setUser] = useState<User | null>(currentUser);
  
  const updateUser = useCallback((newUser: User | null) => {
    currentUser = newUser;
    setUser(newUser);
  }, []);
  
  const subscribe = useCallback((listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }, []);
  
  return { user, updateUser, subscribe };
};

export const getUser = async (): Promise<User | null> => {
  const users = await userDB.getAll();
  if (users.length === 0) return null;
  return users[0]; // 默认返回第一个用户
};

export const setCurrentUser = async (userId: string): Promise<void> => {
  const user = await userDB.get(userId);
  if (user) {
    currentUser = user;
    listeners.forEach(listener => listener());
  }
};

export const getCurrentUser = (): User | null => currentUser;