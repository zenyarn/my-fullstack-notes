# Next.js Server Actions

## 是什么

Server Actions 是运行在**服务端**的函数，可以直接在客户端的表单中调用，不需要手动写 API 路由。

## 核心语法

在文件顶部加 `'use server'`，该文件里的所有 async 函数都变成 Server Action：

```typescript
// src/app/actions/example.ts
'use server'

export async function createItem(formData: FormData) {
  // 这段代码在服务端执行
  const title = formData.get('title') as string
  // ... 保存到数据库
}
```

## 在表单中使用

### 方式一：直接绑定 action（Server Component 里）

```tsx
import { createItem } from '@/app/actions/example'

export default function Page() {
  return (
    <form action={createItem}>
      <input name="title" />
      <button type="submit">提交</button>
    </form>
  )
}
```

### 方式二：在 Client Component 里调用

```tsx
'use client'
import { createItem } from '@/app/actions/example'

export default function Form() {
  const handleSubmit = async (formData: FormData) => {
    await createItem(formData)
  }
  return (
    <form action={handleSubmit}>
      <input name="title" />
      <button type="submit">提交</button>
    </form>
  )
}
```

## FormData 常用方法

```typescript
// formData.get('fieldName') 获取表单字段值（返回 string | null）
const title = formData.get('title') as string
const status = formData.get('status') as string
```

## 提交后刷新页面数据

Server Action 修改数据后，页面上显示的还是旧数据。需要告诉 Next.js "这个路径的数据变了，重新获取"：

```typescript
import { revalidatePath } from 'next/cache'

export async function createItem(formData: FormData) {
  // ... 保存数据
  revalidatePath('/board')  // 通知 /board 页面重新获取数据
}
```

## 提交后跳转页面

```typescript
import { redirect } from 'next/navigation'

export async function createItem(formData: FormData) {
  // ... 保存数据
  revalidatePath('/board')
  redirect('/board')  // 跳转到看板页
}
```
