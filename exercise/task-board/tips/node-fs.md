# Node.js 文件系统（fs）

## 为什么需要它

浏览器里的 JS 不能读写文件，但 Next.js 的 Server Component 和 Server Actions 运行在 Node.js 环境中，可以用 `fs` 模块直接操作文件——就像操作数据库一样。

## 核心 API

### 读文件：readFile

```typescript
import { readFile } from 'fs/promises'

// 读取文件内容，返回字符串
const content = await readFile('/path/to/file.json', 'utf-8')
// content 是 string 类型，需要 JSON.parse 转成对象
const data = JSON.parse(content)
```

### 写文件：writeFile

```typescript
import { writeFile } from 'fs/promises'

// 将数据写入文件（会覆盖原内容）
const data = [{ id: '1', name: '小明' }]
await writeFile('/path/to/file.json', JSON.stringify(data, null, 2), 'utf-8')
// JSON.stringify 第二个参数 null 表示不过滤
// 第三个参数 2 表示缩进 2 空格，让 JSON 文件格式好看
```

### 为什么用 `fs/promises` 而不是 `fs`

`fs` 模块有两套 API：
- `fs.readFileSync()` — 同步，阻塞线程
- `fs/promises` 的 `readFile()` — 异步，返回 Promise，可以 `await`

我们用 `fs/promises`，因为异步不阻塞，和你学的 async/await 搭配使用。

## path.join 和 process.cwd()

```typescript
import path from 'path'

// process.cwd() 返回项目根目录的绝对路径
// path.join 把多段路径拼接成完整路径（自动处理 / 分隔符）
const filePath = path.join(process.cwd(), 'src/data/tasks.json')
// 例如：/Users/mfyx/alzy/.../task-board/src/data/tasks.json
```

为什么不直接写字符串路径？因为 `process.cwd()` 保证不管在哪台机器上都能找到正确的项目根目录。
