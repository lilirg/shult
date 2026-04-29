# 舒尔特方格游戏 - 系统架构文档

## 1. 系统架构图

```mermaid
graph TB
    subgraph Client["客户端浏览器"]
        subgraph UI["UI 层"]
            Pages["页面组件"]
            Components["UI 组件"]
        end
        
        subgraph Logic["逻辑层"]
            Hooks["自定义 Hooks"]
            Stores["状态管理 Stores"]
        end
        
        subgraph Data["数据层"]
            DB["IndexedDB"]
            Utils["工具函数"]
        end
    end
    
    Pages --> Hooks
    Components --> Hooks
    Hooks --> Stores
    Stores --> DB
    Hooks --> Utils
```

## 2. 数据流图

```mermaid
flowchart LR
    User[用户操作] --> UI[UI 组件]
    UI --> Hook[自定义 Hook]
    Hook --> Store[状态 Store]
    Store --> DB[(IndexedDB)]
    DB --> Store
    Store --> Hook
    Hook --> UI
```

### 数据流向说明

1. **用户操作**：点击方格、选择难度、切换用户等
2. **UI 组件**：捕获用户事件并触发回调
3. **自定义 Hook**：处理业务逻辑，调用 Store 方法
4. **状态 Store**：更新状态，通知订阅者
5. **IndexedDB**：持久化存储数据
6. **数据返回**：从数据库读取数据，更新 UI

## 3. 组件关系图

```mermaid
graph TD
    subgraph Pages["页面层"]
        HP[HomePage]
        LP[LeaderboardPage]
    end
    
    subgraph Layout["布局组件"]
        Header[Header]
        Layout[Layout]
    end
    
    subgraph Game["游戏组件"]
        Grid[Grid]
        Timer[Timer]
        GC[GameControls]
    end
    
    subgraph User["用户组件"]
        UF[UserForm]
        US[UserSelector]
        AS[AvatarSelector]
    end
    
    subgraph UI_Components["基础 UI 组件"]
        Btn[Button]
        Modal[Modal]
        Sel[Select]
        Inp[Input]
        Card[Card]
    end
    
    HP --> Header
    HP --> Layout
    LP --> Header
    LP --> Layout
    
    Layout --> Grid
    Layout --> Timer
    Layout --> GC
    
    Header --> US
    Header --> UF
    Header --> AS
    
    US --> US
    UF --> AS
    UF --> Btn
    UF --> Inp
    
    Grid --> Btn
    GC --> Btn
    Timer --> Card
```

## 4. 数据库设计

### 数据库信息

- **数据库名**: `schulte-game-db`
- **版本**: 1

### 对象存储

#### users 表

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | string | keyPath, 唯一 | 用户唯一标识 (UUID) |
| name | string | 索引 | 用户名称 |
| avatar | string | - | 头像标识 |
| age | number | - | 用户年龄 |
| createdAt | number | - | 创建时间戳 |

#### scores 表

| 字段 | 类型 | 约束 | 说明 |
|------|------|------|------|
| id | string | keyPath, 唯一 | 成绩唯一标识 (UUID) |
| userId | string | 索引 | 关联用户 ID |
| difficulty | number | 索引 | 难度等级 (3-7) |
| elapsedMs | number | - | 用时（毫秒） |
| createdAt | number | 索引 | 成绩记录时间戳 |

### ER 图

```mermaid
erDiagram
    USER ||--o{ SCORE : has
    USER {
        string id PK
        string name
        string avatar
        number age
        number createdAt
    }
    SCORE {
        string id PK
        string userId FK
        number difficulty
        number elapsedMs
        number createdAt
    }
```

## 5. 状态管理设计

### 架构概述

项目采用自定义 Store 模式，结合 React 的 `useState` 和 `useCallback` 实现状态管理。

```mermaid
graph TB
    subgraph GlobalState["全局状态变量"]
        GS[gameState]
        US[userState]
        SS[scoreState]
    end
    
    subgraph CustomHooks["自定义 Hooks"]
        UG[useGame]
        UU[useUser]
        US_hook[useScore]
    end
    
    subgraph Stores["状态管理模块"]
        GameStore[gameStore]
        UserStore[userStore]
        ScoreStore[scoreStore]
    end
    
    subgraph Components["组件"]
        HomePage[HomePage]
        LP[LeaderboardPage]
        GridComp[Grid]
        TimerComp[Timer]
    end
    
    HomePage --> UG
    HomePage --> UU
    LP --> US_hook
    
    UG --> GameStore
    UU --> UserStore
    US_hook --> ScoreStore
    
    GameStore --> GlobalState
    UserStore --> GlobalState
    ScoreStore --> GlobalState
    
    GameStore --> GridComp
    GameStore --> TimerComp
```

### Store 模块说明

#### gameStore (`src/stores/gameStore.ts`)

管理游戏核心状态：

| 状态 | 类型 | 说明 |
|------|------|------|
| grid | number[] | 当前方格数字排列 |
| status | GameStatus | 游戏状态 (idle/playing/completed) |
| currentNumber | number | 当前需要点击的数字 |
| startTime | number \| null | 游戏开始时间戳 |
| elapsedMs | number | 已用毫秒数 |
| difficulty | DifficultyConfig | 当前难度配置 |

