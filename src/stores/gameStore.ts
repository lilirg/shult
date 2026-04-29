import { useState, useCallback } from 'react';
import { generateGrid, isValidClick, isGameComplete } from '@/utils/gameLogic';
import type { DifficultyConfig } from '@/types/game';

export type GameStatus = 'idle' | 'playing' | 'completed';

interface GameState {
  grid: number[];
  status: GameStatus;
  currentNumber: number;
  startTime: number | null;
  elapsedMs: number;
  difficulty: DifficultyConfig;
}

let gameState: GameState = {
  grid: [],
  status: 'idle',
  currentNumber: 1,
  startTime: null,
  elapsedMs: 0,
  difficulty: { gridSize: 3, label: '3×3 (简单)', totalNumbers: 9 },
};

const listeners = new Set<() => void>();

export const useGameStore = () => {
  const [state, setState] = useState<GameState>(gameState);
  
  const updateState = useCallback((updater: (prev: GameState) => GameState) => {
    setState(prev => {
      const next = updater(prev);
      gameState = next;
      return next;
    });
  }, []);
  
  const subscribe = useCallback((listener: () => void) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }, []);
  
  return { state, updateState, subscribe };
};

export const startGame = (difficulty: DifficultyConfig): void => {
  const grid = generateGrid(difficulty.gridSize);
  gameState = {
    grid,
    status: 'playing',
    currentNumber: 1,
    startTime: Date.now(),
    elapsedMs: 0,
    difficulty,
  };
  listeners.forEach(listener => listener());
};

export const clickNumber = (num: number): { valid: boolean; completed: boolean } => {
  const { valid } = { valid: isValidClick(gameState.currentNumber, num) };
  
  if (!valid) {
    return { valid: false, completed: false };
  }
  
  const completed = isGameComplete(gameState.currentNumber, gameState.difficulty.totalNumbers);
  
  if (completed) {
    gameState.status = 'completed';
    gameState.elapsedMs = Date.now() - (gameState.startTime || Date.now());
  } else {
    gameState.currentNumber++;
  }
  
  listeners.forEach(listener => listener());
  return { valid: true, completed };
};

export const resetGame = (): void => {
  gameState = {
    ...gameState,
    grid: [],
    status: 'idle',
    currentNumber: 1,
    startTime: null,
    elapsedMs: 0,
  };
  listeners.forEach(listener => listener());
};

export const getGameState = (): GameState => gameState;