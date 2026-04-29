import type { AvatarType } from '@/types/game';
import { AVATAR_OPTIONS } from '@/types/game';

interface AvatarSelectorProps {
  selected: AvatarType;
  onSelect: (avatar: AvatarType) => void;
}

export const AvatarSelector: React.FC<AvatarSelectorProps> = ({
  selected,
  onSelect,
}) => {
  return (
    <div className="grid grid-cols-4 gap-3">
      {AVATAR_OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          className={`
            flex flex-col items-center gap-1 p-3 rounded-lg border-2 transition-all
            hover:scale-105 hover:shadow-md
            ${selected === option.value 
              ? 'border-primary bg-primary/10 shadow-md' 
              : 'border-border hover:border-muted-foreground'
            }
          `}
          onClick={() => onSelect(option.value)}
          title={option.label}
        >
          <span className="text-3xl">{option.emoji}</span>
          <span className="text-xs text-muted-foreground">{option.label}</span>
        </button>
      ))}
    </div>
  );
};