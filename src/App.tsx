import { BrowserRouter, Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import { HomePage } from '@/pages/HomePage';
import { LeaderboardPage } from '@/pages/LeaderboardPage';

// 内部页面组件 - 用于处理路由逻辑
function HomePageWrapper() {
  return <HomePage />;
}

function LeaderboardPageWrapper() {
  const navigate = useNavigate();
  return <LeaderboardPage onClose={() => navigate('/')} />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePageWrapper />} />
        <Route path="/leaderboard" element={<LeaderboardPageWrapper />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;