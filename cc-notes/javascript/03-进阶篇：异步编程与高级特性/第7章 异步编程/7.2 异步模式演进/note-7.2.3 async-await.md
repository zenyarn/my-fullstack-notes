# async/await — 重点笔记

原始笔记：[[7.2.3 async-await]]

> [!note] 主题导语
> async/await 是 Promise 的语法糖——让异步代码写起来和读起来都像同步代码。`async` 标记函数返回 Promise，`await` 暂停执行直到 Promise 有结果。Next.js 的 Server Component 中获取数据就是靠 `await fetch()`，所以这是必须掌握的基础。

## 1. async 函数

![[7.2.3 async-await#基本语法]]

![[7.2.3 async-await#async 函数的返回值]]

> [!tip] async 函数永远返回 Promise
> 即使你 `return 42`，调用者拿到的也是 `Promise<42>`。如果抛出错误，返回的是 rejected Promise。这意味着 async 函数和 Promise 链可以无缝衔接。

## 2. await 表达式

![[7.2.3 async-await#基本用法]]

![[7.2.3 async-await#await 的行为]]

> [!warning] await 只能在 async 函数内使用
> 在普通函数或全局作用域中直接写 `await` 会报语法错误。ES2022 引入了"顶层 await"，但仅限 ES Module 中使用。

## 3. 错误处理

![[7.2.3 async-await#try-catch 方式]]

![[7.2.3 async-await#统一错误处理包装器]]

> [!info] try/catch 就是 Promise 的 .catch()
> `try { await p } catch(e) {}` 等价于 `p.catch(e => {})`。用 try/catch 的好处是可以同时捕获同步和异步错误，写法也更直观。

## 4. 串行 vs 并行

![[7.2.3 async-await#串行执行]]

![[7.2.3 async-await#并行执行]]

![[7.2.3 async-await#常见错误：意外串行]]

> [!warning] 最常见的性能陷阱
> 连续写两个 `await` 会导致串行执行——第二个请求要等第一个完成才发出。如果两者没有依赖关系，应该用 `Promise.all` 并行执行，速度可以快几倍。Next.js 中获取多个独立数据源时尤其要注意。

## 5. 循环中的 async/await

![[7.2.3 async-await#for 循环]]

![[7.2.3 async-await#forEach 的问题]]

> [!warning] forEach 不等 await
> `array.forEach(async (item) => { await ... })` 不会按顺序执行——forEach 不关心回调是不是 async，它会立即调用所有回调。要串行处理用 `for...of`，要并行处理用 `Promise.all` + `map`。
