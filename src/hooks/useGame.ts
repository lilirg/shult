import { useCallback } from 'react';
import { useGameStore, startGame, clickNumber, resetGame, getGameState } from '@/stores/gameStore';
import type { DifficultyConfig } from '@/types/game';
import { formatTime } from '@/utils/formatTime';

export const useGame = () => {
  const { state, updateState } = useGameStore();
  
  const handleStart = useCallback((difficulty: DifficultyConfig) => {
    startGame(difficulty);
    updateState(() => getGameState());
  }, [updateState]);
  
  const handleClick = useCallback((num: number) => {
    const result = clickNumber(num);
    updateState(() => getGameState());
    return result;
  }, [updateState]);
  
  const handleReset = useCallback(() => {
    resetGame();
    updateState(() => getGameState());
  }, [updateState]);
  
  const formattedTime = formatTime(state.elapsedMs);
  
  return {
    state,
    formattedTime,
    onStart: handleStart,
    onClick: handleClick,
    onReset: handleReset,
  };
};