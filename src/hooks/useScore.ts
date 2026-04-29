import { useCallback } from 'react';
import { useScoreStore } from '@/stores/scoreStore';
import { saveScore as saveScoreToDB, getTopScores as getTopScoresFromDB } from '@/stores/scoreStore';

export const useScore = () => {
  const { scores, updateScores } = useScoreStore();
  
  const loadScores = useCallback(async (difficulty?: number, limit = 10) => {
    const result = await getTopScoresFromDB(difficulty, limit);
    updateScores(result);
  }, [updateScores]);
  
  const recordScore = useCallback(async (difficulty: number, elapsedMs: number) => {
    await saveScoreToDB(difficulty, elapsedMs);
  }, []);
  
  return { scores, loadScores, recordScore };
};