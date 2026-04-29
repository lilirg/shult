# 舒尔特方格游戏 - 开发计划

## 项目概述

开发一个舒尔特方格游戏，使用 React + shadcn/ui 技术栈，本地存储使用 IndexedDB。

## 技术栈

- **前端框架**: React 18 + TypeScript
- **UI 组件库**: shadcn/ui
- **样式**: Tailwind CSS
- **状态管理**: React Context + useReducer
- **本地存储**: idb (IndexedDB 封装库)
- **构建工具**: Vite
- **路由**: react-router-dom

## 数据模型

### 用户 (User)

```typescript
interface User {
  id: string; // UUID
  name: string;
  avatar: string; // 内置头像标识
  age: number;
  createdAt: number;
}
```

### 成绩 (Score)

```typescript
interface Score {
  id: string; // UUID
  userId: string;
  difficulty: number; // 方格尺寸，如 3、4、5、6、7
  elapsedMs: number; // 用时（毫秒）
  createdAt: number; // 时间戳
}
```

### 难度配置

```typescript
interface DifficultyConfig {
  gridSize: number; // 3, 4, 5, 6, 7
  label: string; // "3x3 (9 个数字)", "4x4 (16 个数字)" 等
  totalNumbers: number; // gridSize * gridSize
}
```

## 项目结构

```
shult/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx          # 顶部工具栏
│   │   │   └── Layout.tsx          # 页面布局
│   │   ├── game/
│   │   │   ├── Grid.tsx            # 方格组件
│   │   │   ├── Timer.tsx           # 计时器
│   │   │   └── GameControls.tsx    # 游戏控制按钮
│   │   ├── user/
│   │   │   ├── UserForm.tsx        # 用户信息表单
│   │   │   ├── UserSelector.tsx    # 用户选择下拉
│   │   │   └── AvatarSelector.tsx  # 头像选择器
│   │   └── common/
│   │       ├── Modal.tsx           # 模态框
│   │       ├── Select.tsx          # 下拉选择
│   │       └── Button.tsx          # 按钮
│   ├── stores/
│   │   ├── userStore.ts            # 用户状态管理
│   │   ├── gameStore.ts            # 游戏状态管理
│   │   └── scoreStore.ts           # 成绩状态管理
│   ├── db/
│   │   ├── index.ts                # IndexedDB 初始化
│   │   ├── userDB.ts               # 用户数据库操作
│   │   └── scoreDB.ts              # 成绩数据库操作
│   ├── types/
│   │   ├── index.ts                # 类型定义
│   │   └── game.ts                 # 游戏相关类型
│   ├── utils/
│   │   ├── gameLogic.ts            # 游戏逻辑
│   │   ├── idGenerator.ts          # ID 生成器
│   │   └── formatTime.ts           # 时间格式化
│   ├── hooks/
│   │   ├── useUser.ts              # 用户相关 hook
│   │   ├── useGame.ts              # 游戏相关 hook
│   │   └── useScore.ts             # 成绩相关 hook
│   ├── pages/
│   │   ├── HomePage.tsx            # 主页（游戏页）
│   │   └── LeaderboardPage.tsx     # 排行榜页
│   ├── App.tsx                     # 主应用组件
│   ├── main.tsx                    # 入口文件
│   └── index.css                   # 全局样式
├── public/
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.ts
└── README.md
```

## 核心功能实现方案

### 1. IndexedDB 存储层

使用 `idb` 库封装 IndexedDB 操作：

- 创建 `users` 对象存储（keyPath: `id`）
- 创建 `scores` 对象存储（keyPath: `id`）
- 提供 CRUD 方法

### 2. 游戏逻辑

- **方格生成**: 根据难度生成随机排列的数字
- **点击验证**: 验证点击的数字是否正确（按顺序）
- **计时器**: 从点击开始到完成全部数字的计时
- **完成判断**: 当最后一个数字被正确点击时完成游戏

### 3. 用户系统

- 页面加载时检查是否有用户
- 无用户时弹出用户信息表单
- 支持选择内置头像（预设 8-12 个头像）
- 支持用户切换

### 4. 难度选择

预设难度配置：

| 难度 | 方格尺寸 | 数字范围 |
|------|----------|----------|
| 简单 | 3x3 | 1-9 |
| 较易 | 4x4 | 1-16 |
| 中等 | 5x5 | 1-25 |
| 较难 | 6x6 | 1-36 |
| 困难 | 7x7 | 1-49 |

### 5. 成绩排行

- 按难度筛选成绩
- 按用时升序排列
- 显示 TOP 10
- 展示用户名称、用时、完成时间

## 界面设计

### 顶部工具栏

```
┌─────────────────────────────────────────────────────────┐
│  [难度选择 ▼]  [用户选择 ▼]  [🏆 成绩排行]              │
└─────────────────────────────────────────────────────────┘
```

