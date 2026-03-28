# Next.js 全栈知识库学习计划（初版）

## 文档定位

这是一份面向本仓库 Markdown 知识库的学习顺序规划文档。

- 它本质上是在规划“应该按什么顺序学习哪些 MD 文件”
- 初版先展开最基础、最常用的 **207 篇 MD**
- 这 207 篇已经覆盖你目前确认学过的那些关键文件
- 完整版后续再继续把剩余 MD 全部展开进去

## 规划原则

1. **先低频概念，后高阶原理**
2. **越基础、越常用、越早学**
3. **每一级都同时覆盖 JS / TS / React / Next.js**
4. **已经学过的文件不从计划中删除，只在执行时标记为“可复习 / 可快进”**
5. **以真实开发链路来组织**
   - JS 打底
   - TS 补类型能力
   - React 承担客户端开发
   - Next.js 负责全栈落地

## 总体阶段设计

完整版我建议按 **8 级** 来做：

1. **L1 启动与语法地基**
2. **L2 基础编程与组件入门**
3. **L3 组件开发与路由基础**
4. **L4 状态、数据与服务端思维**
5. **L5 全栈应用开发**
6. **L6 工程化与高级 API**
7. **L7 性能、安全与底层原理**
8. **L8 精通、面试与源码深化**

本初版先把 **L1-L4** 展开到具体 MD，合计 **207 篇**。

## 初版覆盖统计

| 级别 | JS | TS | React | Next.js | 小计 |
|------|----|----|-------|---------|------|
| L1 | 19 | 4 | 10 | 8 | 41 |
| L2 | 29 | 7 | 10 | 6 | 52 |
| L3 | 18 | 11 | 12 | 8 | 49 |
| L4 | 22 | 13 | 14 | 16 | 65 |
| 合计 | 88 | 35 | 46 | 38 | 207 |

---

## L1 启动与语法地基

> 目标：先把“读代码、写组件、看懂 Next.js 项目结构”所需的最小地基打牢。

### JS（19 篇）

按文件顺序学习：

- `javascript/01-入门篇：JavaScript 快速起步/第1章 初识JavaScript/1.1 JavaScript 简介/1.1.1` 到 `1.1.4`
- `javascript/01-入门篇：JavaScript 快速起步/第1章 初识JavaScript/1.2 开发环境搭建/1.2.1` 到 `1.2.4`
- `javascript/01-入门篇：JavaScript 快速起步/第1章 初识JavaScript/1.3 JavaScript 代码书写/1.3.1` 到 `1.3.5`
- `javascript/01-入门篇：JavaScript 快速起步/第1章 初识JavaScript/1.4 词法语法与基础概念/1.4.1` 到 `1.4.6`

### TS（4 篇）

- `typescript/01-零基础入门/01-TypeScript简介/01-什么是TypeScript.md`
- `typescript/01-零基础入门/01-TypeScript简介/02-TypeScript与JavaScript对比.md`
- `typescript/01-零基础入门/01-TypeScript简介/03-环境搭建.md`
- `typescript/01-零基础入门/01-TypeScript简介/04-第一个TypeScript程序.md`

### React（10 篇）

按文件顺序学习：

- `react/Part1-React核心基础/01-React简介与特点.md`
- `react/Part1-React核心基础/02-环境搭建(Vite-Next.js).md`
- `react/Part1-React核心基础/03-第一个React应用.md`
- `react/Part1-React核心基础/04-项目结构解析.md`
- `react/Part1-React核心基础/05-JSX语法规则.md`
- `react/Part1-React核心基础/06-JSX表达式与嵌入.md`
- `react/Part1-React核心基础/07-JSX与虚拟DOM关系.md`
- `react/Part1-React核心基础/08-函数组件与类组件.md`
- `react/Part1-React核心基础/09-组件的创建与导出.md`
- `react/Part1-React核心基础/10-组件的导入与使用.md`

### Next.js（8 篇）

按文件顺序学习：

- `nextjs/01-零基础入门篇/第 1 章：预备知识/00-01` 到 `00-08`

### 本级已覆盖的已学文件

- `react/Part1-React核心基础/05-JSX语法规则.md`
- `react/Part1-React核心基础/08-函数组件与类组件.md`

---

## L2 基础编程与组件入门

> 目标：完成最常用 JavaScript 基础语法、TypeScript 基础类型、React 组件传值与状态入门，并开始理解 Next.js 核心概念。

### JS（29 篇）

按文件顺序学习：

