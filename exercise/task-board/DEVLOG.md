# Task Board 开发日志

## 项目简介

个人任务看板（Mini Trello）——用 Next.js + React + TypeScript 从零构建，Tailwind CSS 做样式。

## 技术架构

- **框架**：Next.js（App Router）
- **语言**：TypeScript
- **数据存储**：JSON 文件模拟数据库
- **数据变更**：Server Actions
- **组件模型**：Server Component（展示）+ Client Component（交互）
- **样式**：Tailwind CSS

## 最终目录结构

```
src/
  types/task.ts              — 类型定义（Task, TaskStatus）
  data/tasks.json            — 模拟数据库
  lib/tasks.ts               — 数据读写函数（getTasks, saveTasks）
  hooks/useDebounce.ts       — 防抖自定义 Hook
  app/
    globals.css              — Tailwind 入口
    layout.tsx               — 根布局（全局导航栏）
    page.tsx                 — 首页
    board/
      layout.tsx             — 看板布局（侧边栏 + 内容区）
      page.tsx               — 看板主页（三列展示 + 搜索 + 筛选）
      new/page.tsx           — 新建任务页
      [id]/page.tsx          — 任务详情页
      [id]/edit/page.tsx     — 编辑任务页
    actions/task-actions.ts  — Server Actions（createTask, updateTask, deleteTask）
  components/
    TaskCard.tsx             — 任务卡片（Server Component）
    TaskForm.tsx             — 任务表单（Client Component，新建/编辑复用）
    SearchBar.tsx            — 搜索栏（Client Component，防抖 + URL 参数）
    FilterBar.tsx            — 筛选栏（Client Component，URL 参数）
    BoardColumn.tsx          — 看板列（Server Component）
    DeleteButton.tsx         — 删除按钮（Client Component，confirm 确认）
    ThemeToggle.tsx          — 主题切换按钮（Client Component，亮/暗模式）
tips/                        — 新知识点参考文档
  node-fs.md                 — Node.js 文件读写 API
  server-actions.md          — Next.js Server Actions 用法
  html-select.md             — HTML select 下拉框
  url-search-params.md       — URL 搜索参数（已合并至 url-api.md）
  url-api.md                 — URL 相关 API 汇总（URLSearchParams, useRouter, useSearchParams）
  use-debounce.md            — 防抖原理与自定义 Hook
  tailwind-basics.md         — Tailwind CSS 基础速查
```

## 开发步骤与进度

| 步骤 | 任务 | 涉及知识点 | 状态 |
|------|------|-----------|------|
| 1 | 定义数据类型 | TS 类型别名、interface | ✅ |
| 2 | 创建模拟数据和读写函数 | async/await、Node.js fs | ✅ |
| 3 | 搭建根布局和看板布局 | layout.tsx 嵌套、Link 导航 | ✅ |
| 4 | 实现看板主页（三列展示） | Server Component、列表渲染、条件渲染、Props | ✅ |
| 5 | 实现新建任务 | Client Component、非受控组件、Server Actions | ✅ |
| 6 | 实现任务详情页 | 动态路由 [id]、async Server Component | ✅ |
| 7 | 实现编辑任务 | 表单复用、Server Action、defaultValue | ✅ |
| 8 | 实现删除任务 | Server Action、filter | ✅ |
| 9 | 添加搜索功能 | 自定义 Hook（useDebounce）、URL 参数、useRouter | ✅ |
| 10 | 添加筛选功能 | URL 状态管理、组合过滤 | ✅ |
| 11 | Tailwind CSS 样式 | Tailwind 安装配置与使用 | ✅ |
| 12 | UI/UX 美化 | 表单验证、确认对话框、空状态引导、语义标签 | ✅ |
| 13 | UI 细节调整 | 色调统一、层次感、圆角/阴影/间距调整 | ✅ |
| 14 | 暗色模式 | @custom-variant dark、class 策略、dark: 变体 | ✅ |

---

## 详细开发记录

