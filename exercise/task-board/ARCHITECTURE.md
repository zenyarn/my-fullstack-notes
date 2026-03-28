# Task Board 架构分析

## 1. 项目定位

`task-board` 是一个基于 Next.js App Router 的小型全栈任务看板应用。它的目标不是追求复杂业务能力，而是用一套尽量精简但完整的实现，把一个典型 CRUD 全栈应用的关键链路串起来：

- 用 App Router 组织页面和嵌套路由
- 用 Server Component 负责数据读取和页面拼装
- 用 Client Component 负责输入、路由跳转和局部交互
- 用 Server Actions 承接表单提交
- 用 JSON 文件模拟数据库

从教学和架构理解的角度看，这个项目非常适合拿来观察一个“轻量级 Next.js 全栈应用”是如何分层的。

---

## 2. 技术栈与架构风格

### 2.1 技术栈

- 框架：Next.js 16（App Router）
- 视图层：React 19
- 语言：TypeScript
- 样式：Tailwind CSS 4
- 数据存储：本地 JSON 文件
- 数据变更机制：Server Actions
- 路由模式：文件系统路由 + 嵌套路由 + 动态路由

### 2.2 架构风格

这个项目采用的是一种非常典型的“小型全栈分层架构”：

1. 路由层：`src/app`
2. 展示层：`src/components`
3. 行为层：`src/app/actions`
4. 数据访问层：`src/lib`
5. 类型契约层：`src/types`
6. 数据源层：`src/data`

如果用一句话概括它的运行方式：

> Server Component 负责取数和拼页面，Client Component 负责交互与 URL 驱动，Server Action 负责写数据，`lib/tasks.ts` 负责和 JSON 文件交互。

---

## 3. 文件夹结构分析

## 3.1 顶层结构

```text
task-board/
├─ public/                 静态资源
├─ src/
│  ├─ app/                 App Router 路由层
│  ├─ components/          组件层
│  ├─ data/                本地 JSON 数据
│  ├─ hooks/               自定义 Hook
│  ├─ lib/                 数据访问与基础能力
│  └─ types/               类型定义
├─ tips/                   学习辅助文档
├─ DEVLOG.md               开发日志
├─ UI-REFINEMENT.md        UI 细化说明
├─ next.config.ts          Next.js 配置
├─ package.json            依赖与脚本
└─ tsconfig.json           TypeScript 配置
```

### 3.2 `src/` 内部结构

```text
src/
├─ app/
│  ├─ actions/
│  │  └─ task-actions.ts
│  ├─ board/
│  │  ├─ [id]/
│  │  │  ├─ edit/
│  │  │  │  └─ page.tsx
│  │  │  └─ page.tsx
│  │  ├─ new/
│  │  │  └─ page.tsx
│  │  ├─ layout.tsx
│  │  └─ page.tsx
│  ├─ globals.css
│  ├─ layout.tsx
│  └─ page.tsx
├─ components/
│  ├─ BoardColumn.tsx
│  ├─ DeleteButton.tsx
│  ├─ FilterBar.tsx
│  ├─ SearchBar.tsx
│  ├─ TaskCard.tsx
│  ├─ TaskForm.tsx
│  └─ ThemeToggle.tsx
├─ data/
│  └─ tasks.json
├─ hooks/
│  └─ useDebounce.ts
├─ lib/
│  └─ tasks.ts
└─ types/
   └─ task.ts
```

### 3.3 结构设计意图

这个结构拆分得比较清楚，每一层只做一类事：

- `app/` 只负责路由入口和页面组合
- `components/` 只负责 UI 片段复用
- `actions/` 只负责写操作
- `lib/` 只负责读写数据源
- `types/` 只负责定义共享类型
- `data/` 只负责保存原始数据

这意味着：

- 页面不会直接写文件
- 组件不会直接碰 `fs`
- Action 不负责页面布局
- 类型不会散落在多个文件里

对于一个练习项目来说，这已经是相当健康的分层方式。

---

## 4. 路由结构分析

## 4.1 路由树

```text
/
└─ page.tsx                       首页

/board
├─ layout.tsx                     看板区公共布局
├─ page.tsx                       看板首页
├─ /new
│  └─ page.tsx                    新建任务页
└─ /[id]
   ├─ page.tsx                    任务详情页
   └─ /edit
      └─ page.tsx                 编辑任务页
```

