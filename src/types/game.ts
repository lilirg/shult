export interface User {
  id: string;
  name: string;
  avatar: string;
  age: number;
  createdAt: number;
}

export interface Score {
  id: string;
  userId: string;
  difficulty: number;
  elapsedMs: number;
  createdAt: number;
}

export interface DifficultyConfig {
  gridSize: number;
  label: string;
  totalNumbers: number;
}

export const DIFFICULTY_CONFIGS: DifficultyConfig[] = [
  { gridSize: 3, label: '3×3 (简单)', totalNumbers: 9 },
  { gridSize: 4, label: '4×4 (较易)', totalNumbers: 16 },
  { gridSize: 5, label: '5×5 (中等)', totalNumbers: 25 },
  { gridSize: 6, label: '6×6 (较难)', totalNumbers: 36 },
  { gridSize: 7, label: '7×7 (困难)', totalNumbers: 49 },
];

export type AvatarType = 'default-1' | 'default-2' | 'default-3' | 'default-4' | 
                         'default-5' | 'default-6' | 'default-7' | 'default-8';

export const AVATAR_OPTIONS: { value: AvatarType; label: string; emoji: string }[] = [
  { value: 'default-1', label: '默认 1', emoji: '👤' },
  { value: 'default-2', label: '默认 2', emoji: '🧑' },
  { value: 'default-3', label: '默认 3', emoji: '👨' },
  { value: 'default-4', label: '默认 4', emoji: '👩' },
  { value: 'default-5', label: '默认 5', emoji: '🦸' },
  { value: 'default-6', label: '默认 6', emoji: '🧑‍💻' },
  { value: 'default-7', label: '默认 7', emoji: '👨‍🚀' },
  { value: 'default-8', label: '默认 8', emoji: '👩‍🔬' },
];