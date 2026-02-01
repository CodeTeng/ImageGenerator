# 🎨 Teng.AI - 智能图片生成器

> 用 AI 编织你的梦境，释放无限想象。

**Teng.AI** 是一个基于 React 和 Zhipu AI (智谱清言) 构建的现代化 AI 图片生成应用。它结合了极简主义的深色玻璃拟态设计（Dark Glassmorphism）与强大的生成式 AI 能力，为用户提供流畅、优雅的创作体验。

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18-61dafb.svg?style=flat&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178c6.svg?style=flat&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-6.0-646cff.svg?style=flat&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8.svg?style=flat&logo=tailwindcss)

## ✨ 核心功能

- **🎨 智能文生图**
  - 集成 **CogView-3** 模型，支持高质量图片生成。
  - 支持多种艺术风格：写实、动漫、油画、赛博朋克、3D渲染等。
  - 支持多种尺寸比例：方形 (1:1)、横向 (16:9)、纵向 (9:16)。

- **🪄 提示词智能优化**
  - 内置 **GLM-4** 模型，一键优化简单描述。
  - **双语自适应**：智能识别输入语言，中文输入生成中文优化词，英文输入生成英文优化词。

- **🖼️ 时光画廊 (历史记录)**
  - 本地持久化存储生成历史（使用 Zustand + LocalStorage）。
  - 支持高清原图下载。
  - 沉浸式图片浏览体验。

- **💎 极致 UI/UX**
  - 现代化深色主题，紫色/紫罗兰色调主视觉。
  - 响应式布局，适配各种屏幕尺寸。
  - 实时交互反馈与 Toast 通知系统。

## 🛠️ 技术栈

| 类别 | 技术 | 说明 |
|Data | Tech | Description |
|---|---|---|
| **前端框架** | [React 18](https://react.dev/) | 用于构建用户界面的 JavaScript 库 |
| **构建工具** | [Vite](https://vitejs.dev/) | 下一代前端构建工具 |
| **语言** | [TypeScript](https://www.typescriptlang.org/) | 类型安全的 JavaScript 超集 |
| **样式方案** | [Tailwind CSS](https://tailwindcss.com/) | 实用优先的 CSS 框架 |
| **状态管理** | [Zustand](https://zustand-demo.pmnd.rs/) | 轻量级、现代化的状态管理库 |
| **路由管理** | [React Router](https://reactrouter.com/) | 声明式路由库 |
| **图标库** | [Lucide React](https://lucide.dev/) | 美观一致的图标库 |
| **AI 服务** | [Zhipu AI](https://open.bigmodel.cn/) | 智谱 AI 开放平台 (GLM-4, CogView-3) |

## 📦 目录结构

```bash
src/
├── components/        # 组件目录
│   ├── features/      # 业务功能组件 (PromptInput, ImageDisplay, etc.)
│   ├── layout/        # 布局组件 (Navbar)
│   └── ui/            # 通用 UI 组件 (Button, Card, Input, etc.)
├── hooks/             # 自定义 Hooks
├── lib/               # 工具函数 (utils)
├── pages/             # 页面组件 (HomePage, HistoryPage)
├── services/          # API 服务 (ai.ts)
├── store/             # 状态管理 (useAppStore)
└── types/             # TypeScript 类型定义
```

## 🚀 快速开始

### 环境要求
- Node.js >= 16.0.0
- npm 或 yarn

### 1. 克隆项目

```bash
git clone <repository-url>
cd ImageGenerator
```

### 2. 安装依赖

```bash
npm install
# 或者
yarn install
```

### 3. 配置 API Key

在项目根目录下创建一个 `.env` 文件，并添加你的智谱 AI API Key：

```env
VITE_ZHIPU_API_KEY=your_api_key_here
```

> **注意**: 你需要前往 [智谱 AI 开放平台](https://open.bigmodel.cn/) 注册并获取 API Key。

### 4. 启动开发服务器

```bash
npm run dev
```

访问 `http://localhost:5173` 即可开始创作！

### 5. 构建生产版本

```bash
npm run build
```

## 🤝 贡献指南

1. Fork 本项目
2. 创建你的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交你的修改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 提交 Pull Request

## 📄 许可证

[MIT](LICENSE) © 2026 Teng.AI