### 第 1 步：定义数据类型

**1.1 创建 `src/types/task.ts`**

- 用 `type` 定义 `TaskStatus` 联合类型：`'todo' | 'in-progress' | 'done'`
- 用 `interface` 定义 `Task`：id、title、description、status、createdAt
- 全部命名导出

**踩坑**：`'in-progress'` 拼写错误写成 `'in-progess'`，缺少一个 `r`。

---

### 第 2 步：创建模拟数据和读写函数

**2.1 创建 `src/data/tasks.json`**

- 4 条初始任务数据，覆盖三种状态

**2.2 创建 `src/lib/tasks.ts`**

- 实现 `getTasks()`：用 `readFile` 读取 JSON，`JSON.parse` 解析，返回 `Task[]`
- 实现 `saveTasks(tasks: Task[])`：用 `writeFile` 写入，`JSON.stringify(tasks, null, 2)` 格式化
- 用 `import type { Task }` 导入类型
- 文件路径用 `path.join(process.cwd(), 'src/data/tasks.json')` 构建
- 将 `filePath` 提取为模块级常量 `DATA_PATH` 避免重复

**新知识**：Node.js `fs/promises` 模块（`readFile`、`writeFile`）、`path.join`、`process.cwd()`，记录在 `tips/node-fs.md`。

---

### 第 3 步：搭建根布局和看板布局

**3.1 改造根布局 `src/app/layout.tsx`**

- 清理默认生成的内容
- 添加顶部导航栏，包含 Link 到首页和看板
- 导航和内容区分离（`<nav>` + `<main>`）

**3.2 创建看板布局 `src/app/board/layout.tsx`**

- 嵌套 layout，左右布局（`display: flex`）
- 左侧侧边栏：Link 到全部任务和新建任务
- 右侧渲染 `{children}`

**3.3 创建占位页面 `src/app/board/page.tsx`**

- 临时 `<h1>任务看板</h1>` 占位

**踩坑**：新建任务链接写成 `/new` 而非 `/board/new`，路径不对。

---

### 第 4 步：实现看板主页（三列展示）

**4.1 创建 `src/components/TaskCard.tsx`**

- Server Component，接收 `Task` 作为 prop
- 显示标题、描述、创建日期、详情链接

**踩坑**：Link 的 href 用了普通引号 `'/board/${task.id}'`，模板字符串需要反引号。

**4.2 创建 `src/components/BoardColumn.tsx`**

- Server Component，接收 `title` 和 `tasks` 两个 props
- 用 `map` 渲染 TaskCard 列表，空列表显示"暂无任务"

**踩坑**：
- 空数组 `[]` 是 truthy，`tasks ?` 永远为 true，应该用 `tasks.length !== 0`
- `map` 的箭头函数用了花括号 `{}` 但没写 `return`，导致渲染为空
- 忘记给 TaskCard 加 `key` prop

**4.3 改造 `src/app/board/page.tsx`**

- async Server Component，调用 `getTasks()` 获取数据
- 用 `filter` 按 status 分成三组
- 三个 `BoardColumn` 横向排列

---

### 第 5 步：实现新建任务（表单 + Server Action）

**5.1 创建 Server Action：`src/app/actions/task-actions.ts`**

- 文件顶部 `'use server'`
- 实现 `createTask(formData: FormData)`
- 从 FormData 获取字段值，生成新 Task，读取现有数据 → push → 保存
- `revalidatePath('/board')` + `redirect('/board')`

**踩坑**：`saveTasks(tasks)` 缺少 `await`，异步写入可能未完成就 redirect 了。

**新知识**：Server Actions、FormData、revalidatePath、redirect，记录在 `tips/server-actions.md`。

**5.2 创建 `src/components/TaskForm.tsx`**

- Client Component（`'use client'`）
- 接收 `action` prop，类型 `(formData: FormData) => Promise<void>`
- 三个表单字段：input（title）、textarea（description）、select（status）
- 非受控组件，用 `name` 属性让 FormData 自动收集

