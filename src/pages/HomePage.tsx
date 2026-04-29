import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '@/hooks/useUser';
import { useGame } from '@/hooks/useGame';
import { useScore } from '@/hooks/useScore';
import { DIFFICULTY_CONFIGS, type DifficultyConfig, type User } from '@/types/game';
import { formatTime } from '@/utils/formatTime';
import { Header } from '@/components/layout/Header';
import { Layout } from '@/components/layout/Layout';
import { Grid } from '@/components/game/Grid';
import { Timer } from '@/components/game/Timer';
import { GameControls } from '@/components/game/GameControls';
import { UserForm } from '@/components/user/UserForm';
import { DialogContent, DialogHeader, DialogTitle } from '@/components/ui/modal';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, Clock, RefreshCw, Award } from 'lucide-react';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { user, allUsers, createUser, loadUser } = useUser();
  const { state, onStart, onClick, onReset } = useGame();
  const { recordScore } = useScore();

  const [showUserForm, setShowUserForm] = useState(false);
  const [showCompletionModal, setShowCompletionModal] = useState(false);
  const [lastCompletionTime, setLastCompletionTime] = useState(0);
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyConfig>(
    DIFFICULTY_CONFIGS[0] // Default 3x3
  );

  // 加载已有用户
  useEffect(() => {
    loadUser();
  }, [loadUser]);

  // 初始化游戏
  useEffect(() => {
    onStart(selectedDifficulty);
  }, [selectedDifficulty, onStart]);

  // 游戏完成时记录成绩并显示完成弹窗
  useEffect(() => {
    if (state.status === 'completed' && user && !showCompletionModal) {
      // 记录成绩
      recordScore(state.difficulty.gridSize, state.elapsedMs);
      // 保存完成时间并显示弹窗
      setLastCompletionTime(state.elapsedMs);
      setShowCompletionModal(true);
    }
  }, [state.status, state.elapsedMs, user, recordScore, state.difficulty.gridSize, showCompletionModal]);

  // 处理难度变化
  const handleDifficultyChange = (difficulty: DifficultyConfig) => {
    setSelectedDifficulty(difficulty);
  };

  // 处理用户选择（简化版，直接使用当前用户）
  const handleUserSelect = (_user: User) => {
    // 当前实现只支持单个用户
  };

  // 处理开始游戏
  const handleStart = () => {
    if (!user) {
      setShowUserForm(true);
      return;
    }
    onStart(selectedDifficulty);
  };

  // 处理数字点击
  const handleNumberClick = useCallback((num: number) => {
    onClick(num);
  }, [onClick]);

  // 处理重置游戏
  const handleReset = () => {
    onReset();
  };

  // 处理用户表单提交
  const handleUserSubmit = async (data: Omit<User, 'id' | 'createdAt'>) => {
    await createUser(data);
    setShowUserForm(false);
  };

  // 处理查看排行榜
  const handleViewLeaderboard = () => {
    setShowCompletionModal(false);
    navigate('/leaderboard');
  };

  // 处理再来一局
  const handlePlayAgain = () => {
    setShowCompletionModal(false);
    onReset();
  };

  // 获取难度标签
  const getDifficultyLabel = (gridSize: number): string => {
    const config = DIFFICULTY_CONFIGS.find(d => d.gridSize === gridSize);
    return config?.label || `${gridSize}×${gridSize}`;
  };

  return (
    <Layout>
      <Header
        selectedDifficulty={selectedDifficulty}
        onDifficultyChange={handleDifficultyChange}
        selectedUser={user}
        onUserChange={handleUserSelect}
        users={allUsers}
        onShowLeaderboard={() => {
          navigate('/leaderboard');
        }}
      />

      <div className="flex flex-col items-center justify-center flex-1 px-2 sm:px-4 py-4 sm:py-6 md:py-8 gap-4 sm:gap-6 md:gap-8">
        {/* 计时器 */}
        <Timer elapsedMs={state.elapsedMs} isActive={state.status === 'playing'} />

        {/* 游戏方格 */}
        <Grid
          grid={state.grid}
          gridSize={state.difficulty.gridSize}
          currentNumber={state.currentNumber}
          onNumberClick={handleNumberClick}
          disabled={state.status !== 'playing'}
        />

        {/* 游戏控制按钮 */}
        <GameControls
          status={state.status}
          onStart={handleStart}
          onReset={handleReset}
        />
      </div>

      {/* 用户表单模态框 */}
      {showUserForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>添加新用户</DialogTitle>
            </DialogHeader>
            <UserForm
              onSubmit={handleUserSubmit}
              onClose={() => setShowUserForm(false)}
            />
          </DialogContent>
        </div>
      )}

      {/* 游戏完成弹窗 */}
      {showCompletionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4">
            <div className="w-full max-w-md bg-background rounded-xl shadow-2xl border p-4 sm:p-6">
              {/* 标题 */}
              <div className="flex flex-col items-center mb-4 sm:mb-6">
                <div className="size-12 sm:size-16 rounded-full bg-green-100 flex items-center justify-center mb-3 sm:mb-4">
                  <Trophy className="size-6 sm:size-8 text-green-600" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-center">恭喜完成！</h2>
                <p className="text-muted-foreground text-center mt-1 text-sm sm:text-base">
                  {getDifficultyLabel(state.difficulty.gridSize)}
                </p>
              </div>

              {/* 用时信息 */}
              <Card className="mb-4 sm:mb-6">
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center justify-center gap-2">
                    <Clock className="size-4 sm:size-5 text-primary" />
                    <span className="text-2xl sm:text-3xl font-mono font-bold text-primary">
                      {formatTime(lastCompletionTime)}
                    </span>
                  </div>
                  <p className="text-center text-xs sm:text-sm text-muted-foreground mt-2">
                    用时
                  </p>
                </CardContent>
              </Card>

              {/* 按钮 */}
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                <Button
                  variant="outline"
                  className="flex-1 gap-2"
                  onClick={handlePlayAgain}
                >
                  <RefreshCw className="size-4" />
                  再来一局
                </Button>
                <Button
                  className="flex-1 gap-2 bg-gradient-to-r from-yellow-500 to-amber-500 hover:from-yellow-600 hover:to-amber-600"
                  onClick={handleViewLeaderboard}
                >
                  <Award className="size-4" />
                  查看排行榜
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};