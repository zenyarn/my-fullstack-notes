import Link from 'next/link'

export const metadata = {
  title: '05-nextjs-basics',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh">
      <body style={{ fontFamily: 'sans-serif', margin: 0 }}>
        <nav style={{ padding: '10px 20px', background: '#333', color: '#fff', display: 'flex', gap: 16 }}>
          <Link href="/" style={{ color: '#fff', textDecoration: 'none' }}>首页</Link>
          <Link href="/about" style={{ color: '#fff', textDecoration: 'none' }}>关于</Link>
          <Link href="/posts" style={{ color: '#fff', textDecoration: 'none' }}>文章</Link>
          <Link href="/dashboard" style={{ color: '#fff', textDecoration: 'none' }}>仪表盘</Link>
        </nav>
        <main style={{ padding: 20 }}>{children}</main>
      </body>
    </html>
  )
}
