# 职业发展助手系统（Career Assistant）

面向高校学生与初入职场开发者的全栈 Web 应用，覆盖个人技能管理、任务拆解、岗位推荐、投递跟踪、面试/笔试刷题、简历管理、学习打卡与资讯推荐等求职全流程。系统内置本地 SQLite 数据库，免装 PostgreSQL、免外部登录，克隆后即可在本机运行。

- **代码仓库**：https://github.com/SoloQuant/career-assistant
- **运行环境**：Node.js ≥ 22，npm ≥ 10
- **数据库**：内置 SQLite（libSQL），首次启动自动建表与迁移
- **AI 辅助**：内置本地规则/模板引擎，离线可用，不依赖外部大模型 API Key

---

## 功能模块

### 个人发展
- **个人资料**：基本信息、求职意向维护，页面右上角用户名随资料同步
- **技能评估**：技能卡片、掌握度滑块、技能雷达图与成长记录
- **任务三级拆分**：任务组 → 里程碑 → 子任务，关联技能与学习计划
- **学习计划**：根据技能缺口生成学习路径与待办
- **学习打卡**：每日学习记录、连续天数统计
- **笔记**：个人笔记，支持要点记录
- **成长报告**：阶段性成长数据分析

### 求职服务
- **岗位推荐**：岗位匹配度计算与岗位卡片详情
- **岗位推送**：新岗位订阅与推送记录
- **投递管理**：投递状态跟踪（已投递 / 笔试 / 面试 / Offer / 拒绝）
- **面试题库**：按岗位、分类、难度筛选，收藏、对错标记、错题本与笔记
- **笔试模拟**：在线笔试练习与答题记录
- **模拟面试**：AI 面试问答与复盘
- **简历管理**：简历模板、在线简历与 AI 对话式修改建议
- **职业路径**：可视化职业发展路径图
- **公司评价**：员工评价信息查看

### 资讯与学习
- **新闻资讯 / 财经新闻 / 重要消息**：资讯流与高价值消息筛选
- **行业趋势**：行业发展数据分析
- **课程推荐 / 资源中心**：个性化课程与学习资源导航

### 数据工具
- **数据看板**：技能雷达、薪资分布、求职进度仪表盘
- **薪资计算器**：按城市 / 岗位 / 经验计算薪资范围
- **竞争力分析**：与同龄人竞争力对比
- **知识图谱**：技能关联关系可视化
- **日历**：求职日程管理
- **城市成本**：各城市生活成本对比
- **赛事信息**：竞赛与活动信息收录

### AI 能力
- **AI 对话助手**：求职问答与建议
- **个性化推荐**：基于浏览行为的内容推荐
- **智能求职助手**：全流程 AI 辅助面板

---

## 技术栈

| 层级 | 技术 | 版本 |
|------|------|------|
| 前端框架 | React | 19.x |
| 语言 | TypeScript | 5.x |
| 构建工具 | Vite | 7.x |
| 样式方案 | Tailwind CSS + Radix UI / shadcn 风格组件 | — |
| 数据请求 | TanStack Query | 5.x |
| 图表 | ECharts | 5.x |
| 状态管理 | Zustand | 5.x |
| 后端框架 | NestJS | 10.x |
| ORM | Drizzle ORM | 0.44.x |
| 数据库 | SQLite（libSQL，本地文件） | — |

---

## 快速开始

### 环境要求

| 依赖 | 版本 | 说明 |
|------|------|------|
| Node.js | ≥ 22.0.0 | 推荐 LTS |
| npm | ≥ 10.0.0 | 随 Node.js 安装 |
| 浏览器 | Chrome / Edge 最新版 | — |

### 第 1 步：克隆仓库

```bash
git clone git@github.com:SoloQuant/career-assistant.git
cd career-assistant
```

### 第 2 步：安装依赖

```bash
npm install
```

### 第 3 步：构建前后端产物

```bash
npm run build:prod
```

该命令依次执行 `nest build`（后端）与 `vite build`（前端），产物输出到 `dist/`。

### 第 4 步：启动服务

```bash
npm run start:offline
```

默认监听 `http://127.0.0.1:3000`，浏览器打开即可使用。首次启动会在 `data/` 目录下自动创建 SQLite 数据库并完成表结构迁移。

### 开发模式（可选）

分别启动后端与前端开发进程：