### 主游戏区域

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│                    [计时器: 00:00]                       │
│                                                         │
│              ┌───┬───┬───┐                              │
│              │ 3 │ 8 │ 1 │  (3x3 示例)                   │
│              ├───┼───┼───┤                              │
│              │ 5 │ 2 │ 7 │                              │
│              ├───┼───┼───┤                              │
│              │ 9 │ 4 │ 6 │                              │
│              └───┴───┴───┘                              │
│                                                         │
│                    [开始按钮]                            │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### 用户信息表单弹窗

```
┌─────────────────────────────────┐
│         用户信息录入             │
├─────────────────────────────────┤
│  用户名: [____________]         │
│                                 │
│  年  龄: [____]                 │
│                                 │
│  选择头像:                       │
│  [👤] [👤] [👤] [👤]           │
│  [👤] [👤] [👤] [👤]           │
│                                 │
│         [确认] [取消]           │
└─────────────────────────────────┘
```

### 成绩排行弹窗

```
┌─────────────────────────────────────────┐
│              🏆 成绩排行 (5x5)           │
├─────────────────────────────────────────┤
│  ┌──┬────────┬────────┬──────────────┐ │
│  │# │ 用户   │ 用时   │ 完成时间     │ │
│  ├──┼────────┼────────┼──────────────┤ │
│  │1 │ 张三   │ 25.3s  │ 2024-01-01   │ │
│  │2 │ 李四   │ 28.7s  │ 2024-01-02   │ │
│  │3 │ 王五   │ 31.2s  │ 2024-01-03   │ │
│  │...                                                     │
│  └──┴────────┴────────┴──────────────┘ │
│                    [关闭]               │
└─────────────────────────────────────────┘
```

## 开发步骤

### 第一阶段：项目初始化

1. 使用 Vite 创建 React + TypeScript 项目
2. 安装并配置 Tailwind CSS
3. 安装并配置 shadcn/ui
4. 安装依赖：idb、react-router-dom

### 第二阶段：基础功能

5. 创建 IndexedDB 数据库层
6. 实现用户系统（表单、存储、选择）
7. 实现游戏核心逻辑（方格生成、点击验证）

### 第三阶段：界面开发

8. 开发顶部工具栏组件
9. 开发游戏主区域组件
10. 开发计时器组件
11. 开发弹窗组件

### 第四阶段：成绩系统

12. 实现成绩记录功能
13. 开发排行榜页面/组件
14. 实现成绩筛选和排序

### 第五阶段：优化与测试

15. 添加动画效果
16. 响应式适配
17. 功能测试与 Bug 修复

## 文件清单

| 文件 | 描述 |
|------|------|
| `src/db/index.ts` | IndexedDB 初始化和配置 |
| `src/db/userDB.ts` | 用户数据 CRUD |
| `src/db/scoreDB.ts` | 成绩数据 CRUD |
| `src/types/game.ts` | TypeScript 类型定义 |
| `src/utils/gameLogic.ts` | 游戏核心逻辑 |
| `src/utils/idGenerator.ts` | UUID 生成 |
| `src/utils/formatTime.ts` | 时间格式化 |
| `src/stores/userStore.ts` | 用户状态管理 |
| `src/stores/gameStore.ts` | 游戏状态管理 |
| `src/stores/scoreStore.ts` | 成绩状态管理 |
| `src/hooks/useUser.ts` | 用户相关 Hook |
| `src/hooks/useGame.ts` | 游戏相关 Hook |
| `src/hooks/useScore.ts` | 成绩相关 Hook |
| `src/components/layout/Header.tsx` | 顶部工具栏 |
| `src/components/layout/Layout.tsx` | 页面布局 |
| `src/components/game/Grid.tsx` | 方格组件 |
| `src/components/game/Timer.tsx` | 计时器 |
| `src/components/game/GameControls.tsx` | 游戏控制 |
| `src/components/user/UserForm.tsx` | 用户表单 |
| `src/components/user/UserSelector.tsx` | 用户选择 |
| `src/components/user/AvatarSelector.tsx` | 头像选择 |
| `src/components/common/Modal.tsx` | 模态框 |
| `src/components/common/Select.tsx` | 下拉选择 |
| `src/components/common/Button.tsx` | 按钮 |
| `src/pages/HomePage.tsx` | 游戏主页 |
| `src/pages/LeaderboardPage.tsx` | 排行榜页 |
| `src/App.tsx` | 主应用 |
| `src/main.tsx` | 入口文件 |

## 风险与注意事项

1. **IndexedDB 兼容性**: 现代浏览器均支持，无需特殊处理
2. **性能**: 最大 7x7 = 49 个格子，性能无压力
3. **响应式**: 需要适配不同屏幕尺寸
4. **用户体验**: 添加适当的动画和反馈提升体验