**踩坑**：最初 Props 解构语法写错，且直接写了 `createTask` 而非通用的 `action` prop。

**新知识**：HTML `<select>` 用法，记录在 `tips/html-select.md`。

**5.3 创建 `src/app/board/new/page.tsx`**

- 导入 TaskForm 和 createTask
- 渲染 `<TaskForm action={createTask} />`

---

### 第 6 步：实现任务详情页

**6.1 创建 `src/app/board/[id]/page.tsx`**

- async Server Component
- 从 `params`（Promise）获取 id，用 `getTasks()` + `find()` 查找任务
- 找不到时 guard clause：`if (task === undefined) return <p>任务不存在</p>`
- 显示标题、描述、状态（中文映射）、创建日期
- 底部 Link 到返回看板和编辑页

**踩坑**：编辑链接又用了普通引号而非反引号（同第 4 步的错误）。

---

### 第 7 步：实现编辑任务

**7.1 新增 Server Action：`updateTask`**

- 从 FormData 获取 id、title、description、status
- 用 `map` 遍历任务数组，匹配 id 的用展开运算符覆盖更新
- 保存 → revalidatePath → redirect

**踩坑**：
- `id` 错误地用了 `Date.now().toString()` 生成新 id，应该用表单传来的原 id
- `map` 返回值没赋给新变量，原数组未被修改
- 展开语法写成 `{ ...val, task }` 导致嵌套，应为 `{ ...val, title, description, status }`

**7.2 改造 TaskForm 支持编辑**

- 新增可选 prop `defaultValue?: Task`
- 有 defaultValue 时：表单字段用 `defaultValue` 属性填充初始值
- 添加 `<input type="hidden" name="id">` 传递任务 id
- 按钮文字根据 `defaultValue` 切换"创建"/"更新"

**新知识**：`??`（空值合并运算符）——只在 null/undefined 时取默认值，与 `||` 不同。

**7.3 创建 `src/app/board/[id]/edit/page.tsx`**

- async Server Component
- 从 params 获取 id，查找任务
- 渲染 `<TaskForm action={updateTask} defaultValue={task} />`

---

### 第 8 步：实现删除任务

**8.1 新增 Server Action：`deleteTask`**

- 从 FormData 获取 id
- 用 `filter` 过滤掉该 id 的任务（保留 `id !== 目标id` 的）
- 保存 → revalidatePath → redirect

**8.2 在详情页添加删除表单**

- 用 `<form action={deleteTask}>` + `<input type="hidden">` 传递 id
- 红色删除按钮

---

### 第 9 步：添加搜索功能

**9.1 创建自定义 Hook：`src/hooks/useDebounce.ts`**

- 接收 `value` 和 `delay` 参数
- 用 `useState` 存储防抖后的值
- 用 `useEffect` + `setTimeout` 实现延迟更新
- 清理函数 `clearTimeout` 取消上一次计时

**新知识**：防抖原理（Debounce），记录在 `tips/use-debounce.md`。

**9.2 创建 `src/components/SearchBar.tsx`**

- Client Component
- `useState` 管理输入值
- `useDebounce` 对输入做 300ms 防抖
- `useEffect` 监听防抖后的值变化，用 `useRouter().push()` 更新 URL 参数
- `useSearchParams` 读取当前 URL 参数，初始化输入框值

**踩坑**：`useRouter` 错误地从 `next/router`（Pages Router）导入，App Router 应从 `next/navigation` 导入。

**新知识**：URLSearchParams、useRouter、useSearchParams、router.push，汇总记录在 `tips/url-api.md`。

**9.3 改造 `board/page.tsx`**

- 从 `searchParams` prop 读取 `search` 参数
- 用 `filter` + `includes` 过滤标题或描述包含关键词的任务
- 页面顶部渲染 `<SearchBar />`

**踩坑**：SearchBar 最初和三列放在同一个 flex 容器里，导致搜索框和列并排。需要把 SearchBar 放在 flex 容器外面。

