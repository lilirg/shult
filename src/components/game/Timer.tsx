interface TimerProps {
  elapsedMs: number;
  isActive: boolean;
}

export const Timer: React.FC<TimerProps> = ({ elapsedMs, isActive }) => {
  const formatTime = (ms: number): string => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const milliseconds = Math.floor((ms % 1000) / 10);
    
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${milliseconds.toString().padStart(2, '0')}`;
  };

  if (!isActive) {
    return null;
  }

  return (
    <div className="flex justify-center mb-4 sm:mb-6">
      <div className="bg-card border rounded-lg px-4 py-2 sm:px-6 sm:py-3 shadow-sm">
        <span className="text-2xl sm:text-3xl font-mono font-bold tabular-nums text-foreground">
          {formatTime(elapsedMs)}
        </span>
      </div>
    </div>
  );
};