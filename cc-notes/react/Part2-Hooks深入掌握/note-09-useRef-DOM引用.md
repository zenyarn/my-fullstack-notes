# useRef-DOM引用 — 重点笔记

原始笔记：[[09-useRef-DOM引用]]

> [!note] 主题导语
> `useRef` 的第一个用途是**直接操作 DOM 元素**——获取输入框焦点、滚动到某个位置、测量元素尺寸等。你把 ref 绑到 JSX 元素上，React 渲染后 `ref.current` 就指向真实的 DOM 节点，就像原生 JS 的 `document.getElementById`，但更安全、更 React。

## 1. useRef 基础

![[09-useRef-DOM引用#1.1 什么是useRef]]

![[09-useRef-DOM引用#1.2 useRef vs createRef]]

> [!tip] useRef 只创建一次，createRef 每次渲染都创建
> `useRef` 在整个组件生命周期中返回同一个对象引用，而 `createRef` 每次渲染都返回新的 ref。函数组件中永远用 `useRef`，`createRef` 是类组件时代的产物。

## 2. 访问 DOM 元素

![[09-useRef-DOM引用#2.1 访问单个元素]]

![[09-useRef-DOM引用#2.3 动态列表的ref]]

> [!warning] ref 的赋值时机
> `ref.current` 在 DOM 挂载后才有值。在组件首次渲染期间（return 之前），`ref.current` 还是 `null`。如果需要在挂载后操作 DOM，应该在 `useEffect` 中访问 ref。

## 3. 常见 DOM 操作

![[09-useRef-DOM引用#3.1 聚焦控制]]

![[09-useRef-DOM引用#3.3 元素测量]]

> [!info] 关联 task-board 项目
> task-board 中的搜索栏如果想实现"页面加载后自动聚焦"，就可以用 `useRef` + `useEffect`：ref 绑到 input，useEffect 里调 `ref.current.focus()`。

## 4. React 19 增强

![[09-useRef-DOM引用#7.1 ref作为prop]]

![[09-useRef-DOM引用#7.2 ref清理函数]]

> [!tip] React 19 不再需要 forwardRef
> 以前子组件要接收 ref 必须用 `forwardRef` 包裹，React 19 允许直接把 ref 作为普通 prop 传递。同时新增了 ref 清理函数（类似 useEffect 的清理），用于在组件卸载时做善后工作。
