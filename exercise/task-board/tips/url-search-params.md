# Next.js 中的 URL 搜索参数

## 是什么

URL 中 `?` 后面的部分就是搜索参数（query string）：

```
/board?search=学习&status=todo
         ↑              ↑
    search=学习     status=todo
```

## 为什么用 URL 参数管理搜索/筛选状态

- 刷新页面后搜索条件不丢失
- 可以分享带搜索条件的链接
- Server Component 可以直接读取，不需要 Client Component 传数据

## Server Component 中读取

page.tsx 的 props 中有 `searchParams`：

```tsx
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; status?: string }>
}) {
  const { search, status } = await searchParams
  // search 可能是 string 或 undefined
}
```

## Client Component 中修改 URL 参数

```tsx
'use client'
import { useRouter, useSearchParams } from 'next/navigation'

export default function SearchBar() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const handleChange = (value: string) => {
    // 创建新的 URLSearchParams
    const params = new URLSearchParams(searchParams.toString())

    if (value) {
      params.set('search', value)    // 设置参数
    } else {
      params.delete('search')        // 值为空时删除参数
    }

    // 用 router.push 更新 URL（不刷新页面）
    router.push(`/board?${params.toString()}`)
  }

  return <input onChange={(e) => handleChange(e.target.value)} />
}
```

## useRouter 和 useSearchParams

- `useRouter()` — 提供 `push`、`replace` 等导航方法
- `useSearchParams()` — 读取当前 URL 的搜索参数（只读）
- 两者都是 Client Component 专用的 Hook
