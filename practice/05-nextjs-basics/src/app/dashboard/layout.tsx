// TODO(human): 实现 Dashboard 的嵌套 Layout
// 要求：
// 1. 左侧显示导航栏，包含两个链接："仪表盘首页"(/dashboard) 和 "设置"(/dashboard/settings)
// 2. 右侧显示 children（子页面内容）
// 3. 用 Next.js 的 Link 组件实现导航（import Link from 'next/link'）
// 提示：用简单的 inline style 实现左右布局（display: flex）

import Link from "next/link";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex' }}>
      <div>
        <Link href={"/dashboard"}>仪表盘</Link>
        <Link href={"/dashboard/settings"}>设置</Link>
      </div>
      <div>
        {children}
      </div>
    </div>
  )
}
