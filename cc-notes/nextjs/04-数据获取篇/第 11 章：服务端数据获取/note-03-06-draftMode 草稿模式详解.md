# draftMode 草稿模式详解 — 重点笔记

原始笔记：[[03-06-draftMode 草稿模式详解]]

> [!note] 主题导语
> 草稿模式解决的是一个特定场景：网站用了静态生成（SSG），内容在构建时就固定了，但内容编辑者需要在发布前预览草稿。`draftMode()` 通过设置一个特殊 Cookie（`__prerender_bypass`）让 Next.js 绕过静态缓存、动态渲染页面、获取未发布内容。它和 `headers()`、`cookies()` 一样是异步动态函数。

## 1. 三个 API，极简接口

![[03-06-draftMode 草稿模式详解#4.2 DraftMode 接口]]

> [!tip] 接口就三个操作
> ```typescript
> const draft = await draftMode(); // 异步，需要 await
> draft.enable();    // 启用草稿模式（设置 __prerender_bypass Cookie）
> draft.disable();   // 退出草稿模式（清除 Cookie）
> draft.isEnabled;   // 检测当前是否处于草稿模式
> ```
> 典型流程：API Route 验证 secret → `enable()` → 重定向到预览页 → 页面用 `isEnabled` 判断获取草稿还是发布内容。

## 2. 完整工作流程

![[03-06-draftMode 草稿模式详解#1.3 草稿模式的工作原理]]

> [!info] CMS 预览的标准流程
> 1. CMS 配置预览 URL：`https://your-site.com/api/draft?secret=xxx&slug=post-1`
> 2. API Route 验证 secret → 验证内容存在 → `draft.enable()` → 重定向到文章页
> 3. 文章页检测 `draft.isEnabled`，用 preview client（而非正式 client）获取草稿内容
> 4. 页面显示草稿横幅 + "Exit Draft Mode" 按钮
> 5. 退出：调用 `/api/disable-draft` → `draft.disable()` → 重定向回首页
>
> 草稿模式基于 Cookie，只影响当前用户，不影响其他访问者。

## 3. 安全要点

![[03-06-draftMode 草稿模式详解#6.1 安全问题]]

> [!warning] 两个必须验证
> 1. **验证 secret**：用环境变量 `process.env.DRAFT_SECRET`，不要硬编码
> 2. **验证内容存在**：启用草稿模式前先确认 slug 对应的内容确实存在，避免开放重定向漏洞
>
> 可选加强：基于用户角色（editor/admin）做权限控制，设置草稿模式过期时间（修改 `__prerender_bypass` Cookie 的 maxAge）。

## 4. 性能影响

![[03-06-draftMode 草稿模式详解#6.2 性能影响]]

> [!warning] 草稿模式 = 完全绕过缓存
> 启用后，原本静态生成的页面会变成动态渲染，每次请求都重新获取数据。这是预期行为——预览就是要看到最新内容。但这也意味着草稿模式不应该长期开启，用完即关。

## 5. 与 Headless CMS 集成模式

![[03-06-draftMode 草稿模式详解#3.1 与 Headless CMS 集成]]

> [!tip] 双 Client 模式
> CMS（如 Contentful、Sanity）通常提供两套 API：
> - **正式 Client**：只能获取已发布内容（用 `accessToken`）
> - **预览 Client**：可以获取草稿内容（用 `previewToken`，连接 `preview.contentful.com`）
>
> 页面根据 `draft.isEnabled` 选择用哪个 client，一行代码切换数据源：
> ```typescript
> const selectedClient = isDraft ? previewClient : client;
> ```
