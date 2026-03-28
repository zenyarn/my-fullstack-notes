# if-else 条件渲染 — 重点笔记

原始笔记：[[21-if-else条件渲染]]

> [!note] 主题导语
> 条件渲染就是"根据条件决定显示什么"——登录了显示用户信息，没登录显示登录按钮。React 中没有 `v-if` 这种模板指令，条件渲染完全用 JavaScript 的 `if`、三元、`&&` 等原生语法实现。

## 1. 条件渲染基础

![[21-if-else条件渲染#1.1 什么是条件渲染]]

![[21-if-else条件渲染#1.3 if语句在JSX中的使用限制]]

> [!warning] JSX 里不能直接写 if 语句
> JSX 的 `{}` 里只能放**表达式**（有返回值），不能放**语句**（if/for/switch）。所以在 JSX 内部只能用三元运算符 `? :` 或逻辑与 `&&`，完整的 if/else 要写在 return 之前。

## 2. Early Return 模式

![[21-if-else条件渲染#2.1 Early Return模式]]

![[21-if-else条件渲染#2.2 Loading、Error、Empty状态]]

> [!tip] Early Return 是最实用的条件渲染模式
> 先处理异常情况（loading、error、空数据），提前 `return`，最后写正常逻辑。代码扁平、易读，避免了层层嵌套的 if/else。在 task-board 项目的详情页中就用了这种模式：先判断任务是否存在，不存在就 `notFound()`。

## 3. 多条件渲染

![[21-if-else条件渲染#3.3 对象映射模式]]

> [!info] 对象映射替代 switch
> 当条件多于 3 个时，与其写一长串 `if-else if`，不如用对象映射：`const views = { admin: <Admin />, user: <User /> }`，然后 `views[role]` 直接取。代码更短，扩展也方便。

## 4. Server Components 中的条件渲染

![[21-if-else条件渲染#7.1 Server Components条件渲染]]

> [!tip] 关联 Next.js
> 在 Next.js 的 Server Component 中，条件渲染可以依赖数据库查询、认证状态等服务端数据，无需 `useEffect` + `useState` 的客户端加载流程。这是 Server Component 的一大优势——数据获取和渲染在同一个地方完成。

## 5. 最佳实践

![[21-if-else条件渲染#9.1 条件渲染清单]]
