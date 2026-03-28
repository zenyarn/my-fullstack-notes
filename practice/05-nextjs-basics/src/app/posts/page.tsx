import Link from 'next/link'

// 模拟文章数据（Server Component 可以直接读取）
const posts = [
  { id: 1, title: '学习 JavaScript', summary: 'JS 核心基础知识' },
  { id: 2, title: '学习 React', summary: 'React Hooks 与组件模式' },
  { id: 3, title: '学习 Next.js', summary: 'SSR、SSG 与 App Router' },
]

export default function PostsPage() {
  return (
    <div>
      <h1>文章列表</h1>
      <ul>
        {posts.map(post => (
          <li key={post.id} style={{ marginBottom: 12 }}>
            <Link href={`/posts/${post.id}`} style={{ fontSize: 18 }}>{post.title}</Link>
            <p style={{ color: '#666', margin: '4px 0' }}>{post.summary}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
