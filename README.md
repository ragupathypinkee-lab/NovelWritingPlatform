# 归梦创作平台

基于 DeepSeek 大模型的系统化小说创作 AI 工作流平台，从灵感选题到修改润色，9 个阶段、42 个专项提示词，助你高效完成小说创作。

## 技术栈

- **React 19** + **TypeScript**
- **Vite** 构建
- **Tailwind CSS** 样式
- **Framer Motion** 动画
- **React Router** 路由
- **Lucide React** 图标

## 功能特性

- **9 大创作阶段**：灵感与选题、核心概念与主题、人物设定、世界观构建、情节架构、章节规划、初稿写作、修改与润色、完整 AI 工作流
- **42 个专项提示词**：每个阶段配备多个针对性提示词模板
- **工作流生成器**：选择阶段 → 选择提示词 → 填写变量 → 一键生成完整 SYSTEM + USER 指令
- **提示词库**：浏览、搜索全部提示词
- **使用指南**：详细的使用说明和技巧

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览构建产物
npm run preview
```

## 项目结构

```
src/
├── components/
│   └── layout/          # 布局组件（Header、Sidebar、Layout）
├── data/
│   └── workflowData.ts  # 工作流数据（阶段、提示词）
├── hooks/               # 自定义 Hooks
├── pages/               # 页面组件
│   ├── HomePage.tsx         # 首页
│   ├── PromptLibraryPage.tsx # 提示词库
│   ├── GeneratorPage.tsx    # 工作流生成器
│   ├── StagePage.tsx        # 阶段详情
│   ├── PromptDetailPage.tsx # 提示词详情
│   └── GuidePage.tsx        # 使用指南
├── types/               # TypeScript 类型定义
├── App.tsx              # 根组件
└── main.tsx             # 入口文件
```

## 适用模型

- **DeepSeek Flash** — 创意发散、灵感生成、初稿撰写
- **DeepSeek Pro** — 逻辑检查、结构分析、细节优化