**导出方法**:
- [`startGame(difficulty)`](src/stores/gameStore.ts:46) - 开始新游戏
- [`clickNumber(num)`](src/stores/gameStore.ts:59) - 点击数字
- [`resetGame()`](src/stores/gameStore.ts:79) - 重置游戏
- [`getGameState()`](src/stores/gameStore.ts:91) - 获取当前状态

#### userStore (`src/stores/userStore.ts`)

管理用户状态：

| 状态 | 类型 | 说明 |
|------|------|------|
| currentUser | User \| null | 当前登录用户 |

**导出方法**:
- [`getUser()`](src/stores/userStore.ts:24) - 获取用户
- [`setCurrentUser(userId)`](src/stores/userStore.ts:30) - 设置当前用户
- [`getCurrentUser()`](src/stores/userStore.ts:38) - 获取当前用户

#### scoreStore (`src/stores/scoreStore.ts`)

管理成绩状态：

| 状态 | 类型 | 说明 |
|------|------|------|
| topScores | Score[] | 排行榜成绩列表 |
| topScoresWithUsers | ScoreWithUser[] | 带用户信息的排行榜 |

**导出方法**:
- [`saveScore(difficulty, elapsedMs)`](src/stores/scoreStore.ts:31) - 保存成绩
- [`getTopScores(difficulty, limit)`](src/stores/scoreStore.ts:45) - 获取排行榜
- [`getTopScoresWithUsers(difficulty, limit)`](src/stores/scoreStore.ts:52) - 获取带用户信息的排行榜

## 6. 核心流程说明

### 6.1 游戏流程

```mermaid
sequenceDiagram
    participant U as 用户
    participant P as HomePage
    participant G as useGame Hook
    participant GS as gameStore
    participant Grid as Grid 组件
    
    U->>P: 选择难度
    P->>GS: startGame(difficulty)
    GS->>GS: 生成随机方格
    GS-->>P: 更新状态
    
    U->>Grid: 点击开始
    Grid->>G: handleStart()
    G->>GS: startGame()
    GS-->>Grid: 显示方格
    
    loop 游戏循环
        U->>Grid: 点击数字
        Grid->>G: handleClick(num)
        G->>GS: clickNumber(num)
        GS->>GS: 验证数字
        alt 正确点击
            GS-->>Grid: 显示正确反馈
        else 错误点击
            GS-->>Grid: 显示错误反馈
        end
        
        GS->>GS: 检查是否完成
        alt 游戏完成
            GS-->>G: 返回 completed=true
            G->>P: 记录成绩
        end
    end
```

### 6.2 用户创建流程

```mermaid
sequenceDiagram
    participant U as 用户
    participant P as HomePage
    participant UF as UserForm
    participant UU as useUser Hook
    participant US as userStore
    participant DB as IndexedDB
    
    alt 无用户
        U->>P: 首次访问
        P->>UF: 显示用户表单
        U->>UF: 填写信息
        UF->>UU: createUser(data)
        UU->>DB: userDB.add(newUser)
        DB-->>UU: 保存成功
        UU->>US: updateUser(newUser)
        US-->>P: 更新用户状态
    else 有用户
        P->>US: getCurrentUser()
        US-->>P: 返回用户信息
    end
```

### 6.3 成绩记录流程

```mermaid
sequenceDiagram
    participant G as gameStore
    participant GS as scoreStore
    participant SDB as scoreDB
    participant DB as IndexedDB
    
    G->>GS: saveScore(difficulty, elapsedMs)
    GS->>SDB: scoreDB.add(score)
    SDB->>DB: put scores
    DB-->>SDB: 保存成功
    SDB-->>GS: 返回成绩 ID
    GS->>GS: 通知 listeners 更新
```

## 7. 路由配置

| 路径 | 组件 | 说明 |
|------|------|------|
| `/` | HomePage | 游戏主页 |
| `/leaderboard` | LeaderboardPage | 排行榜页面 |
| `*` | Navigate to `/` | 重定向到主页 |

## 8. 工具函数

### gameLogic (`src/utils/gameLogic.ts`)

| 函数 | 说明 |
|------|------|
| [`generateGrid(size)`](src/utils/gameLogic.ts:4) | 使用 Fisher-Yates 算法生成随机排列 |
| [`isValidClick(expected, clicked)`](src/utils/gameLogic.ts:20) | 验证点击是否正确 |
| [`isGameComplete(current, total)`](src/utils/gameLogic.ts:27) | 检查游戏是否完成 |

### formatTime (`src/utils/formatTime.ts`)

| 函数 | 说明 |
|------|------|
| [`formatTime(ms)`](src/utils/formatTime.ts:4) | 毫秒转可读时间 (MM:SS 或 HH:MM:SS) |
| [`formatDate(timestamp)`](src/utils/formatTime.ts:22) | 时间戳转本地日期字符串 |