# 条件类型深入 — 重点笔记

原始笔记：[[01-条件类型深入]]

> [!note] 主题导语
> 条件类型是 TypeScript 类型系统的"if/else"——`T extends U ? X : Y` 表示"如果 T 能赋值给 U，类型就是 X，否则是 Y"。配合 `infer` 关键字，你可以"拆开"函数返回值、Promise 内部类型等，是理解 TS 内置工具类型（如 `ReturnType`、`Parameters`）的基础。

## 1. 基本语法与类型检查

![[01-条件类型深入#基本语法]]

![[01-条件类型深入#类型检查机制]]

> [!tip] extends 不是"继承"，是"可赋值给"
> 条件类型里的 `extends` 含义是"是否兼容"——`string extends string | number` 为 true，因为 string 可以赋值给 `string | number` 类型。把 `extends` 理解为"是子集吗"更准确。

## 2. infer：类型推断

![[01-条件类型深入#类型推断（infer）]]

> [!info] 内置工具类型就是这样实现的
> `ReturnType<T>` 用 `infer R` 推断返回类型，`Parameters<T>` 用 `infer P` 推断参数类型。理解了 `infer`，你就能看懂所有 TS 内置工具类型的源码，也能自己写出类似的类型工具。

## 3. 分布式条件类型

![[01-条件类型深入#联合类型的分布]]

> [!warning] 联合类型会被"拆开"处理
> `ToArray<string | number>` 不是 `(string | number)[]`，而是 `string[] | number[]`——联合类型的每个成员会分别过一遍条件判断，结果再合并。这叫"分布式"行为。要禁止分布，用 `[T] extends [U]` 包一层。

## 4. 实际应用

![[01-条件类型深入#API响应类型生成器]]

> [!tip] 关联 Next.js 开发
> 在 Next.js 项目中，条件类型常用于根据请求方法（GET/POST）推断响应类型，或根据路由参数类型自动推导 `params` 的形状。虽然日常开发中很少手写条件类型，但理解它能帮你读懂框架的类型定义和错误提示。

## 5. 性能与调试

![[01-条件类型深入#避免深度递归]]

![[01-条件类型深入#类型调试工具]]

> [!warning] 递归条件类型要设终止条件
> TS 编译器对递归深度有限制（默认约 50 层）。写递归类型时一定要有 `never` 或 `[]` 等终止条件，否则会报 "Type instantiation is excessively deep" 错误。
