import { Button } from '@/components/ui/button';
import { Play, RotateCcw } from 'lucide-react';

interface GameControlsProps {
  status: 'idle' | 'playing' | 'completed';
  onStart: () => void;
  onReset: () => void;
}

export const GameControls: React.FC<GameControlsProps> = ({
  status,
  onStart,
  onReset,
}) => {
  return (
    <div className="flex justify-center gap-4 mt-6">
      {status === 'completed' ? (
        <Button onClick={onReset} size="lg" className="gap-2">
          <RotateCcw className="size-5" />
          再来一局
        </Button>
      ) : (
        <>
          <Button
            onClick={onStart}
            size="lg"
            disabled={status === 'playing'}
            className="gap-2 min-w-[120px]"
          >
            <Play className="size-5" />
            {status === 'idle' ? '开始游戏' : '游戏中...'}
          </Button>
          {status === 'playing' && (
            <Button
              onClick={onReset}
              variant="outline"
              size="lg"
              className="gap-2"
            >
              <RotateCcw className="size-5" />
              重置
            </Button>
          )}
        </>
      )}
    </div>
  );
};