import { useState, useCallback } from 'react';
import { scoreDB } from '@/db/scoreDB';
import type { Score } from '@/types/game';
import type { ScoreWithUser } from '@/db/scoreDB';
import { getCurrentUser } from './userStore';

let topScores: Score[] = [];
let topScoresWithUsers: ScoreWithUser[] = [];
const listeners = new Set<() => void>();

export const useScoreStore = () => {
  const [scores, setScores] = useState<Score[]>(topScores);
  const [scoresWithUsers, setScoresWithUsers] = useState<ScoreWithUser[]>(topScoresWithUsers);
  
  const updateScores = useCallback((newScores: Score[]) => {
    setScores(newScores);
  }, []);
  
  const updateScoresWithUsers = useCallback((newScores: ScoreWithUser[]) => {
    setScoresWithUsers(newScores);
  }, []);
  
  const subscribe = useCallback((listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }, []);
  
  return { scores, scoresWithUsers, updateScores, updateScoresWithUsers, subscribe };
};

export const saveScore = async (difficulty: number, elapsedMs: number): Promise<void> => {
  const user = getCurrentUser();
  if (!user) return;
  
  await scoreDB.add({
    userId: user.id,
    difficulty,
    elapsedMs,
    createdAt: Date.now(),
  });
  
  listeners.forEach(listener => listener());
};

export const getTopScores = async (difficulty?: number, limit = 10): Promise<Score[]> => {
  const scores = await scoreDB.getTopScores(difficulty, limit);
  topScores = scores;
  listeners.forEach(listener => listener());
  return scores;
};

export const getTopScoresWithUsers = async (difficulty?: number, limit = 10): Promise<ScoreWithUser[]> => {
  const scores = await scoreDB.getTopScoresWithUsers(difficulty, limit);
  topScoresWithUsers = scores;
  listeners.forEach(listener => listener());
  return scores;
};