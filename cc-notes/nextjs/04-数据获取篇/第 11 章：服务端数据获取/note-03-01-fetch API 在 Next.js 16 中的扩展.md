# fetch API 在 Next.js 16 中的扩展 — 重点笔记

原始笔记：[[03-01-fetch API 在 Next.js 16 中的扩展]]

> [!note] 主题导语
> 浏览器里用 `fetch()` 发请求你已经很熟了。Next.js 在服务端对 `fetch` 做了"魔改"——同样的 `fetch()` 调用，在 Server Component 里会自动获得缓存控制、请求去重等超能力。简单说就是：**同一个 API，服务端比客户端多了一套缓存系统**。这篇笔记讲的就是这套系统怎么用。

## 1. 概述

![[03-01-fetch API 在 Next.js 16 中的扩展#1.1 核心价值]]

![[03-01-fetch API 在 Next.js 16 中的扩展#1.2 ⚠️ Next.js 16 重大变更]]

> [!warning] 关联 task-board 项目
> 在 task-board 项目中我们用 `getTasks()` 直接读文件，没有用 fetch。但如果改为从 API 获取数据，Next.js 16 默认每次都会重新请求（`no-store`），需要手动加 `cache: 'force-cache'` 才会缓存。

## 2. 核心原理

![[03-01-fetch API 在 Next.js 16 中的扩展#2.1 工作机制]]

![[03-01-fetch API 在 Next.js 16 中的扩展#2.2 请求去重机制]]

> [!tip] 请求去重是自动的
> 你可以在多个 Server Component 中放心地 `fetch` 同一个 URL，不用担心重复请求——Next.js 会在一次渲染中合并它们。这和 React 的"组件各自获取数据"的设计理念一致。

![[03-01-fetch API 在 Next.js 16 中的扩展#2.3 缓存层级]]

## 3. 适用场景

![[03-01-fetch API 在 Next.js 16 中的扩展#3.1 典型应用案例]]

> [!tip] 缓存策略选择口诀
> 静态内容用 `force-cache`，实时数据用 `no-store`，定期更新用 `revalidate`。大部分场景用这三个就够了。

![[03-01-fetch API 在 Next.js 16 中的扩展#3.2 场景限制]]

> [!warning] fetch 扩展只在 Server Component 中生效
> Client Component 里的 fetch 就是浏览器原生 fetch，`next: { revalidate }` 等选项会被忽略。这也是为什么 Next.js 鼓励在 Server Component 中获取数据，然后通过 props 传给 Client Component。

## 4. API 配置

![[03-01-fetch API 在 Next.js 16 中的扩展#4.1 核心函数签名]]

![[03-01-fetch API 在 Next.js 16 中的扩展#cache 参数]]

![[03-01-fetch API 在 Next.js 16 中的扩展#next.revalidate 参数]]

![[03-01-fetch API 在 Next.js 16 中的扩展#next.tags 参数]]

> [!info] revalidateTag vs revalidatePath
> `tags` 配合 `revalidateTag()` 是 Next.js 实现"按需缓存失效"的核心手段。在 task-board 项目中我们用的是 `revalidatePath()`（按路径失效），而 `revalidateTag()` 更精细——可以只失效某类数据的缓存，而不影响整个页面。

![[03-01-fetch API 在 Next.js 16 中的扩展#4.3 配置选项组合]]

## 5. 进阶用法

![[03-01-fetch API 在 Next.js 16 中的扩展#5.2 进阶用法]]
