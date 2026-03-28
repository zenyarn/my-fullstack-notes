# layout.js 文件作用与使用 — 重点笔记
学习判定：根据历史记录回顾，这篇已确认学过。

原始笔记：[[01-03-layout.js 文件作用与使用]]

> [!note] 主题导语
> `layout.tsx` 解决的是“哪些 UI 要在多个页面之间长期共享”这个问题。它不仅能复用导航、侧边栏、页脚这些结构，还能在同一层路由切换时保留状态，不必每次都重新挂载。

## 1. 先理解它为什么重要

![[01-03-layout.js 文件作用与使用#什么是 layout.js]]

![[01-03-layout.js 文件作用与使用#layout.js 的核心价值]]

> [!tip] 一个最重要的记忆点
> `page.tsx` 更像“当前页面内容”，`layout.tsx` 更像“包在页面外面的共享骨架”。

## 2. 记住根布局和嵌套布局

![[01-03-layout.js 文件作用与使用#1.2 根布局 (Root Layout)]]

![[01-03-layout.js 文件作用与使用#1.3 嵌套布局 (Nested Layouts)]]

> [!info] 和你当时做题时的对应关系
> 访问 `dashboard/settings` 时，根布局和 `dashboard` 这一层的布局会一起生效，这正是嵌套布局规则在起作用。

## 3. 搞清它和其他特殊文件的边界

![[01-03-layout.js 文件作用与使用#4.1 layout.js vs template.js]]

![[01-03-layout.js 文件作用与使用#4.2 layout.js 与 loading.js]]

![[01-03-layout.js 文件作用与使用#4.3 layout.js 与 error.js]]

> [!warning] 容易混淆的点
> `layout` 强调“共享且持久”，`template` 更偏“每次导航重新创建一份”。
