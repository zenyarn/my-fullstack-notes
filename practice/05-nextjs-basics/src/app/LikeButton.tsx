// TODO(human): 实现 LikeButton 客户端组件
// 要求：
// 1. 文件开头声明为客户端组件
// 2. 用 useState 管理点赞数
// 3. 点击按钮时点赞数 +1
// 4. 显示"👍 点赞 (N)"

'use client'

import { useState } from "react"

export default function LikeButton() {
  const [countLike, setCountLike] = useState(0)

  const handleClick = () => {
    setCountLike(prev => prev + 1)
  }

  return (
    <div>
      <p>点赞数：{countLike}</p>
      <button onClick={handleClick}>👍🏻 点赞</button>
    </div>
  )
}
