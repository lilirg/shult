import { useState } from 'react';
import { DIFFICULTY_CONFIGS, type DifficultyConfig, type User } from '@/types/game';
import { Button } from '@/components/ui/button';
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from '@/components/ui/select';
import { Trophy } from 'lucide-react';

interface HeaderProps {
  selectedDifficulty: DifficultyConfig;
  onDifficultyChange: (difficulty: DifficultyConfig) => void;
  selectedUser: User | null;
  onUserChange: (user: User) => void;
  users: User[];
  onShowLeaderboard: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  selectedDifficulty: _selectedDifficulty,
  onDifficultyChange,
  selectedUser,
  onUserChange,
  users,
  onShowLeaderboard,
}) => {
  const [showUserSelect, setShowUserSelect] = useState(false);

  const handleDifficultyChange = (value: string | null) => {
    if (!value) return;
    const difficulty = DIFFICULTY_CONFIGS.find(d => d.label === value);
    if (difficulty) {
      onDifficultyChange(difficulty);
    }
  };

  const handleUserSelect = (userId: string) => {
    const user = users.find(u => u.id === userId);
    if (user) {
      onUserChange(user);
      setShowUserSelect(false);
    }
  };

  return (
    <header className="w-full bg-background border-b border-border px-4 py-3">
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-4 flex-wrap">
        {/* 难度选择 */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-muted-foreground">难度:</span>
          <Select onValueChange={handleDifficultyChange}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="选择难度" />
            </SelectTrigger>
            <SelectContent>
              {DIFFICULTY_CONFIGS.map((config) => (
                <SelectItem key={config.gridSize} value={config.label}>
                  {config.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* 用户选择和排行按钮 */}
        <div className="flex items-center gap-2">
          {users.length > 0 ? (
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">用户:</span>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-secondary text-secondary-foreground text-sm">
                <span className="text-lg">{selectedUser?.avatar || '👤'}</span>
                <span>{selectedUser?.name}</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowUserSelect(!showUserSelect)}
              >
                ▼
              </Button>
            </div>
          ) : (
            <span className="text-sm text-muted-foreground">请先选择或创建用户</span>
          )}

          {/* 用户选择下拉 */}
          {showUserSelect && users.length > 1 && (
            <div className="absolute top-full left-0 mt-1 bg-popover border rounded-md shadow-md p-2 z-50">
              {users.map((user) => (
                <button
                  key={user.id}
                  className={`w-full text-left px-3 py-1.5 rounded text-sm hover:bg-accent flex items-center gap-2 ${
                    selectedUser?.id === user.id ? 'bg-accent' : ''
                  }`}
                  onClick={() => handleUserSelect(user.id)}
                >
                  <span className="text-lg">{user.avatar}</span>
                  <span>{user.name}</span>
                </button>
              ))}
            </div>
          )}

          {/* 排行按钮 */}
          <Button variant="outline" size="sm" onClick={onShowLeaderboard}>
            <Trophy className="size-4 mr-1" />
            成绩排行
          </Button>
        </div>
      </div>
    </header>
  );
};