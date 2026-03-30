# 请求头 headers 处理详解 — 重点笔记

原始笔记：[[03-04-请求头 headers 处理详解]]

> [!note] 主题导语
> 请求头是 HTTP 请求中的"元数据"——身份验证用 `Authorization`、语言偏好用 `Accept-Language`、客户端类型用 `User-Agent`。Next.js 16 提供了 `headers()` 异步函数在服务端组件中读取请求头，在 Route Handler 中则直接用 `request.headers`。注意：`headers()` 在 Next.js 16 中变成了异步的，需要 `await`。

## 1. 读取请求头的两种方式

![[03-04-请求头 headers 处理详解#2.1 读取请求头]]

> [!tip] 服务端组件 vs Route Handler
> 服务端组件用 `await headers()` 从 `next/headers` 导入——返回只读的 `ReadonlyHeaders`。Route Handler 用 `request.headers`——是标准的 Web API `Headers` 对象。两者的 `.get()` 和 `.has()` 用法一致。

## 2. Next.js 16 破坏性变更

![[03-04-请求头 headers 处理详解#问题一: headers() 函数为什么要用 await?]]

> [!warning] headers() 变成异步了
> 和 `params`、`cookies()` 一样，`headers()` 在 Next.js 16 中变成了 Promise。这是为了支持 Streaming 和 Partial Prerendering。忘了 `await` 会拿到 Promise 对象而不是 Headers。

## 3. 全局安全响应头

![[03-04-请求头 headers 处理详解#2.3 全局设置响应头]]

> [!info] 安全头最佳实践
> 在 `next.config.js` 中统一设置安全头（`X-Frame-Options`、`X-Content-Type-Options`、`X-XSS-Protection`），对所有响应生效，不用在每个 Route Handler 里重复写。

## 4. 客户端组件如何获取请求头

![[03-04-请求头 headers 处理详解#问题二: 如何在客户端组件中读取请求头?]]

> [!tip] 服务端读取，Props 传递
> `headers()` 只能在服务端组件中使用。客户端组件需要请求头信息时，在父级服务端组件中读取后通过 Props 传下去。这和之前学的 Server/Client Component 数据流一致。

## 5. 中间件中修改请求头

![[03-04-请求头 headers 处理详解#问题四: 如何在中间件中修改请求头?]]

> [!info] 中间件 = 请求头的拦截器
> 中间件可以在请求到达页面之前添加/修改请求头（如注入 `x-user-id`），也可以在响应返回之前添加响应头。这是实现认证、日志追踪、A/B 测试的常用手段。

## 6. 安全注意事项

![[03-04-请求头 headers 处理详解#6.1 安全问题]]

> [!warning] CORS 不要用通配符
> `Access-Control-Allow-Origin: *` 允许任何网站访问你的 API，非常危险。应该维护一个白名单，只允许特定域名。
