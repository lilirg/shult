import { useState, useCallback, useMemo } from 'react';
import { Button } from '@/components/ui/button';

interface GridProps {
  grid: number[];
  gridSize: number;
  currentNumber: number;
  onNumberClick: (num: number) => void;
  disabled: boolean;
  clickedNumbers?: Set<number>;
}

export const Grid: React.FC<GridProps> = ({
  grid,
  gridSize,
  currentNumber,
  onNumberClick,
  disabled,
  clickedNumbers,
}) => {
  const [animatingCell, setAnimatingCell] = useState<{ num: number; type: 'correct' | 'wrong' } | null>(null);

  // 如果没有提供 clickedNumbers，使用 currentNumber 推断已点击的数字
  const hasClickedNumbers = clickedNumbers !== undefined;
  const isNumberClicked = useCallback((num: number) => {
    if (hasClickedNumbers && clickedNumbers!.has(num)) {
      return true;
    }
    // 默认逻辑：小于 currentNumber 的数字已点击
    return num < currentNumber;
  }, [clickedNumbers, currentNumber, hasClickedNumbers]);

  const handleClick = useCallback((num: number) => {
    if (disabled || isNumberClicked(num)) return;

    const isValid = num === currentNumber;
    
    // 触发动画
    setAnimatingCell({ num, type: isValid ? 'correct' : 'wrong' });
    setTimeout(() => setAnimatingCell(null), 500);

    if (isValid) {
      onNumberClick(num);
    }
  }, [disabled, isNumberClicked, currentNumber, onNumberClick]);

  // 获取当前点击数字的动画类
  const getAnimationClass = useCallback((num: number) => {
    if (animatingCell?.num === num) {
      return animatingCell.type === 'correct'
        ? 'animate-correct !bg-green-500 !text-white !border-green-600'
        : 'animate-wrong !bg-red-500 !text-white !border-red-600';
    }
    return '';
  }, [animatingCell]);

  // 根据屏幕尺寸动态计算方格大小
  const gridClassName = useMemo(() => {
    // 使用 Tailwind 响应式类实现自适应
    return `grid gap-[4px] sm:gap-2 md:gap-3 p-3 sm:p-4 md:p-5 rounded-xl bg-card border shadow-lg`;
  }, []);

  // 按钮尺寸根据网格大小和屏幕响应式调整
  const getButtonClassName = (num: number) => {
    const isClicked = isNumberClicked(num);
    const isNext = num === currentNumber;
    const baseSize = gridSize <= 4 ? 'w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20' :
                     gridSize <= 5 ? 'w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16' :
                     gridSize <= 6 ? 'w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14' :
                                     'w-7 h-7 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-12 lg:h-12';
    const baseText = gridSize <= 4 ? 'text-sm sm:text-base md:text-xl lg:text-2xl' :
                     gridSize <= 5 ? 'text-sm sm:text-base md:text-lg lg:text-xl' :
                                     'text-xs sm:text-sm md:text-base lg:text-lg';
    
    return `
      ${baseSize} ${baseText} font-bold
      transition-all duration-150 ease-in-out
      ${isClicked ? 'opacity-50 scale-95 bg-secondary text-secondary-foreground' : 'hover:scale-105 hover:shadow-md'}
      ${isNext && !disabled ? 'animate-pulse ring-2 ring-primary' : ''}
      ${disabled && !isClicked ? 'cursor-not-allowed' : 'cursor-pointer'}
      ${getAnimationClass(num)}
    `;
  };

  return (
    <div className="flex justify-center items-center py-4 sm:py-6 md:py-8 w-full px-2 sm:px-4">
      <div
        className={gridClassName}
        style={{
          gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
          width: '100%',
          maxWidth: gridSize <= 4 ? '400px' : gridSize <= 5 ? '450px' : gridSize <= 6 ? '420px' : '400px',
          aspectRatio: '1 / 1',
        }}
      >
        {grid.map((num, index) => {
          const isClicked = isNumberClicked(num);
          
          return (
            <Button
              key={`${num}-${index}`}
              variant={isClicked ? 'secondary' : 'outline'}
              className={getButtonClassName(num)}
              onClick={() => handleClick(num)}
              disabled={disabled || isClicked}
            >
              {num}
            </Button>
          );
        })}
      </div>
    </div>
  );
};