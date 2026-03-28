# fetch API 在 Next.js 16 中的扩展 — 重点笔记
学习判定：根据历史记录回顾，这篇实际上还不能确认学过，当前按未学处理。

原始笔记：[[03-01-fetch API 在 Next.js 16 中的扩展]]

> [!note] 主题导语
> 浏览器里的 `fetch()` 你已经不陌生了，但到了 Next.js 服务端环境，同样的 `fetch` 会额外拥有缓存控制、请求去重和重新验证这些能力。简单说：**API 没变，运行环境变了，能力也跟着升级了。**

## 1. 先搞清楚它扩展了什么

![[03-01-fetch API 在 Next.js 16 中的扩展#1.1 核心价值]]

![[03-01-fetch API 在 Next.js 16 中的扩展#1.2 ⚠️ Next.js 16 重大变更]]

> [!warning] 和旧印象不同
> Next.js 16 里服务端 `fetch` 的默认缓存行为和早期版本不同，读资料时一定要注意版本语境。

## 2. 这套能力背后的工作方式

![[03-01-fetch API 在 Next.js 16 中的扩展#2.1 工作机制]]

![[03-01-fetch API 在 Next.js 16 中的扩展#2.2 请求去重机制]]

![[03-01-fetch API 在 Next.js 16 中的扩展#2.3 缓存层级]]

> [!tip] 一个很实用的认知
> 在同一次服务端渲染里，多个组件请求同一个资源时，Next.js 会主动帮你做去重，这正是 Server Components 能自然分散数据获取逻辑的原因之一。

## 3. 什么时候该用哪种缓存策略

![[03-01-fetch API 在 Next.js 16 中的扩展#3.1 典型应用案例]]

![[03-01-fetch API 在 Next.js 16 中的扩展#3.2 场景限制]]

> [!tip] 实战口诀
> 静态内容优先 `force-cache`，实时数据优先 `no-store`，需要周期更新就考虑 `revalidate`。

## 4. 最常用的配置项

![[03-01-fetch API 在 Next.js 16 中的扩展#4.1 核心函数签名]]

![[03-01-fetch API 在 Next.js 16 中的扩展#cache 参数]]

![[03-01-fetch API 在 Next.js 16 中的扩展#next.revalidate 参数]]

![[03-01-fetch API 在 Next.js 16 中的扩展#next.tags 参数]]

![[03-01-fetch API 在 Next.js 16 中的扩展#4.3 配置选项组合]]

> [!info] 和 Server Actions 的联系
> `tags` 配合 `revalidateTag()` 可以做更细粒度的缓存失效；而像 `task-board` 这种按页面整体刷新数据的场景，更像 `revalidatePath()` 的思路。

## 5. 往进阶里走一步

![[03-01-fetch API 在 Next.js 16 中的扩展#5.2 进阶用法]]
