# Tailwind CSS 基础

## 核心思路

传统 CSS：先起类名，再写样式。
Tailwind：直接在 HTML/JSX 的 `className` 上写预定义的工具类，不需要自己写 CSS。

```tsx
// 传统 CSS
<div className="card">  →  .card { padding: 16px; background: white; border-radius: 8px; }

// Tailwind
<div className="p-4 bg-white rounded-lg">
```

## 常用工具类速查

### 间距（Spacing）
- `p-4` → padding: 16px（数字 × 4px）
- `px-4` → padding-left + padding-right: 16px
- `py-2` → padding-top + padding-bottom: 8px
- `m-4` → margin: 16px
- `mx-auto` → margin-left + margin-right: auto（水平居中）
- `mb-2` → margin-bottom: 8px
- `space-x-4` → 子元素之间的水平间距 16px（加在父容器上）

### 文字（Typography）
- `text-sm` → 14px
- `text-base` → 16px
- `text-lg` → 18px
- `text-xl` → 20px
- `text-2xl` → 24px
- `font-bold` → font-weight: bold
- `font-semibold` → font-weight: 600
- `text-gray-500` → 灰色文字
- `text-white` → 白色文字

### 颜色（Colors）
- `bg-white` → 白色背景
- `bg-gray-100` → 浅灰背景
- `bg-blue-500` → 蓝色背景
- `text-red-500` → 红色文字
- 数字越大颜色越深：100(很浅) → 500(中等) → 900(很深)

### 布局（Layout）
- `flex` → display: flex
- `flex-col` → flex-direction: column
- `items-center` → align-items: center
- `justify-between` → justify-content: space-between
- `gap-4` → 子元素间距 16px（比 space-x 更通用）
- `w-full` → width: 100%
- `w-64` → width: 256px
- `min-h-screen` → min-height: 100vh

### 边框与圆角（Border）
- `border` → 1px 边框
- `border-gray-200` → 边框颜色
- `rounded` → 小圆角
- `rounded-lg` → 较大圆角
- `rounded-full` → 完全圆形

### 阴影（Shadow）
- `shadow` → 小阴影
- `shadow-md` → 中等阴影
- `shadow-lg` → 大阴影

### 交互状态
- `hover:bg-blue-600` → 鼠标悬停时变色
- `cursor-pointer` → 鼠标变手型

## 组合使用

```tsx
// 一个卡片
<div className="p-4 bg-white rounded-lg shadow border border-gray-200">

// 一个按钮
<button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">

// 一个导航栏
<nav className="flex items-center gap-4 p-4 bg-gray-800 text-white">
```

## 关键原则

1. **数字是 4px 的倍数**：`p-1`=4px, `p-2`=8px, `p-4`=16px, `p-8`=32px
2. **方向缩写**：x=左右, y=上下, t=上, b=下, l=左, r=右
3. **不需要记住所有类名**，用到什么查什么，写多了自然记住