### 4.2 路由职责

- `/`：应用首页，起导航作用
- `/board`：核心业务页，展示任务列表、搜索和筛选
- `/board/new`：创建任务
- `/board/[id]`：查看单个任务详情
- `/board/[id]/edit`：编辑任务

### 4.3 嵌套路由的意义

`/board/layout.tsx` 的存在很重要。它让所有 `board` 子路由共享同一个侧边栏壳层，这带来两个好处：

- 结构复用：详情页、新建页、编辑页不用各自重复写侧边栏
- 体验一致：用户始终处于同一个“看板上下文”中

这就是 App Router 的一个核心优势：布局本身也是路由图的一部分。

---

## 5. 核心模块分层

## 5.1 类型契约层

文件：`src/types/task.ts`

```ts
export type TaskStatus = "todo" | "in-progress" | "done";

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  createdAt: string;
}
```

这一层是整个项目的数据契约中心，定义了所有模块共同遵守的任务结构。

它的作用有三点：

- 统一前后端共享的数据形状
- 限制状态字段只能取三种值
- 让组件、页面、Action、数据层在编译期就能对齐

## 5.2 数据源层

文件：`src/data/tasks.json`

这是项目的“模拟数据库”。它不是缓存，也不是临时状态，而是应用的持久化数据源。

它的特点是：

- 数据可直接阅读
- 结构简单
- 便于教学
- 不需要外部数据库依赖

但它也意味着：

- 不具备事务能力
- 并发写入不安全
- 不能高效查询
- 不适合多人并发或生产场景

## 5.3 数据访问层

文件：`src/lib/tasks.ts`

这一层把“文件系统读写”封装成了业务可调用的方法：

- `getTasks()`
- `saveTasks(tasks)`

这是典型的 repository / data access 抽象。即使它目前很薄，也已经把上层逻辑和底层存储细节隔开了。

上层不需要知道：

- `tasks.json` 在哪
- `readFile` 和 `writeFile` 怎么用
- `JSON.parse` / `JSON.stringify` 怎么处理

只需要知道：

- 要读任务，就调用 `getTasks`
- 要保存任务，就调用 `saveTasks`

## 5.4 变更行为层

文件：`src/app/actions/task-actions.ts`

这层是系统的写入入口，包含三个动作：

- `createTask`
- `updateTask`
- `deleteTask`

这三个 Action 的共同结构非常统一：

1. 从 `FormData` 取值
2. 读取当前任务列表
3. 进行内存中的增删改
4. 写回 JSON 文件
5. `revalidatePath("/board")`
6. `redirect("/board")`

这说明项目在变更链路上采用的是：

> 表单直连 Server Action 的同步提交模型

它没有引入 REST API，也没有单独写 `route.ts`。对这个规模的项目来说，这种方式是合理的。

## 5.5 视图组合层

视图组合主要发生在 `src/app` 各页面中。

这些页面的职责不是细节渲染，而是：

- 读取路由参数
- 调用数据层
- 做筛选与组装
- 把结果传给组件层

这使得页面文件像一个“页面级 orchestrator”，而不是数据和 UI 混成一团。

## 5.6 交互组件层

文件集中在 `src/components`。

这里又可以分成两类：

- 偏展示型组件：`BoardColumn`、`TaskCard`
- 偏交互型组件：`TaskForm`、`SearchBar`、`FilterBar`、`DeleteButton`、`ThemeToggle`

这实际上对应了 React 在 App Router 里的一个天然分层：

- 纯展示，尽量放服务端
- 需要浏览器能力和本地状态，放客户端

---

## 6. Server Component 与 Client Component 边界

## 6.1 服务端组件

以下文件默认是 Server Component：

- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/app/board/layout.tsx`
- `src/app/board/page.tsx`
- `src/app/board/new/page.tsx`
- `src/app/board/[id]/page.tsx`
- `src/app/board/[id]/edit/page.tsx`
- `src/components/BoardColumn.tsx`
- `src/components/TaskCard.tsx`

这些组件的特点是：

- 可以直接 `await getTasks()`
- 不需要 `useState`
- 不直接操作浏览器 API
- 更适合做初始 HTML 输出

## 6.2 客户端组件

以下文件显式使用了 `"use client"`：

- `src/components/TaskForm.tsx`
- `src/components/SearchBar.tsx`
- `src/components/FilterBar.tsx`
- `src/components/DeleteButton.tsx`
- `src/components/ThemeToggle.tsx`
- `src/hooks/useDebounce.ts`

这些组件被放在客户端，是因为它们依赖：

- `useState`
- `useEffect`
- `useRouter`
- `useSearchParams`
- `confirm`
- `document.documentElement`

### 6.3 这条边界的意义

这个项目的一个亮点，是它并没有把整个页面都写成客户端组件，而是把交互限制在必要的局部“岛屿”里。

例如 `/board` 页：

- 数据读取、过滤和三列拆分，在服务端完成
- 搜索框和筛选框，只在客户端负责修改 URL

这种分法让架构更清晰：

- 服务器负责数据真相
- 客户端负责交互输入
- URL 作为中间桥梁

---

## 7. 数据模型与数据传输结构

## 7.1 核心数据模型

项目里只有一个核心领域模型：`Task`。

```ts
Task = {
  id: string;
  title: string;
  description: string;
  status: "todo" | "in-progress" | "done";
  createdAt: string;
}
```

从业务角度看，这个模型已经足以支撑：

- 新建
- 编辑
- 删除
- 列表分组
- 详情展示
- 搜索
- 状态筛选

## 7.2 读数据链路

以 `/board` 页面为例，数据读取链路是：

```text
浏览器请求 /board
  -> Next.js 匹配 src/app/board/page.tsx
  -> page.tsx await getTasks()
  -> getTasks() 读取 src/data/tasks.json
  -> JSON.parse 成 Task[]
  -> page.tsx 根据 search/status 做过滤
  -> 按状态拆成三组 tasks
  -> props 传给 3 个 BoardColumn
  -> BoardColumn 再把单个 task 传给 TaskCard
  -> 渲染为 HTML / RSC Payload / 客户端可水合内容
```

### 7.3 写数据链路

#### 7.3.1 创建任务

```text
用户访问 /board/new
  -> 页面渲染 TaskForm(action=createTask)
  -> 用户填写表单并提交
  -> 浏览器把表单提交给 Server Action createTask
  -> createTask 从 FormData 读取字段
  -> getTasks() 读取旧数据
  -> 追加新 task
  -> saveTasks() 写回 tasks.json
  -> revalidatePath("/board")
  -> redirect("/board")
  -> 看板页重新取数并展示新结果
```

#### 7.3.2 编辑任务

```text
/board/[id]/edit
  -> 页面先根据 id 读取对应 task
  -> TaskForm(defaultValue=task, action=updateTask)
  -> 提交时把隐藏 id + 其他字段传入 FormData
  -> updateTask 读取旧数组
  -> map 替换匹配 id 的项
  -> saveTasks()
  -> revalidatePath("/board")
  -> redirect("/board")
```

#### 7.3.3 删除任务

```text
/board/[id]
  -> DeleteButton 渲染一个 form
  -> 提交前 confirm 二次确认
  -> deleteTask(formData)
  -> filter 掉目标任务
  -> saveTasks()
  -> revalidatePath("/board")
  -> redirect("/board")
```

## 7.4 搜索与筛选的数据传输结构

这一部分是本项目最值得分析的链路之一，因为它体现了“URL 作为状态容器”的设计。

### 搜索流程

```text
用户在 SearchBar 输入内容
  -> useState(search) 更新本地输入值
  -> useDebounce(search, 300) 延迟生成 debouncedSearch
  -> useEffect 监听 debouncedSearch
  -> 读取当前 useSearchParams()
  -> 构造新的 URLSearchParams
  -> router.push("/board?search=...")
  -> App Router 触发新的服务端渲染
  -> board/page.tsx 从 searchParams 取 search
  -> 在服务端对 tasks 做 filter
  -> 返回新的列视图
```

### 筛选流程

```text
用户在 FilterBar 选择状态
  -> useState(status) 更新本地值
  -> useEffect 监听 status
  -> 克隆当前 URLSearchParams
  -> 写入 / 删除 status 参数
  -> router.push("/board?status=...")
  -> board/page.tsx 从 searchParams 读取 status
  -> 服务端过滤 tasks
  -> 渲染新的三列
