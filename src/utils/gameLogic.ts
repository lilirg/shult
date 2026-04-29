/**
 * 生成随机排列的数字数组
 */
export const generateGrid = (size: number): number[] => {
  const total = size * size;
  const numbers = Array.from({ length: total }, (_, i) => i + 1);
  
  // Fisher-Yates 洗牌算法
  for (let i = numbers.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
  }
  
  return numbers;
};

/**
 * 验证点击的数字是否正确
 */
export const isValidClick = (expected: number, clicked: number): boolean => {
  return expected === clicked;
};

/**
 * 检查游戏是否完成
 */
export const isGameComplete = (current: number, total: number): boolean => {
  return current === total;
};