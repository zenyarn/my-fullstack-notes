# Promise — 重点笔记
学习判定：根据历史记录回顾，这篇已确认学过。

原始笔记：[[7.2.2 Promise]]

> [!note] 主题导语
> Promise 可以理解成“未来会拿到结果的一张凭证”。它最大的价值，不是让异步代码更高级，而是把“成功、失败、后续处理”都纳入统一模型，让回调地狱变成可组合的流程。

## 1. Promise 的基础模型

![[7.2.2 Promise#Promise 基础]]

> [!tip] 先记三件事
> Promise 有状态、状态只会变化一次、拿结果主要靠 `then` / `catch` / `finally`。

## 2. 结果怎么接，错误怎么接

![[7.2.2 Promise#then、catch、finally]]

![[7.2.2 Promise#Promise 链式调用]]

> [!warning] 链式调用的关键
> `then` 里返回什么，会直接决定下一个 `then` 收到什么。很多异步 bug 都是这里的返回值没想清楚。

## 3. 静态方法解决什么问题

![[7.2.2 Promise#Promise 静态方法]]

> [!tip] 先分场景再记 API
> 全部成功看 `all`，谁先完成看 `race`，都要结果看 `allSettled`，只要一个成功看 `any`。

## 4. 工程里真正常用的部分

![[7.2.2 Promise#错误处理]]

![[7.2.2 Promise#Promise 实际应用]]

> [!info] 和 async/await 的关系
> `async/await` 只是 Promise 的更顺手写法，不是另一套异步体系。底层思维还是 Promise。

## 5. 收尾判断

![[7.2.2 Promise#适用场景]]

![[7.2.2 Promise#注意事项]]