- `javascript/01-入门篇：JavaScript 快速起步/第2章 变量与数据类型/2.1.1` 到 `2.3.4`
- `javascript/01-入门篇：JavaScript 快速起步/第3章 运算符与流程控制/3.1.1` 到 `3.3.6`

### TS（7 篇）

按文件顺序学习：

- `typescript/01-零基础入门/02-基础类型/01-基本数据类型.md`
- `typescript/01-零基础入门/02-基础类型/02-数组和元组.md`
- `typescript/01-零基础入门/02-基础类型/03-对象类型.md`
- `typescript/01-零基础入门/02-基础类型/04-函数类型.md`
- `typescript/01-零基础入门/02-基础类型/05-联合类型和交叉类型.md`
- `typescript/01-零基础入门/02-基础类型/06-字面量类型.md`
- `typescript/01-零基础入门/02-基础类型/07-类型断言和类型守卫.md`

### React（10 篇）

按文件顺序学习：

- `react/Part1-React核心基础/11-Props基本用法.md`
- `react/Part1-React核心基础/12-Props类型检查(PropTypes).md`
- `react/Part1-React核心基础/13-Props默认值.md`
- `react/Part1-React核心基础/14-Children-Props.md`
- `react/Part1-React核心基础/15-State概念与使用.md`
- `react/Part1-React核心基础/16-State更新规则.md`
- `react/Part1-React核心基础/17-State的不可变性.md`
- `react/Part1-React核心基础/18-事件绑定基础.md`
- `react/Part1-React核心基础/19-事件对象与参数传递.md`
- `react/Part1-React核心基础/20-合成事件系统.md`

### Next.js（6 篇）

按文件顺序学习：

- `nextjs/01-零基础入门篇/第 2 章：Next.js 核心概述/00-09-Next.js 是什么以及解决了什么问题.md`
- `nextjs/01-零基础入门篇/第 2 章：Next.js 核心概述/00-11-Next.js 核心设计理念.md`
- `nextjs/01-零基础入门篇/第 2 章：Next.js 核心概述/00-12-Next.js 与 React 19.2 的关系.md`
- `nextjs/01-零基础入门篇/第 2 章：Next.js 核心概述/00-13-Next.js 应用生命周期详解.md`
- `nextjs/01-零基础入门篇/第 2 章：Next.js 核心概述/00-14-服务端渲染(SSR)vs 静态生成(SSG).md`
- `nextjs/01-零基础入门篇/第 2 章：Next.js 核心概述/00-15-客户端渲染(CSR)vs 服务端渲染.md`

### 本级已覆盖的已学文件

- `typescript/01-零基础入门/02-基础类型/01-基本数据类型.md`
- `typescript/01-零基础入门/02-基础类型/04-函数类型.md`
- `nextjs/01-零基础入门篇/第 2 章：Next.js 核心概述/00-14-服务端渲染(SSR)vs 静态生成(SSG).md`

---

## L3 组件开发与路由基础

> 目标：掌握函数进阶、TS 结构化建模、React 渲染与表单、Next.js App Router 文件系统。

### JS（18 篇）

按文件顺序学习：

- `javascript/02-基础篇：核心概念深入/第4章 函数/4.1 函数基础/4.1.1` 到 `4.1.5`
- `javascript/02-基础篇：核心概念深入/第4章 函数/4.2 Function 对象/4.2.1` 到 `4.2.3`
- `javascript/02-基础篇：核心概念深入/第4章 函数/4.3 函数进阶/4.3.1` 到 `4.3.6`
- `javascript/02-基础篇：核心概念深入/第4章 函数/4.4 函数式编程基础/4.4.1` 到 `4.4.4`

### TS（11 篇）

按文件顺序学习：

- `typescript/01-零基础入门/03-接口与类型别名/01-接口基础.md`
- `typescript/01-零基础入门/03-接口与类型别名/02-类型别名.md`
- `typescript/01-零基础入门/03-接口与类型别名/03-接口与类型别名高级用法.md`
- `typescript/01-零基础入门/04-类与面向对象/01-类的基础.md`
- `typescript/01-零基础入门/04-类与面向对象/02-继承与多态.md`
- `typescript/01-零基础入门/04-类与面向对象/03-接口的实现.md`
- `typescript/01-零基础入门/04-类与面向对象/04-抽象类与设计模式.md`
- `typescript/01-零基础入门/06-模块与命名空间/01-模块基础.md`
- `typescript/01-零基础入门/06-模块与命名空间/02-CommonJS与AMD模块.md`
- `typescript/01-零基础入门/06-模块与命名空间/03-命名空间与模块.md`
- `typescript/01-零基础入门/06-模块与命名空间/04-动态导入与代码分割.md`

### React（12 篇）

