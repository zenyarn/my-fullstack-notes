// TODO(human): 实现文章详情页（动态路由 + Server Component）
// 要求：
// 1. 从 params 中获取文章 id
// 2. 用 getPost(id) 获取文章数据
// 3. 如果文章不存在，显示"文章不存在"
// 4. 如果存在，显示标题和内容

// import { useEffect } from "react";

// 模拟数据库查询
async function getPost(id: string) {
  const posts: Record<string, { title: string; content: string }> = {
    '1': { title: '学习 JavaScript', content: 'JavaScript 是前端开发的基石，掌握闭包、原型链、异步编程是关键。' },
    '2': { title: '学习 React', content: 'React 通过组件化和 Hooks 让 UI 开发变得声明式和可组合。' },
    '3': { title: '学习 Next.js', content: 'Next.js 在 React 基础上提供了 SSR、SSG、文件路由等全栈能力。' },
  }
  return posts[id] || null
}

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const post = await getPost(id)

  // useEffect(() => {
    // try {
    //   const post = await getPost(id)
    // } catch(err) {
    //   console.error(err)
    // }
  // }, [])

  return (
    <div>
      {post ? (
        <>
          <h1>{post.title}</h1>
          <p>{post.content}</p>
        </>
       ) : (
        <p>文章不存在</p>
      )}
    </div>
  )
}
