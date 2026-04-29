# AGENTS.md - 舒尔特方格游戏项目 AI 助手指令

## 项目概述

舒尔特方格游戏是一个基于 React 18 + TypeScript 的专注力训练 Web 应用。

## 技术栈

- **框架**: React 18 + TypeScript
- **构建**: Vite 5
- **UI**: shadcn/ui + Tailwind CSS 4
- **路由**: react-router-dom 6
- **存储**: IndexedDB (idb 库)
- **状态**: 自定义 Store (useState + useCallback)

## 代码风格

### 组件规范

- 使用 `const` + 箭头函数定义组件
- 使用 `<script setup>` 风格的 React 组件（JSX）
- Props 接口定义在组件上方
- 使用路径别名 `@/` 指向 `src/`

### 命名规范

- 组件文件: PascalCase (如 `Grid.tsx`)
- Hook 文件: camelCase (如 `useGame.ts`)
- 工具函数: camelCase
- 类型/接口: PascalCase

### 导入顺序

```typescript
// 1. React 核心
import React from 'react';

// 2. 第三方库
import { useState } from 'react';

// 3. 项目内部模块 (使用 @/ 别名)
import { generateGrid } from '@/utils/gameLogic';
import type { User } from '@/types/game';
```

## 文件组织

```
src/
├── components/     # UI 组件
│   ├── game/       # 游戏相关组件
│   ├── layout/     # 布局组件
│   ├── ui/         # 基础 UI 组件
│   └── user/       # 用户相关组件
├── db/             # IndexedDB 操作
├── hooks/          # 自定义 Hook
├── pages/          # 页面组件
├── stores/         # 状态管理
├── types/          # 类型定义
└── utils/          # 工具函数
```

## 常用命令

```bash
npm run dev       # 启动开发服务器 (http://localhost:5173)
npm run build     # 构建生产版本
npm run preview   # 预览生产版本
```

## 数据库

- 数据库名: `schulte-game-db`
- 版本: 1
- 对象存储: `users`, `scores`
- 使用 `idb` 库进行异步操作

## 状态管理

使用自定义 Store 模式：
- 全局变量存储状态
- `useState` 用于组件响应式
- `listeners` Set 管理订阅者
- 导出纯函数操作状态

## 注意事项

1. **IndexedDB 操作**必须使用 `async/await`
2. **游戏状态**在刷新后会重置（未实现持久化）
3. **难度配置**定义在 `src/types/game.ts` 的 `DIFFICULTY_CONFIGS`
4. **头像选项**定义在 `src/types/game.ts` 的 `AVATAR_OPTIONS`
5. 修改代码后注意检查 TypeScript 类型错误
6. 新增页面需要在 `src/App.tsx` 注册路由