按文件顺序学习：

- `react/Part1-React核心基础/21-if-else条件渲染.md`
- `react/Part1-React核心基础/22-三元运算符渲染.md`
- `react/Part1-React核心基础/23-逻辑与运算符渲染.md`
- `react/Part1-React核心基础/24-map方法渲染列表.md`
- `react/Part1-React核心基础/25-Key的作用与优化.md`
- `react/Part1-React核心基础/26-列表项的增删改.md`
- `react/Part1-React核心基础/27-受控组件详解.md`
- `react/Part1-React核心基础/28-非受控组件详解.md`
- `react/Part1-React核心基础/29-多个表单元素处理.md`
- `react/Part1-React核心基础/30-Todo应用(基础版).md`
- `react/Part1-React核心基础/31-计数器应用.md`
- `react/Part1-React核心基础/32-购物车应用.md`

### Next.js（8 篇）

按文件顺序学习：

- `nextjs/02-核心架构篇/第 4 章：App Router 基础/01-01` 到 `01-08`

### 本级已覆盖的已学文件

- `javascript/02-基础篇：核心概念深入/第4章 函数/4.3 函数进阶/4.3.1 作用域与作用域链.md`
- `javascript/02-基础篇：核心概念深入/第4章 函数/4.3 函数进阶/4.3.2 闭包（Closure）详解.md`
- `react/Part1-React核心基础/21-if-else条件渲染.md`
- `nextjs/02-核心架构篇/第 4 章：App Router 基础/01-02-路由文件系统约定详解.md`
- `nextjs/02-核心架构篇/第 4 章：App Router 基础/01-03-layout.js 文件作用与使用.md`

---

## L4 状态、数据与服务端思维

> 目标：把前端开发真正接到“现代全栈”上，开始系统学习状态、异步、Hooks、Server/Client Component、Next.js 路由与数据获取。

### JS（22 篇）

按文件顺序学习：

- `javascript/02-基础篇：核心概念深入/第5章 对象与数组/5.1 对象（Object）/5.1.1` 到 `5.1.8`
- `javascript/02-基础篇：核心概念深入/第5章 对象与数组/5.2 数组（Array）/5.2.1` 到 `5.2.5`
- `javascript/03-进阶篇：异步编程与高级特性/第7章 异步编程/7.1 JavaScript 执行机制/7.1.1` 到 `7.1.5`
- `javascript/03-进阶篇：异步编程与高级特性/第7章 异步编程/7.2 异步模式演进/7.2.1` 到 `7.2.4`

### TS（13 篇）

按文件顺序学习：

- `typescript/01-零基础入门/05-枚举与字面量/01-枚举基础.md`
- `typescript/01-零基础入门/05-枚举与字面量/02-常量枚举与计算枚举.md`
- `typescript/01-零基础入门/05-枚举与字面量/03-枚举的高级用法.md`
- `typescript/01-零基础入门/05-枚举与字面量/04-字面量类型高级用法.md`
- `typescript/01-零基础入门/07-泛型编程/01-泛型基础.md`
- `typescript/01-零基础入门/07-泛型编程/02-泛型类与泛型约束.md`
- `typescript/01-零基础入门/07-泛型编程/03-泛型工具类型.md`
- `typescript/01-零基础入门/07-泛型编程/04-高级泛型技巧.md`
- `typescript/02-进阶提升/01-高级类型系统/01-条件类型深入.md`
- `typescript/02-进阶提升/01-高级类型系统/02-映射类型进阶.md`
- `typescript/02-进阶提升/01-高级类型系统/03-模板字面量类型.md`
- `typescript/02-进阶提升/01-高级类型系统/04-递归类型与深度操作.md`
- `typescript/02-进阶提升/01-高级类型系统/05-类型体操与挑战.md`

### React（14 篇）

按文件顺序学习：

- `react/Part2-Hooks深入掌握/01-Hooks概述与规则.md`
- `react/Part2-Hooks深入掌握/02-useState基础与进阶.md`
- `react/Part2-Hooks深入掌握/03-useEffect副作用管理.md`
- `react/Part2-Hooks深入掌握/04-useContext全局状态.md`
- `react/Part2-Hooks深入掌握/05-useMemo计算缓存.md`
- `react/Part2-Hooks深入掌握/06-useCallback函数缓存.md`
- `react/Part2-Hooks深入掌握/07-React.memo组件缓存.md`
- `react/Part2-Hooks深入掌握/08-性能优化实战对比.md`
- `react/Part2-Hooks深入掌握/09-useRef-DOM引用.md`
- `react/Part2-Hooks深入掌握/10-useRef保存可变值.md`
- `react/Part2-Hooks深入掌握/11-forwardRef与useImperativeHandle.md`
- `react/Part2-Hooks深入掌握/12-useReducer状态管理.md`
- `react/Part2-Hooks深入掌握/13-useReducer与useState对比.md`
- `react/Part2-Hooks深入掌握/14-useReducer实战案例.md`

