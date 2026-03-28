/**
 * 练习 05：Next.js 基础 — Server Component vs Client Component
 *
 * 启动：cd practice/05-nextjs-basics && pnpm dev
 * 打开 http://localhost:3000
 */

// ============================================
// 这个文件是 Server Component（默认）
// ============================================

// 模拟从数据库获取数据（只能在服务端运行！）
async function getUsers() {
  // 在真实项目中这里会是 db.query() 或 fetch() 到后端 API
  return [
    { id: 1, name: '小明', role: '前端开发' },
    { id: 2, name: '小红', role: '后端开发' },
    { id: 3, name: '小蓝', role: '全栈开发' },
  ]
}

// 服务端组件：直接 async + await 获取数据，不需要 useEffect
export default async function Home() {
  const users = await getUsers()

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h1>团队成员</h1>
      <p style={{ color: '#666' }}>
        ↑ 这个标题由 Server Component 渲染（查看页面源码，内容直接在 HTML 里）
      </p>

      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name} — {user.role}</li>
        ))}
      </ul>

      <hr style={{ margin: '20px 0' }} />

      <h2>互动区域</h2>
      <p style={{ color: '#666' }}>
        ↓ 下面的计数器是 Client Component（需要 useState，必须在客户端运行）
      </p>

      <LikeButton />
    </div>
  )
}

// ============================================
// 引入 Client Component
// ============================================
import LikeButton from './LikeButton'
