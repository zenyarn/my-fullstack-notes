# async/await — 重点笔记
学习判定：根据历史记录回顾，这篇已确认学过。

原始笔记：[[7.2.3 async-await]]

> [!note] 主题导语
> `async/await` 让异步代码看起来像同步代码，但它并没有把异步变没。你可以把它理解成：用更线性的写法去驱动 Promise，让“先等谁、怎么处理错误、哪些能并发”变得更清楚。

## 1. 先搞懂两个关键字

![[7.2.3 async-await#async 函数]]

![[7.2.3 async-await#await 表达式]]

> [!tip] 最核心的一句
> `async` 负责把函数变成返回 Promise 的函数，`await` 负责在这个函数内部“暂停”并等待 Promise 结果。

## 2. 错误怎么接最稳

![[7.2.3 async-await#错误处理]]

![[7.2.3 async-await#高级错误处理模式]]

> [!warning] 常见误区
> `await` 不是自动吞错，Promise reject 之后如果你不接，就只是把错误换了个地方爆出来。

## 3. 真正影响性能的地方

![[7.2.3 async-await#并行执行 vs 串行执行]]

![[7.2.3 async-await#循环中的 async/await]]

![[7.2.3 async-await#并发控制模式]]

> [!warning] 高频性能坑
> 很多“代码能跑但很慢”的异步逻辑，本质上是本来能并发，却被你一行行 `await` 成了串行。

## 4. 现代 JS 里的扩展能力

![[7.2.3 async-await#顶层 await（ES2022）]]

![[7.2.3 async-await#实际应用示例]]

> [!info] 和 Next.js 的联系
> Next.js 的 Server Component、路由处理器、Server Action 里大量直接写 `await`，理解这里之后，你会更容易读懂服务端数据获取代码。

## 5. 收尾判断

![[7.2.3 async-await#适用场景]]

![[7.2.3 async-await#注意事项]]
