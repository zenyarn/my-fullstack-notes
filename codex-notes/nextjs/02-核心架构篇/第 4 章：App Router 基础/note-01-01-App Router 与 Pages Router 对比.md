# App Router 与 Pages Router 对比 — 重点笔记
学习判定：根据历史记录回顾，这篇实际上还不能确认学过，当前按未学处理。

原始笔记：[[01-01-App Router 与 Pages Router 对比]]

> [!note] 主题导语
> 这篇的重点不是记两个 Router 的历史，而是搞清楚：为什么 Next.js 的主流思路已经转向 App Router。它把路由、布局、数据获取、Server Components 和流式渲染串成了一整套新模型。

## 1. 为什么会从 Pages Router 走到 App Router

![[01-01-App Router 与 Pages Router 对比#1. 概述 (Overview)]]

## 2. 真正影响开发体验的差异

![[01-01-App Router 与 Pages Router 对比#2. 核心架构对比]]

> [!tip] 最值得看清的三项
> 路由定义、数据获取、布局系统，这三块几乎决定了你写项目时的整体思路。

## 3. App Router 为什么更像“现代架构”

![[01-01-App Router 与 Pages Router 对比#3. 高级特性对比]]

> [!info] 这里的关键
> 并行路由、拦截路由、路由组、Server Actions、流式渲染，这些能力一起构成了 App Router 的差异化价值。

## 4. 怎么迁移、怎么选

![[01-01-App Router 与 Pages Router 对比#4. 迁移指南]]

![[01-01-App Router 与 Pages Router 对比#5. 适用场景]]

![[01-01-App Router 与 Pages Router 对比#6. 注意事项]]
