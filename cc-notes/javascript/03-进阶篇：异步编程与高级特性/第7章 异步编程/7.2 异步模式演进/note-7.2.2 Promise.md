# Promise — 重点笔记

原始笔记：[[7.2.2 Promise]]

> [!note] 主题导语
> Promise 是 JS 处理异步操作的核心对象——你可以把它理解为一张"欠条"：现在还没有结果，但承诺将来会给你一个成功值或失败原因。有了 Promise，就不用把回调函数一层套一层（回调地狱），代码变得像同步一样可读。

## 1. Promise 基础

![[7.2.2 Promise#创建 Promise]]

![[7.2.2 Promise#Promise 的三种状态]]

> [!warning] 状态一旦改变就不可逆
> `pending → fulfilled` 或 `pending → rejected`，只能转换一次。第二次调用 `resolve()` 或 `reject()` 会被静默忽略。这保证了 Promise 的结果是确定的。

## 2. 执行顺序

![[7.2.2 Promise#Promise 的生命周期]]

> [!tip] 面试高频：Promise 构造函数是同步执行的
> `new Promise(executor)` 中的 `executor` 函数**立即同步执行**，只有 `.then()` 的回调才是异步的（微任务）。理解这个对事件循环输出顺序题至关重要。

## 3. 链式调用

![[7.2.2 Promise#链式调用原理]]

![[7.2.2 Promise#错误处理最佳实践]]

> [!info] then 返回新 Promise
> 每次 `.then()` 都返回一个**新的** Promise，不是原来的。这就是链式调用能工作的原因——每一步的返回值会成为下一步的输入。

## 4. 静态方法

![[7.2.2 Promise#Promise.all]]

![[7.2.2 Promise#Promise.allSettled]]

> [!tip] all vs allSettled
> `Promise.all` 一个失败全部失败，适合"全部成功才有意义"的场景。`Promise.allSettled` 等所有都结束再给结果（不管成功失败），适合"尽量多拿数据"的场景。Next.js 中并行获取多个 API 数据时两者都很常用。

## 5. 实际应用

![[7.2.2 Promise#封装异步操作]]

![[7.2.2 Promise#重试机制]]

> [!info] 关联 Next.js fetch
> Next.js 的 `fetch()` 返回的就是 Promise。在 Server Component 中 `const data = await fetch(url)` 就是 Promise + async/await 的组合——下一篇笔记会详细讲 async/await 如何简化 Promise 的写法。