```

### 这个设计的优点

- 搜索和筛选状态可分享，复制 URL 就能复现
- 服务端拿到的是最终筛选条件，不需要额外 API
- 读链路单向清晰：客户端改 URL，服务端按 URL 取数

### 这个设计的代价

- `SearchBar` 和 `FilterBar` 的本地初始状态没有从 URL 反向初始化
- 所以页面刷新或带参数直达时，输入框和下拉框未必能准确回显当前查询条件

这不影响核心功能，但会影响体验一致性。

## 7.5 主题切换的数据流

主题切换是另一条比较独立的前端数据流：

```text
用户点击 ThemeToggle
  -> 读取本地 theme state
  -> 调用 document.documentElement.classList.add/remove("dark")
  -> Tailwind dark 变体生效
  -> 界面切换浅色 / 深色样式
```

这里的状态没有持久化到：

- URL
- localStorage
- cookie
- 服务端

所以它本质上是一个“仅当前会话内有效的临时 UI 状态”。

---

## 8. 页面级虚拟 DOM 树形结构

这里的“虚拟 DOM 树”不是 React 内部真实 Fiber 的调试输出，而是按 JSX 组件组合关系，把页面最终的结构树表达出来。

## 8.1 根布局树

所有页面都会先进入根布局：

```text
RootLayout
└─ html
   └─ body
      └─ div
         ├─ nav
         │  ├─ span(TaskBoard)
         │  ├─ Link(首页)
         │  ├─ Link(看板)
         │  ├─ div.flex-1
         │  └─ ThemeToggle   [Client Island]
         └─ main
            └─ {children}
```

这里可以看出：

- 整个应用有一个稳定存在的全局壳
- `ThemeToggle` 是根布局中的客户端交互岛
- 其他导航部分都是静态可服务端输出的

## 8.2 `/board` 页面树

`/board` 页面会同时叠加根布局和 `board/layout.tsx`。

完整结构可近似表示为：

```text
RootLayout
└─ main
   └─ BoardLayout
      └─ div.flex
         ├─ aside
         │  ├─ h2(导航)
         │  ├─ Link(全部任务)
         │  └─ Link(新建任务)
         └─ div.flex-1
            └─ BoardPage
               └─ div
                  ├─ div.toolbar
                  │  ├─ SearchBar    [Client Island]
                  │  └─ FilterBar    [Client Island]
                  └─ div.columns
                     ├─ BoardColumn(todo)
                     │  ├─ header
                     │  └─ content
                     │     └─ ul
                     │        ├─ TaskCard(task1)
                     │        ├─ TaskCard(task2)
                     │        └─ ...
                     ├─ BoardColumn(in-progress)
                     │  └─ ...
                     └─ BoardColumn(done)
                        └─ ...
```

进一步展开 `TaskCard`：

```text
TaskCard
└─ Link(/board/:id)
   └─ div.card
      ├─ h2(title)
      ├─ p(description?) 
      └─ p(createdAt)
```

这个树非常适合教学，因为它清楚体现了三层关系：

- 布局层：RootLayout + BoardLayout
- 页面编排层：BoardPage
- 内容复用层：BoardColumn + TaskCard

## 8.3 `/board/new` 页面树

```text
RootLayout
└─ main
   └─ BoardLayout
      └─ div.flex-1
         └─ NewTaskPage
            └─ TaskForm    [Client Island]
               └─ form(action=createTask)
                  ├─ h2
                  ├─ input(title)
                  ├─ textarea(description)
                  ├─ select(status)
                  └─ button(submit)
```

这个页面说明：

- 页面本身是 Server Component
- 但它几乎只是一个容器
- 真正承载用户输入的是客户端表单岛

## 8.4 `/board/[id]` 详情页树

```text
RootLayout
└─ main
   └─ BoardLayout
      └─ div.flex-1
         └─ TaskDetailPage
            └─ div.card
               ├─ h1(title)
               ├─ p(description)
               ├─ div.meta
               │  ├─ span(status badge)
               │  └─ span(createdAt)
               └─ div.actions
                  ├─ Link(返回看板)
                  ├─ Link(编辑)
                  └─ DeleteButton   [Client Island]
```

`DeleteButton` 再展开是：

```text
DeleteButton
└─ form(action=deleteTask)
   ├─ input(type=hidden, name=id)
   └─ button(删除)
