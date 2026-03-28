# Fullstack TypeScript 学习汇总

这份文档汇总了当前保留的 TypeScript 核心学习材料，目标不是覆盖全部 TS 知识，而是聚焦你在 React / Next.js 全栈开发里最常反复用到的部分。

## 保留范围

### 1. 基础类型与类型注解

- 原始笔记：[01-基本数据类型.md](/Users/mfyx/alzy/notes/fullstack-study/typescript/01-零基础入门/02-基础类型/01-基本数据类型.md)
- 原始笔记：[04-函数类型.md](/Users/mfyx/alzy/notes/fullstack-study/typescript/01-零基础入门/02-基础类型/04-函数类型.md)

你在这里要重点掌握：

- `number`、`string`、`boolean`、`null`、`undefined`、`void`、`never`、`any` 的语义边界
- 类型注解和类型推断什么时候该写，什么时候可以省
- 函数参数、返回值、可选参数、默认参数、剩余参数的类型写法
- 函数类型表达式、高阶函数类型和函数重载

这些内容直接决定你后面写：

- 组件 props 类型
- 回调函数类型
- 表单处理函数
- 数据转换函数
- API 工具函数

### 2. 接口与类型别名

- 原始笔记：[01-接口基础.md](/Users/mfyx/alzy/notes/fullstack-study/typescript/01-零基础入门/03-接口与类型别名/01-接口基础.md)
- 原始笔记：[02-类型别名.md](/Users/mfyx/alzy/notes/fullstack-study/typescript/01-零基础入门/03-接口与类型别名/02-类型别名.md)

你在这里要重点掌握：

- `interface` 用来描述对象结构、函数结构和可扩展的契约
- `type` 用来给联合类型、交叉类型、函数类型和复杂组合类型命名
- 可选属性、只读属性、接口继承、函数接口、索引签名
- 接口和类型别名怎么选，而不是死记“谁更高级”

这些内容直接决定你后面怎么定义：

- `Task`、`User`、`FormData` 这类业务对象
- 组件 props、hook 返回值
- API 返回值
- 状态机、联合类型、主题枚举类的字面量约束

### 3. 泛型编程

- 原始笔记：[01-泛型基础.md](/Users/mfyx/alzy/notes/fullstack-study/typescript/01-零基础入门/07-泛型编程/01-泛型基础.md)

你在这里要重点掌握：

- 泛型的核心价值：既保留灵活性，又保留类型安全
- 泛型函数如何让“同一套逻辑适配多种数据”
- 泛型接口如何抽象列表、响应、分页、表单、状态容器
- 类型推断为什么能让泛型“用起来不像泛型”

这些内容直接决定你后面能不能舒服地写：

- 通用工具函数
- 通用 hooks
- `ApiResponse<T>`、`Paginated<T>` 这类响应模型
- 表格、列表、表单等可复用组件

## 最推荐的阅读顺序

1. [01-基本数据类型.md](/Users/mfyx/alzy/notes/fullstack-study/typescript/01-零基础入门/02-基础类型/01-基本数据类型.md)
2. [04-函数类型.md](/Users/mfyx/alzy/notes/fullstack-study/typescript/01-零基础入门/02-基础类型/04-函数类型.md)
3. [01-接口基础.md](/Users/mfyx/alzy/notes/fullstack-study/typescript/01-零基础入门/03-接口与类型别名/01-接口基础.md)
4. [02-类型别名.md](/Users/mfyx/alzy/notes/fullstack-study/typescript/01-零基础入门/03-接口与类型别名/02-类型别名.md)
5. [01-泛型基础.md](/Users/mfyx/alzy/notes/fullstack-study/typescript/01-零基础入门/07-泛型编程/01-泛型基础.md)

## 学习主线

你可以把这 5 篇连成一条主线来理解：

1. 基本数据类型：变量和函数到底装的是什么
2. 函数类型：一段逻辑接收什么、返回什么
3. 接口：一个对象长什么样
4. 类型别名：给复杂类型起名字，并组合出更强的表达力
5. 泛型：让同一套逻辑安全地适配多种类型

## 对应重点笔记

- [note-01-基本数据类型.md](/Users/mfyx/alzy/notes/fullstack-study/codex-notes/typescript/01-零基础入门/02-基础类型/note-01-基本数据类型.md)
- [note-04-函数类型.md](/Users/mfyx/alzy/notes/fullstack-study/codex-notes/typescript/01-零基础入门/02-基础类型/note-04-函数类型.md)
- [note-01-接口基础.md](/Users/mfyx/alzy/notes/fullstack-study/codex-notes/typescript/01-零基础入门/03-接口与类型别名/note-01-接口基础.md)
- [note-02-类型别名.md](/Users/mfyx/alzy/notes/fullstack-study/codex-notes/typescript/01-零基础入门/03-接口与类型别名/note-02-类型别名.md)
- [note-01-泛型基础.md](/Users/mfyx/alzy/notes/fullstack-study/codex-notes/typescript/01-零基础入门/07-泛型编程/note-01-泛型基础.md)

## 这一阶段先不展开的内容

- 模块系统
- 高级类型（条件类型、映射类型）
- React + TS 集成专项
- 类与面向对象
- 装饰器、编译器原理、源码分析

这些不是不重要，而是当前阶段先让主干变扎实，再往外扩展会更顺。