---

### 第 10 步：添加筛选功能

**10.1 创建 `src/components/FilterBar.tsx`**

- Client Component
- 用 `<select>` 实现状态筛选（全部/待办/进行中/已完成）
- `useState` + `useEffect` + `useRouter` 更新 URL 参数 `?status=xxx`

**10.2 改造 `board/page.tsx`**

- `searchParams` 类型新增 `status` 字段
- 在搜索过滤结果基础上，再按 status 过滤
- 两步过滤：`filteredTasks`（搜索）→ `finalTasks`（状态）

**踩坑**：`finalTasks` 的 else 分支错误地写成 `tasks`（原始数据），应该用 `filteredTasks`（搜索过滤后的数据），否则没选状态时搜索结果丢失。

---

### 第 11 步：Tailwind CSS 样式

**11.1 安装和配置**

- 安装：`pnpm add tailwindcss @tailwindcss/postcss postcss`
- 创建 `postcss.config.mjs`，配置 `@tailwindcss/postcss` 插件
- 创建 `src/app/globals.css`，写入 `@import "tailwindcss"`
- 在 `layout.tsx` 中引入 `globals.css`

**新知识**：Tailwind CSS 基础（工具类、间距、颜色、布局、边框、阴影、交互状态），记录在 `tips/tailwind-basics.md`。

**11.2 根布局导航栏**

- `<nav>`：深灰背景 `bg-gray-800`、白色文字、flex 布局、间距
- `<main>`：内边距、最大宽度居中 `max-w-5xl mx-auto`

**踩坑**：颜色拼写 `grey` 应为 `gray`（Tailwind 用美式拼写）。

**11.3 看板布局侧边栏**

- 外层 flex + 占满高度
- `<aside>` 语义标签：固定宽度 `w-64`、浅灰背景、flex-col 纵向排列
- 内容区 `flex-1` 占满剩余宽度

**踩坑**：写了 `flex-col` 但忘了加 `flex`，`flex-col` 需要 `flex` 才生效。

**11.4 看板主页**

- SearchBar + FilterBar 用外层 div 包裹，加 `mb-4` 底部间距、`flex gap-4` 横向排列
- 三列容器 `flex gap-4` 替代无间距排列

**11.5 BoardColumn 组件**

- 外层：`flex-1 bg-gray-100 rounded-lg p-4`
- 标题：`font-bold mb-3`
- 列表：`space-y-2 list-none`

**11.6 TaskCard 组件**

- 白色背景、圆角、边框、悬停阴影 `hover:shadow-md`
- 标题加粗，描述和日期用灰色小字
- 详情链接蓝色 + 悬停下划线

**11.7 SearchBar + FilterBar**

- input：边框、圆角、内边距、聚焦时蓝色边框 `focus:border-blue-500 focus:outline-none`
- select：边框、圆角、白色背景

**11.8 TaskForm**

- 每组字段 `mb-4 flex flex-col`
- label 加粗小字
- input/textarea 统一边框圆角样式
- 提交按钮蓝色背景 + 悬停变深

**11.9 任务详情页**

- 标题大字加粗，信息灰色文字
- 底部操作区 `flex gap-4`，删除按钮红色背景

---

### 第 12 步：UI/UX 美化

基于 ui-ux-pro-max skill 文档的最佳实践，进一步优化体验。

**12.1 表单验证** ✅

- 给标题 input 添加 `required` 属性，阻止空标题提交（HTML 原生验证）
- 必填字段的 label 添加红色星号标记 `<span className="text-red-500">*</span>`

**12.2 空状态引导** ✅

- BoardColumn "暂无任务"改为带引导的空状态文案，居中灰色文字

**12.3 删除确认对话框** ✅

- 将删除按钮从 Server Component 提取为独立 Client Component `DeleteButton`
- 只传 `id` prop（最小化数据传递）
- 用 `form` 的 `onSubmit` 拦截提交，`confirm()` 弹窗确认
- 用户取消时 `e.preventDefault()` 阻止表单提交

