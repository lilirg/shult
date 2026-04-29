import { useEffect, useState } from 'react';
import { useScore } from '@/hooks/useScore';
import { useUser } from '@/hooks/useUser';
import { DIFFICULTY_CONFIGS } from '@/types/game';
import { formatTime } from '@/utils/formatTime';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from '@/components/ui/select';
import { Trophy, X } from 'lucide-react';

interface LeaderboardPageProps {
  onClose: () => void;
}

export const LeaderboardPage: React.FC<LeaderboardPageProps> = ({ onClose }) => {
  const { scores, loadScores } = useScore();
  const { allUsers, loadAllUsers } = useUser();
  const [selectedDifficulty, setSelectedDifficulty] = useState<number | null>(null);

  // 加载用户列表
  useEffect(() => {
    loadAllUsers();
  }, [loadAllUsers]);

  // 加载成绩
  useEffect(() => {
    loadScores(selectedDifficulty ?? undefined);
  }, [selectedDifficulty, loadScores]);

  // 获取用户名称
  const getUserName = (userId: string): string => {
    const user = allUsers.find(u => u.id === userId);
    return user?.name || '未知用户';
  };

  // 获取难度标签
  const getDifficultyLabel = (gridSize: number): string => {
    const config = DIFFICULTY_CONFIGS.find(d => d.gridSize === gridSize);
    return config?.label || `${gridSize}×${gridSize}`;
  };

  // 处理难度变化
  const handleDifficultyChange = (value: string | null) => {
    if (!value) {
      setSelectedDifficulty(null);
      return;
    }
    if (value === 'all') {
      setSelectedDifficulty(null);
      return;
    }
    const config = DIFFICULTY_CONFIGS.find(d => d.label === value);
    setSelectedDifficulty(config?.gridSize ?? null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl max-h-[80vh] overflow-hidden bg-background rounded-lg shadow-xl">
          {/* 头部 */}
          <div className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center gap-2">
              <Trophy className="size-5 text-yellow-500" />
              <h2 className="text-xl font-bold">成绩排行</h2>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="size-5" />
            </Button>
          </div>

          {/* 难度筛选 */}
          <div className="p-4 border-b">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground">难度筛选:</span>
              <Select onValueChange={handleDifficultyChange}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="全部难度" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部难度</SelectItem>
                  {DIFFICULTY_CONFIGS.map((config) => (
                    <SelectItem key={config.gridSize} value={config.label}>
                      {config.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* 成绩列表 */}
          <div className="overflow-y-auto max-h-[50vh] p-4">
            {scores.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                <Trophy className="size-12 mb-4 opacity-50" />
                <p className="text-lg font-medium">暂无成绩记录</p>
                <p className="text-sm">完成一局游戏后这里会显示你的成绩</p>
              </div>
            ) : (
              <div className="space-y-2">
                {scores.map((score, index) => (
                  <Card key={score.id} className={index < 3 ? 'border-yellow-200 bg-yellow-50/50' : ''}>
                    <CardContent className="flex items-center justify-between p-4">
                      <div className="flex items-center gap-3">
                        {/* 排名 */}
                        <div className={`
                          flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm
                          ${index === 0 ? 'bg-yellow-400 text-yellow-900' : 
                            index === 1 ? 'bg-gray-300 text-gray-700' : 
                            index === 2 ? 'bg-amber-600 text-white' : 
                            'bg-muted text-muted-foreground'}
                        `}>
                          {index + 1}
                        </div>

                        {/* 用户信息 */}
                        <div>
                          <p className="font-medium">{getUserName(score.userId)}</p>
                          <p className="text-xs text-muted-foreground">
                            {getDifficultyLabel(score.difficulty)} · {new Date(score.createdAt).toLocaleDateString('zh-CN')}
                          </p>
                        </div>
                      </div>

                      {/* 用时 */}
                      <div className="text-right">
                        <p className="text-lg font-mono font-bold text-primary">
                          {formatTime(score.elapsedMs)}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* 底部按钮 */}
          <div className="flex justify-end p-4 border-t">
            <Button onClick={onClose}>关闭</Button>
          </div>
        </div>
      </div>
    </div>
  );
};