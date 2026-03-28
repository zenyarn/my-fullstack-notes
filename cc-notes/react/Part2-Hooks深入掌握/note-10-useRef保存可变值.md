# useRef 保存可变值 — 重点笔记

原始笔记：[[10-useRef保存可变值]]

> [!note] 主题导语
> `useRef` 的第二个用途是当**不触发渲染的"变量容器"**。修改 `ref.current` 不会导致组件重新渲染，这让它非常适合保存定时器 ID、上一次的值、渲染计数等"幕后数据"。记住核心区别：**需要显示在界面上的用 `useState`，不需要显示的用 `useRef`**。

## 1. useRef 的双重用途

![[10-useRef保存可变值#1.1 useRef的双重用途]]

## 2. useRef vs useState

![[10-useRef保存可变值#1.2 useRef vs useState深入对比]]

> [!warning] ref 变了界面不会更新
> `ref.current++` 值确实变了，但界面上的数字不会变——因为 React 不知道 ref 变了，不会重新渲染。如果你的数据需要反映在 UI 上，必须用 `useState`。

## 3. 保存前一次的值

![[10-useRef保存可变值#2.1 usePrevious Hook实现]]

> [!tip] usePrevious 是经典的自定义 Hook
> 利用 useRef + useEffect，在每次渲染后把当前值存入 ref，下次渲染时 ref 里就是"上一次的值"。这个模式在动画、比较变化、撤销操作等场景非常常用。

## 4. 定时器管理

![[10-useRef保存可变值#3.1 保存定时器ID]]

> [!warning] 不用 ref 保存定时器 ID 的后果
> 如果用 `let timerId` 保存，每次渲染都会创建新的局部变量，清理时拿不到正确的 ID，导致定时器泄漏。useRef 在整个组件生命周期中保持同一个引用，清理时一定能拿到正确的 timer ID。

## 5. 避免闭包陷阱

![[10-useRef保存可变值#4.1 闭包问题深入分析]]

> [!info] 关联 JS 闭包知识
> 还记得 JS 闭包笔记中 `var` + `for` + `setTimeout` 的经典陷阱吗？React 中也有类似问题：`useEffect` 或事件回调中的 state 值可能是"过时"的快照。用 ref 保存最新值可以绕过这个问题——因为 ref 是可变的引用，不受闭包捕获的影响。

## 6. 什么时候用 useRef

![[10-useRef保存可变值#1.4 何时使用useRef]]
