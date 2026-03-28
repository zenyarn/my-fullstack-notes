---
name: fullstack-study-guide
description: Next.js 全栈学习知识库引导。调用此 skill 可快速了解学习项目结构、当前进度、学习方法论，并继续学习流程。当用户说"继续学习"、"开始学习"、"学习引导"时触发。
---

# Next.js 全栈学习引导

## 项目概览

这是一个 Next.js 全栈学习项目，包含 1200+ 篇 Markdown 学习笔记，按 4 个阶段系统学习：**JavaScript → TypeScript → React → Next.js**。

## 目录结构

```
javascript/    — JS 学习笔记（入门→基础→进阶→高级→DOM→精通→面试）
typescript/    — TS 学习笔记（零基础→进阶→高阶→面试→扩展）
react/         — React 学习笔记（Part0-Part18，覆盖基础到高级）
nextjs/        — Next.js 16 学习笔记（12篇）
practice/      — 练习代码（用户手写关键代码）
process/       — 学习进度追踪
html-and-css/  — 跳过（PDF格式）
面经/           — 跳过（PDF格式）
```

## 进度追踪系统

### 主题进度（按阶段）
- `process/01-javascript-核心基础.md` — JS 各主题完成情况
- `process/02-typescript-必备知识.md` — TS 各主题完成情况
- `process/03-react-核心基础.md` — React 各主题完成情况
- `process/学习路线图.md` — 4 阶段总览路线图

### 笔记级追踪（按文件）
- `process/追踪-javascript.md` — 每篇 JS 笔记的学习状态（✅/⬜/⏭️）
- `process/追踪-typescript.md` — 每篇 TS 笔记的学习状态
- `process/追踪-react.md` — 每篇 React 笔记的学习状态
- `process/追踪-nextjs.md` — 每篇 Next.js 笔记的学习状态

### 练习文件
- `practice/01-js-functions-basics.js` — JS 函数基础
- `practice/02-js-closure.js` — 闭包练习
- `practice/03-react-basics/` — React + TS 项目（Vite），含组件、列表、计数器、秒表
- `practice/04-js-async.js` — 异步编程

## 学习方法论

### 流程循环
1. **引导阅读**：指定笔记文件路径，告知重点关注什么（必须先用 Glob 验证路径存在！）
2. **提问检验**：2-3 个简短问题测试理解
3. **动手练习**：在 practice/ 创建练习，留 TODO(human) 让用户写 5-20 行关键代码
4. **更新进度**：完成后更新 process/ 中的对应文件

### 关键规则
- **只学 MD 格式内容**，跳过 PDF 目录
- **只学重点**，跳过入门阶段不值得深究的内容（版本对比、历史演变等）
- **穿插主题**：避免单一主题学太久，JS/TS/React/Next.js 交替进行
- **简明扼要**：引导用户自己读笔记，不要复述笔记内容
- **建立联系**：讲解时关联其他技术栈（如 JS 闭包 → React hooks，async/await → Next.js 数据获取）
- **讲解原理**：用通俗的方式解释底层原理（像给 10 岁小朋友讲）
- **文件路径必须验证**：给用户笔记路径前，必须用 Glob 确认文件真实存在，绝不凭记忆给路径

### Node 项目规范
- 包管理器：**pnpm**
- 网络代理（需要时配置）：`export https_proxy=http://127.0.0.1:7890 http_proxy=http://127.0.0.1:7890 all_proxy=socks5://127.0.0.1:7891`

## 用户背景

- 有基础编程知识，用过 AI 开发 Next.js 项目
- 缺乏前端底层原理理解（React 实现、SSR/CSR 原理等）
- 目标：成为 Next.js 全栈开发者
- 学习计划：每天 4 小时，每周 7 天
- 偏好简洁风格，不喜欢冗长输出

## 如何继续学习

1. 先读取 `process/` 下的进度文件，了解当前进展
2. 找到下一个未完成（⬜）的主题
3. 按照"阅读 → 提问 → 练习 → 更新进度"的流程继续
4. 适时切换主题保持新鲜感
