# layout.js 文件作用与使用 — 重点笔记

原始笔记：[[01-03-layout.js 文件作用与使用]]

> [!note] 主题导语
> `layout.tsx` 是 Next.js 中定义"页面骨架"的特殊文件——导航栏、侧边栏、页脚这些在多个页面间共享的 UI 就放在 layout 里。最关键的特性：**路由切换时 layout 不会重新渲染**，只有 `page.tsx` 部分会更新。这意味着导航栏不会闪烁，输入框不会丢状态。

## 1. 基础概念

![[01-03-layout.js 文件作用与使用#1.1 layout.js 文件结构]]

![[01-03-layout.js 文件作用与使用#1.2 根布局 (Root Layout)]]

> [!warning] 根布局是必须的
> `app/layout.tsx` 是唯一一个**必须存在**的 layout。它必须包含 `<html>` 和 `<body>` 标签，是整个应用的最外层壳。其他目录的 layout 是可选的。

## 2. 嵌套布局

![[01-03-layout.js 文件作用与使用#1.3 嵌套布局 (Nested Layouts)]]

> [!info] 关联 task-board 项目
> task-board 的结构就是典型的嵌套布局：根 layout 提供导航栏，`/board/layout.tsx` 提供左侧边栏（项目列表），内部的 `page.tsx` 只负责主内容区。切换项目时，导航栏和侧边栏保持不动，只有主内容区更新。

## 3. layout.js 的 Props

![[01-03-layout.js 文件作用与使用#1.4 布局的 Props]]

> [!tip] children 是核心 prop
> layout 的 `children` 就是当前路由段对应的 `page.tsx`（或下级 layout）。你可以把 layout 想成一个"容器"，`children` 是往容器里塞的内容，每次导航只是换了 `children`。

## 4. layout vs template

![[01-03-layout.js 文件作用与使用#4.1 layout.js vs template.js]]

> [!tip] 什么时候用 template
> 99% 的情况用 `layout`。只有当你需要**每次导航都重新挂载组件**时才用 `template`——比如进入/退出动画（需要重新触发 useEffect）、或者每个页面要独立的表单状态。

## 5. 常见问题

![[01-03-layout.js 文件作用与使用#Q1: 布局在导航时会重新渲染吗?]]

![[01-03-layout.js 文件作用与使用#Q8: 布局和 Page 的 Metadata 如何合并?]]

> [!info] Metadata 合并规则
> 子页面的 `metadata` 会覆盖父 layout 的同名字段（如 `title`），但 `openGraph` 等复杂字段会深度合并。可以用 `metadata.title.template` 实现 `"页面标题 | 网站名"` 的模式。
