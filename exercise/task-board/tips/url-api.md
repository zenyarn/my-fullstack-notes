# URL 相关 API 汇总

## 1. URLSearchParams（浏览器内置）

专门操作 URL 中 `?` 后面的参数的工具类：

```typescript
// 从字符串创建
const params = new URLSearchParams("search=学习&status=todo")

// 常用方法
params.get("search")              // "学习"（取值，不存在返回 null）
params.set("search", "React")     // 设置/修改参数
params.delete("status")           // 删除参数
params.has("search")              // true（判断是否存在）
params.toString()                 // "search=React"（转回字符串）

// 从现有参数创建新的可修改副本
const newParams = new URLSearchParams(oldParams.toString())
```

类比：就像一个专门管理 URL 参数的 Map。

## 2. useSearchParams（Next.js Hook）

从 `next/navigation` 导入，**只能在 Client Component 中使用**。

读取当前 URL 的搜索参数（只读的 URLSearchParams 对象）：

```tsx
'use client'
import { useSearchParams } from 'next/navigation'

const searchParams = useSearchParams()
searchParams.get("search")      // 读取 ?search=xxx 的值
searchParams.toString()          // 转成字符串，用于创建新的 URLSearchParams
```

## 3. useRouter（Next.js Hook）

从 `next/navigation` 导入，**只能在 Client Component 中使用**。

提供编程式导航能力（在 JS 逻辑中跳转页面）：

```tsx
'use client'
import { useRouter } from 'next/navigation'

const router = useRouter()

router.push("/board?search=React")    // 跳转（加入历史记录，可以后退）
router.replace("/board?search=React") // 跳转（替换当前历史记录，不能后退）
router.back()                          // 后退
router.refresh()                       // 刷新当前页面的服务端数据
```

`push` vs `replace`：搜索场景一般用 `push`，这样用户按后退能回到上一个搜索状态。

## 4. searchParams 在 Server Component 中

在 page.tsx（Server Component）中，`searchParams` 是 props 的一部分：

```tsx
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ search?: string }>
}) {
  const { search } = await searchParams
  // search 可能是 string 或 undefined
}
```

注意：Server Component 中是 `Promise`，需要 `await`；Client Component 中 `useSearchParams()` 直接返回值，不需要 await。

## 5. Link vs useRouter

| | Link | useRouter |
|---|---|---|
| 用法 | JSX 中写 `<Link href="...">` | JS 逻辑中调用 `router.push("...")` |
| 适合场景 | 静态导航（点击跳转） | 动态导航（表单提交后跳转、搜索时更新 URL） |
| 本质 | 渲染为 `<a>` 标签 | 编程式调用 |