### Next.js（16 篇）

按文件顺序学习：

- `nextjs/02-核心架构篇/第 5 章：组件模型基础/01-09` 到 `01-16`
- `nextjs/03-路由系统篇/第 8 章：基础路由/02-01` 到 `02-08`

### 本级已覆盖的已学文件

- `javascript/02-基础篇：核心概念深入/第5章 对象与数组/5.1 对象（Object）/5.1.6 对象解构赋值.md`
- `javascript/02-基础篇：核心概念深入/第5章 对象与数组/5.2 数组（Array）/5.2.3 数组解构赋值.md`
- `javascript/03-进阶篇：异步编程与高级特性/第7章 异步编程/7.2 异步模式演进/7.2.2 Promise.md`
- `javascript/03-进阶篇：异步编程与高级特性/第7章 异步编程/7.2 异步模式演进/7.2.3 async-await.md`
- `typescript/02-进阶提升/01-高级类型系统/01-条件类型深入.md`
- `react/Part2-Hooks深入掌握/09-useRef-DOM引用.md`
- `react/Part2-Hooks深入掌握/10-useRef保存可变值.md`
- `react/Part2-Hooks深入掌握/20-自定义Hooks基础.md`
- `nextjs/02-核心架构篇/第 5 章：组件模型基础/01-09-服务端组件(Server Components)详解.md`
- `nextjs/03-路由系统篇/第 8 章：基础路由/02-01-动态路由参数详解.md`

> 说明
> `20-自定义Hooks基础.md` 实际属于 Part2 的后续部分，执行到 L4 后半段时可以插入为“提前学习项”，因为你已经学过它，而且它和 `useRef / useEffect / useState` 的联系非常紧。

---

## L5-L8（完整版后续展开方向）

初版先不把这些级别展开到逐文件顺序，但完整版会继续覆盖剩余全部 MD，大致方向如下：

### L5 全栈应用开发

- JS：class、继承、ESM、DOM 事件、浏览器 API
- TS：React + TS 集成、工程化、错误处理、最佳实践
- React：Part2 后半段、自定义 Hook 体系、React 19 实用新特性
- Next.js：高级路由、服务端数据获取、缓存 API、客户端数据获取

### L6 工程化与高级 API

- JS：更完整的模块化与浏览器环境知识
- TS：工程化实践、类型编程技巧
- React：状态管理、表单、数据验证、数据获取策略
- Next.js：元数据 API、表单 API、网络边界 API、工具函数 API

### L7 性能、安全与底层原理

- JS：性能优化、设计模式、Web API 深入
- TS：高阶精进、底层原理、类型系统设计模式
- React：并发特性、React 19 深水区、Compiler、Hydration、Hooks 原理
- Next.js：配置与部署、性能优化、安全、核心原理（水合/流式/缓存/路由匹配）

### L8 精通、面试与源码深化

- JS / TS / React / Next.js 的面试篇、附录、最佳实践、源码分析与综合复盘

---

## 执行建议

### 每一级内部的推荐顺序

每一级都按这个节奏跑：

1. JS
2. TS
3. React
4. Next.js
5. 回到 practice / exercise 做练习

这样能保证你不是“只会一个框架”，而是在每一级都同时推进语言、类型、客户端、全栈四条线。

### 对已学内容的处理方式

- 已确认学过的文件：快速复习，可以只看 `codex-notes/` 或抽查原文
- 已建 note 但未确认学过的文件：按计划正常学习
- 没建 note 但确认学过的文件：补建 note，并纳入追踪

### 和当前进度的关系

你当前已经确认学过的内容，主要落在：

- L1：React JSX / 组件基础
- L2：TS 基础类型、Next.js SSR / SSG
- L3：JS 作用域闭包、React 条件渲染、Next.js App Router 基础
- L4：对象解构、异步编程、条件类型、useRef、自定义 Hook、服务端组件、动态路由

也就是说，这份计划不是推倒重来，而是把你已经零散学过的内容重新放回一条更稳定的主线上。

---

## 下一步建议

如果你认可这个初版，下一版我建议继续做两件事：

1. 把 **L5-L8** 也展开到逐文件顺序
2. 给每一级再补一个“建议练习清单”和“建议 notes 产出清单”