```

也就是说，详情页绝大部分都是服务端渲染，只有删除确认这一小块需要客户端。

## 8.5 `/board/[id]/edit` 页面树

```text
RootLayout
└─ main
   └─ BoardLayout
      └─ div.flex-1
         └─ EditTaskPage
            └─ TaskForm    [Client Island]
               └─ form(action=updateTask)
                  ├─ input(type=hidden, name=id)
                  ├─ h2
                  ├─ input(title, defaultValue)
                  ├─ textarea(description, defaultValue)
                  ├─ select(status, defaultValue)
                  └─ button(submit)
```

这个页面复用了 `TaskForm`，体现了组件层的抽象质量还不错。

---

## 9. 状态管理结构

这个项目没有引入 Zustand、Redux、Context Store 之类的状态库，但实际上它仍然有很明确的状态分层。

## 9.1 持久化状态

持久化状态位于 `src/data/tasks.json`。

它保存的是：

- 任务列表本身
- 任务内容
- 任务状态
- 创建日期

这是真正的业务状态源。

## 9.2 服务端派生状态

在 `/board/page.tsx` 中，页面会基于原始任务列表计算：

- `filteredTasks`
- `finalTasks`
- 三列分组后的任务子集

这些都属于“服务端派生状态”，不是独立存储，而是由原始状态计算得出。

## 9.3 URL 状态

URL 承担了两个筛选条件：

- `search`
- `status`

这使它成为跨刷新、可分享、可恢复的页面状态容器。

## 9.4 客户端局部状态

客户端局部状态主要有三类：

- `SearchBar` 中的 `search`
- `FilterBar` 中的 `status`
- `ThemeToggle` 中的 `theme`

其中：

- `search` 和 `status` 最终会同步到 URL
- `theme` 只停留在客户端内存

## 9.5 表单状态

`TaskForm` 没有用受控组件模式，而是采用浏览器原生表单 + `defaultValue` 的方式。

这意味着：

- React 不负责实时存储每个字段值
- 提交时直接由浏览器构造 `FormData`
- 逻辑更简单
- 代码量更少

对于这个项目，这是一种非常合适的取舍。

---

## 10. 组件通信结构

## 10.1 自上而下的 props 通信

这个项目的主通信方式是 props 下发：

```text
board/page.tsx
  -> BoardColumn(title, status, tasks)
  -> TaskCard(task)
```

以及：

```text
new/page.tsx
  -> TaskForm(action=createTask)

edit/page.tsx
  -> TaskForm(action=updateTask, defaultValue=task)
```

## 10.2 URL 驱动型通信

搜索和筛选并不是通过父子 props 回调来传值，而是通过 URL：

```text
SearchBar / FilterBar
  -> router.push(new URL)
  -> Page 重新从 searchParams 读取