**12.4 语义化标签** ✅

- 根布局用 `<nav>` + `<main>` 替代纯 `<div>`
- 侧边栏用 `<aside>` 标签

---

### 第 13 步：UI 细节调整

基于现有 Tailwind 工具类，不引入新依赖，全面调整视觉细节。详细记录见 `UI-REFINEMENT.md`。

**主要改动：**

- 全局：页面背景改为浅灰 `gray-50`，文字改为深灰 `gray-800`
- 导航栏：深色背景 → 白底 + 底部边框线，新增品牌标识 "TaskBoard"
- 侧边栏：`bg-gray-400` → `bg-gray-50` + 右侧边框线，链接加悬停效果
- 看板列：新增彩色列头横幅（蓝=待办、琥珀=进行中、绿=已完成）+ 任务计数
- 任务卡片：整张卡片可点击（去掉"详情"链接），加 `line-clamp-2` 限制描述行数
- 详情页：卡片式布局，状态用彩色 Badge 显示，操作按钮改为柔和色调
- 表单：卡片式布局，新增标题（新建/编辑），按钮文案语义化
- 所有输入框/按钮：统一 `rounded-lg`、`shadow-sm`、`transition-colors`

---

### 第 14 步：暗色模式

**14.1 Tailwind 暗色模式配置** ✅

- `globals.css` 添加 `@custom-variant dark (&:where(.dark, .dark *));`
- 采用 `class` 策略：通过 `<html>` 元素的 `dark` 类控制

**14.2 ThemeToggle 组件** ✅

- Client Component，用 `useState<Theme>` 记录当前主题
- 点击时通过 `document.documentElement.classList` 添加/移除 `dark` 类
- 放置在导航栏右侧（用 `flex-1` 撑开间距）

**14.3 全组件 dark: 样式** ✅

- 所有 11 个涉及样式的文件添加 `dark:` 变体
- 背景层次：`gray-900`（页面）→ `gray-800`（容器）→ `gray-700`（卡片/输入框）
- 文字层次：`white`（标题）→ `gray-100`（正文）→ `gray-300`（次要）
- 彩色元素：深色底 + 浅色字（如 `bg-blue-900 text-blue-300`）
- 列头彩色横幅保持不变，深色背景下更突出

**新知识**：
- `@custom-variant` 自定义 Tailwind 变体
- `dark:` 前缀的工作原理：当祖先有 `.dark` 类时生效
- `document.documentElement` 访问 `<html>` 元素

---

## 项目总结

本项目从零搭建了一个完整的 Next.js 任务看板应用，涵盖了全栈开发的核心知识点：

- **前端**：React Server/Client Components、App Router、Tailwind CSS、暗色模式
- **后端**：Server Actions、Node.js fs/promises 数据持久化
- **交互**：搜索防抖、URL 状态管理、表单验证、删除确认
- **工程**：文件路由、嵌套布局、组件拆分、自定义 Hook

---

## 常见错误总结

| 错误 | 出现次数 | 原因 |
|------|---------|------|
| 模板字符串用普通引号 | 3 次 | `'..${x}..'` 不会解析变量，需要反引号 |
| `map` 返回值未接收 | 2 次 | `map` 不修改原数组，返回新数组 |
| 箭头函数花括号缺 return | 1 次 | `() => { <JSX/> }` 需要 return 或改用圆括号 |
| 空数组判断错误 | 1 次 | `[]` 是 truthy，用 `.length` 判断 |
| flex-col 忘了加 flex | 1 次 | `flex-col` 是方向，需要先有 `flex` |
| 颜色拼写 grey vs gray | 1 次 | Tailwind 用美式拼写 gray |
| next/router vs next/navigation | 1 次 | App Router 用 next/navigation |
| async 函数缺 await | 1 次 | 异步操作不 await 可能导致后续逻辑在完成前执行 |
