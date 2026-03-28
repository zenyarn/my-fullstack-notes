# 防抖（Debounce）

## 问题场景

用户在搜索框输入"学习React"，每输一个字都触发搜索：

```
学 → 搜索
学习 → 搜索
学习R → 搜索
学习Re → 搜索
学习Rea → 搜索
学习Reac → 搜索
学习React → 搜索
```

7 次搜索，前 6 次都是浪费。

## 防抖的思路

用户停止输入一段时间（比如 300ms）后才执行搜索。如果在 300ms 内又输入了新字符，就重新计时。

## 实现原理

```
输入"学" → 设定 300ms 后搜索
输入"习" (100ms后) → 取消上次计时，重新设定 300ms
输入"R" (50ms后) → 取消上次计时，重新设定 300ms
... 用户停了 ...
300ms 到了 → 执行搜索"学习React"
```

核心就是 `setTimeout` + `clearTimeout`，和你写秒表时清理 timer 一样的思路。

## 自定义 Hook: useDebounce

```tsx
import { useState, useEffect } from 'react'

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => clearTimeout(timer)  // 清理上一次的 timer
  }, [value, delay])

  return debouncedValue
}
```

## 使用方式

```tsx
const [search, setSearch] = useState('')
const debouncedSearch = useDebounce(search, 300)

// search 每次输入都变
// debouncedSearch 停止输入 300ms 后才变

useEffect(() => {
  // 用 debouncedSearch 做搜索
}, [debouncedSearch])
```