```

这是一种“间接通信”，但在路由型应用里非常常见，而且很清晰。

## 10.3 表单直连 Action 通信

创建、编辑、删除都采用：

```text
form action={serverAction}
```

这种方式本质上是一种“HTML 表单到服务端函数”的声明式通信，而不是前端手写 `fetch` 请求。

这也是 Next.js App Router 很有代表性的交互风格。

---

## 11. UI 结构与视觉层级

从 UI 架构看，项目整体分成四层：

1. 全局导航层
2. 看板上下文层
3. 页面内容层
4. 卡片与控件层

### 11.1 全局导航层

根布局中的顶部导航永远存在，负责跨页面跳转与主题切换。

### 11.2 看板上下文层

`board/layout.tsx` 里的左侧导航提供业务内导航，限定用户始终在“任务看板系统”中。

### 11.3 页面内容层

不同路由切换实际页面内容：

- 看板
- 新建
- 详情
- 编辑

### 11.4 卡片与控件层

搜索框、筛选框、任务卡片、删除按钮、状态标签这些都是更细粒度的交互元素。

视觉层级也相当清楚：

- 页面背景：灰底
- 列容器：白底
- 卡片：浅灰底
- 状态色：蓝 / 琥珀 / 绿

这让信息结构和视觉结构是对齐的。

---

## 12. 性能与渲染路径分析

## 12.1 当前渲染路径

以 `/board` 为例：

1. 服务端读取整个 `tasks.json`
2. 在内存中做搜索和状态过滤
3. 在服务端生成三列页面结构
4. 返回结果
5. 客户端只水合需要交互的几个小组件

这个方案在小数据量下很合适，因为：

- 架构简单
- 逻辑集中
- 不需要客户端重复请求数据

## 12.2 当前性能瓶颈

随着数据量增长，会出现几个自然瓶颈：

- 每次进入 `/board` 都要全量读取 JSON
- 搜索和筛选都是全量数组过滤
- 写入时是全量重写文件
- 没有分页和索引能力

但对于练习项目，这些都是可以接受的。

---

## 13. 架构优点

### 13.1 分层清晰

路由、组件、Action、数据访问、类型定义、数据源分得很开，阅读成本低。

### 13.2 非常适合教学

它同时覆盖了：

- App Router
- Server Component
- Client Component
- Server Actions
- 动态路由
- 文件读写
- URL 状态管理

而且没有被复杂业务干扰。

### 13.3 组件职责比较干净

`TaskForm` 专注表单，`BoardColumn` 专注列展示，`TaskCard` 专注单卡片，复用关系明确。

### 13.4 URL 驱动的过滤思路正确

把搜索和筛选落到 URL，是一个很好的全栈页面设计习惯。

### 13.5 客户端边界控制得不错

并没有把整个应用都变成客户端应用，而是尽量把交互压缩到局部。

---

## 14. 架构局限与风险

## 14.1 JSON 文件存储不适合并发写入

目前所有写操作都是：

- 读整个文件
- 修改数组
- 覆盖写回整个文件

如果同时有多个写请求，可能出现覆盖问题。

## 14.2 缺少输入校验与异常处理

`createTask`、`updateTask`、`deleteTask` 目前对输入基本信任，没有做系统性的校验和错误兜底。

例如：

- `title` 为空的更细粒度校验
- `status` 非法值校验
- 文件读写失败的错误处理
- JSON 格式损坏后的恢复策略

## 14.3 搜索和筛选控件没有从 URL 反向回填

用户带着查询参数直达页面时，服务端结果是正确的，但输入控件未必准确显示当前状态。

## 14.4 主题切换没有持久化

刷新页面后主题会回到默认值，这说明它不是“用户偏好”，只是“当前交互状态”。

## 14.5 详情页和编辑页的找不到任务提示较简单

当前是直接返回一个简单段落，没有独立的空状态页面或更完整的错误体验。

## 14.6 描述字段与日期字段都较原始

`createdAt` 直接是字符串，没有统一格式化策略，也没有更新时间字段。

---

## 15. 如果继续演进，可以怎么升级

如果以后要把它从练习项目进一步升级，可以按这个顺序演进：

### 15.1 数据层升级

- 用 SQLite / PostgreSQL 替换 JSON 文件
- 引入 ORM 或查询层
- 为任务增加 `updatedAt`

### 15.2 交互层升级

- 让 `SearchBar` 和 `FilterBar` 从 URL 初始化默认值
- 提交表单时增加 pending 状态
- 为 Action 增加错误提示

### 15.3 页面能力升级

- 增加任务优先级
- 增加截止日期
- 增加标签和负责人
- 增加拖拽改状态

### 15.4 架构层升级

- 抽出 service 层
- 增加 schema 校验
- 增加测试
- 引入真正的认证与多用户隔离

---

## 16. 一张总图看懂整个架构

```text
用户浏览器
  ├─ 访问页面
  │   -> App Router 页面组件
  │   -> Server Component 读取数据
  │   -> 组件树渲染
  │   -> 返回 HTML / RSC Payload
  │
  ├─ 搜索 / 筛选
  │   -> Client Component 更新 URL
  │   -> 服务端页面按 searchParams 重新取数
  │
  └─ 新建 / 编辑 / 删除
      -> form 提交到 Server Action
      -> Action 调用 getTasks/saveTasks
      -> 读写 src/data/tasks.json
      -> revalidatePath + redirect
      -> 页面重新渲染
```

---

## 17. 总结

`task-board` 的架构并不复杂，但它非常完整。它把一个现代 Next.js 全栈应用最关键的几件事都串起来了：路由、布局、服务端取数、客户端交互、Server Actions、持久化、组件复用和 URL 状态管理。

如果把它当成一个学习样本来看，它最值得借鉴的不是“代码有多高级”，而是“边界画得比较清楚”：

- 页面负责编排
- 组件负责渲染
- Action 负责变更
- `lib` 负责数据访问
- JSON 负责持久化
- URL 负责页面筛选状态

这正是它作为一个 Next.js 全栈入门项目最有价值的地方。
