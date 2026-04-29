import { useCallback, useState } from 'react';
import { useUserStore } from '@/stores/userStore';
import type { User } from '@/types/game';
import { userDB } from '@/db/userDB';

export const useUser = () => {
  const { user, updateUser } = useUserStore();
  const [allUsers, setAllUsers] = useState<User[]>([]);

  // 加载所有用户
  const loadAllUsers = useCallback(async () => {
    const users = await userDB.getAll();
    setAllUsers(users);
    return users;
  }, []);

  const createUser = useCallback(async (data: Omit<User, 'id' | 'createdAt'>) => {
    const newUser: User = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    };
    await userDB.add(newUser);
    updateUser(newUser);
    // 重新加载用户列表
    loadAllUsers();
    return newUser;
  }, [updateUser, loadAllUsers]);
  
  const loadUser = useCallback(async () => {
    const existingUser = await userDB.getAll();
    setAllUsers(existingUser);
    if (existingUser.length > 0) {
      updateUser(existingUser[0]);
    }
  }, [updateUser]);
  
  return { user, allUsers, createUser, loadUser, loadAllUsers };
};