```bash
# 后端（NestJS，监听文件变化）
npm run dev:server

# 前端（Vite 开发服务器）
npm run dev:client
```

---

## 环境变量

所有环境变量均为可选项，未配置时使用下表默认值。项目不读取外部大模型 Key，无需申请 API 密钥。

| 变量 | 默认值 | 说明 |
|------|--------|------|
| `NODE_ENV` | `development` | 运行环境，生产构建设为 `production` |
| `SERVER_HOST` | `127.0.0.1` | 服务监听地址 |
| `SERVER_PORT` | `3000` | 服务监听端口 |
| `DATA_DIR` | `./data` | SQLite 数据库目录 |
| `SQLITE_FILE` | `./data/career.db` | 数据库文件路径（优先级高于 `DATA_DIR`） |

可参考仓库内 `server/.env.example` 模板，在项目根目录创建 `.env`（可选）：

```env
# 服务配置
NODE_ENV=production
SERVER_HOST=127.0.0.1
SERVER_PORT=3000

# 本地 SQLite 数据库
DATA_DIR=./data
SQLITE_FILE=./data/career.db
```

---

## 项目结构

```
career-assistant/
├── client/                     # 前端应用（React + TypeScript + Vite）
│   ├── src/
│   │   ├── pages/              # 页面组件（60 个）
│   │   ├── components/          # 通用组件（159 个）
│   │   ├── api/                # 后端接口封装（32 个）
│   │   ├── hooks/              # 自定义 Hooks
│   │   └── app.tsx             # 路由定义
│   └── public/                 # 静态资源
├── server/                     # 后端应用（NestJS）
│   ├── modules/                # 业务模块（33 个）
│   │   ├── profile/            # 个人资料
│   │   ├── skill/              # 技能评估
│   │   ├── job/                # 岗位推荐
│   │   ├── task/               # 任务管理
│   │   ├── task-group/         # 任务三级拆分
│   │   ├── interview/          # 面试题库
│   │   ├── written-exam/       # 笔试模拟
│   │   ├── mock-interview/     # 模拟面试
│   │   ├── resume/             # 简历管理
│   │   ├── career-assistant/   # 智能求职助手
│   │   ├── ai-chat/            # AI 对话助手
│   │   └── ...                 # 其余业务模块
│   ├── database/               # SQLite Schema（55 张表）与迁移脚本
│   ├── common/                 # 离线鉴权与公共能力
│   └── main.ts                 # 应用入口
├── shared/                     # 前后端共享类型定义
├── scripts/                    # 构建 / 开发脚本
├── job.csv / job.json          # 岗位示例数据集
└── package.json                # 依赖与命令清单
```

---

## 常用命令

```bash
# 安装依赖
npm install

# 构建前后端产物
npm run build:prod

# 启动离线服务（需先构建）
npm run start:offline

# 后端 / 前端单独开发进程
npm run dev:server
npm run dev:client

# 代码检查
npm run lint

# 类型检查（前端 + 后端）
npm run type:check

# 运行测试
npm run test
```

---

## 数据与说明

- **本地数据库**：数据保存在项目 `data/career.db`，该目录与 `node_modules/`、`dist/`、`.env` 均不纳入版本控制。
- **初始数据**：题库、岗位、课程、资讯等内置演示数据随迁移脚本写入；可替换 `job.csv` / `job.json` 接入真实岗位数据。
- **身份机制**：离线版使用固定本地用户，免登录、免注册；业务记录按本地用户隔离。
- **AI 功能**：对话、简历建议、面试复盘等由内置本地规则/模板生成，不调用外部大模型服务，断网可用。

---

## 常见问题

**Q: 必须安装 PostgreSQL 吗？**
A: 不需要。项目默认使用内置 SQLite，首次启动自动建表，无需额外数据库服务。

**Q: 端口被占用怎么办？**
A: 修改 `.env` 中的 `SERVER_PORT`，或在启动前通过环境变量指定端口。

**Q: 构建时前端内存不足（OOM）怎么办？**
A: 构建前提高 Node 堆内存，例如 `set NODE_OPTIONS=--max-old-space-size=4096`（Windows）后再执行 `npm run build:prod`。

**Q: 如何接入真实外部数据源？**
A: 岗位、资讯等模块当前使用内置示例数据；可在对应后端模块中替换为公开 API 或导入真实数据集。
