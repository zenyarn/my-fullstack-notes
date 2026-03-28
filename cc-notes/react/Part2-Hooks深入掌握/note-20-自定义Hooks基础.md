# 自定义 Hooks 基础 — 重点笔记

原始笔记：[[20-自定义Hooks基础]]

> [!note] 主题导语
> 自定义 Hook 就是"把可复用的逻辑抽成函数"。当你发现两个组件里有相同的 useState + useEffect 组合，就可以提取成一个 `useXxx` 函数。它不是什么新概念——就是一个调用了其他 Hook 的普通函数，但有一个规则：**函数名必须以 `use` 开头**。

## 1. 什么是自定义 Hook

![[20-自定义Hooks基础#1.1 什么是自定义Hooks]]

![[20-自定义Hooks基础#1.2 为什么需要自定义Hooks]]

> [!tip] 自定义 Hook 的本质
> 自定义 Hook 不是 React 的特殊功能，而是一种约定。`use` 前缀告诉 React 和 ESLint "这个函数内部用了 Hook"，从而执行 Hook 规则检查。去掉 `use` 前缀，功能一模一样，只是丢了 lint 保护。

## 2. 创建自定义 Hook

![[20-自定义Hooks基础#2.1 简单的自定义Hook]]

![[20-自定义Hooks基础#2.3 返回值设计模式]]

> [!info] 返回值设计
> 简单的 Hook 返回单个值（如 `useWindowWidth` 返回数字）；复杂的 Hook 返回对象（如 `{ data, loading, error }`）。如果返回两个值且顺序固定，也可以返回数组（像 `useState` 一样），方便调用者自由命名。

## 3. 常见自定义 Hook

![[20-自定义Hooks基础#3.1 useLocalStorage]]

![[20-自定义Hooks基础#3.2 useDebounce]]

> [!tip] 关联 task-board 项目
> task-board 的搜索功能如果要加防抖优化，直接用一个 `useDebounce` 就搞定了——输入时不立即触发搜索，等用户停止输入 300ms 后再请求。这比在组件里手写 `setTimeout` 逻辑要干净得多。

## 4. 状态不共享

![[20-自定义Hooks基础#2. 自定义Hook的状态是共享的吗？]]

> [!warning] 每次调用都是独立的状态
> `useWindowWidth()` 被三个组件调用，会创建三份独立的 `width` state。自定义 Hook 共享的是**逻辑**，不是**状态**。如果需要共享状态，要配合 Context 或状态管理库。

## 5. 避免过度抽象

![[20-自定义Hooks基础#3. 避免过度抽象]]

> [!warning] 不是所有逻辑都值得提取
> 只被一个组件用到的逻辑，没必要提取成自定义 Hook。提取的标准是：至少两个地方在用相同的 Hook 组合，或者逻辑复杂到影响组件可读性。
