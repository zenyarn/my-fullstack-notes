# cookies 操作完全指南 — 重点笔记

原始笔记：[[03-05-cookies 操作完全指南]]

> [!note] 主题导语
> Cookie 是 HTTP 协议中客户端与服务端传递状态的核心机制。Next.js 16 通过 `cookies()` 异步函数提供了类型安全的 Cookie CRUD 操作。和 `headers()` 一样，`cookies()` 也是"动态函数"——调用它会让路由变成动态渲染。本篇的核心是：API 怎么用、安全三件套怎么配、4KB 限制怎么绕。

## 1. cookies() 异步变更（Next.js 16 破坏性变更）

![[03-05-cookies 操作完全指南#1.3 Next.js 16 的 Cookie 特性]]

> [!warning] cookies() 变成异步了
> 和 `headers()`、`params` 一样，`cookies()` 在 Next.js 16 中返回 Promise，必须 `await`。这是为了支持 Streaming 和 Partial Prerendering。忘了 `await` 会拿到 Promise 对象而不是 CookieStore。
>
> 同时，`cookies()` 是**动态函数**——调用它会让整个路由变成动态渲染，和 `headers()` 行为一致。在需要静态缓存的页面中慎用。

## 2. Cookie CRUD API

![[03-05-cookies 操作完全指南#4.2 ReadonlyRequestCookies 接口]]

> [!tip] 五个核心方法
> | 方法 | 用途 | 返回值 |
> |------|------|--------|
> | `get(name)` | 读取单个 Cookie | `{ name, value }` 或 `undefined` |
> | `getAll()` | 读取所有 / 按名称批量读取 | `RequestCookie[]` |
> | `has(name)` | 检查是否存在 | `boolean` |
> | `set(name, value, options)` | 设置 Cookie | `void` |
> | `delete(name)` | 删除 Cookie | `void` |
>
> 服务端组件和 Route Handler 都用 `await cookies()` 获取 CookieStore。删除还有替代写法：`set(name, '', { maxAge: 0 })`。

## 3. Cookie 安全三件套

![[03-05-cookies 操作完全指南#6.1 安全问题]]

> [!warning] 三道防线，缺一不可
> 每个敏感 Cookie（如 auth-token）都应同时配置：
>
> | 选项 | 防御目标 | 设置 |
> |------|---------|------|
> | `httpOnly: true` | **XSS** — 禁止 `document.cookie` 读取 | 攻击者注入脚本也拿不到 token |
> | `secure: true` | **中间人攻击** — 只在 HTTPS 传输 | 开发环境可按 `NODE_ENV` 判断 |
> | `sameSite: 'lax'` | **CSRF** — 限制跨站请求携带 Cookie | `strict` 更严格但影响用户体验 |
>
> 心智模型：`httpOnly` 防前端偷，`secure` 防传输偷，`sameSite` 防别人骗浏览器发。

## 4. 4KB 限制与 Session 模式

![[03-05-cookies 操作完全指南#6.2 大小限制]]

> [!info] Cookie 不是数据库
> 单个 Cookie 最大 4KB，每个域的 Cookie 总数也有限。当数据超限时，采用**服务端 Session 模式**：
> - Cookie 只存一个 `session-id`（UUID）
> - 真实数据存在 Redis / 数据库中，用 session-id 做 key
> - 这也是购物车、大量用户偏好等场景的标准做法
>
> 多个小数据可以合并到一个 Cookie（JSON.stringify），避免 Cookie 数量爆炸。

## 5. 客户端组件读取 Cookie

![[03-05-cookies 操作完全指南#问题二: 如何在客户端组件中读取 Cookie?]]

> [!tip] 两种方式，取决于 HttpOnly
> - **非 HttpOnly Cookie**（如 theme）：客户端直接用 `document.cookie` 读取
> - **HttpOnly Cookie**（如 auth-token）：客户端**无法**读取，必须在父级服务端组件中用 `cookies()` 读取，通过 Props 传递（如 `hasAuth={!!token}`）
>
> 这和 `headers()` 传递给客户端组件的模式完全一致——服务端读取，Props 传递。

## 6. Remember Me 双 Token 模式

![[03-05-cookies 操作完全指南#问题六: 如何实现 Remember Me 功能?]]

> [!info] Access Token + Refresh Token
> - **Access Token**：短期（15 分钟），每次请求携带
> - **Refresh Token**：长期（30 天），仅在勾选"记住我"时设置
> - Access Token 过期后，用 Refresh Token 静默换取新的 Access Token
> - 两个 Token 都应设置 `httpOnly + secure + sameSite`
>
> 为什么要分两个？Access Token 短期减少泄露窗口，Refresh Token 长期维持登录体验，兼顾安全与用户体验。

## 7. 跨子域 Cookie 共享

![[03-05-cookies 操作完全指南#问题四: 如何实现跨子域的 Cookie 共享?]]

> [!tip] domain 前加点号
> 设置 `domain: '.example.com'`（注意前面的 `.`），`app.example.com` 和 `api.example.com` 都能读到这个 Cookie。不加点号则只有设置它的子域能访问。
