# UI 细节调整记录

基于现有 Tailwind CSS 工具类，不引入新依赖，仅调整颜色、间距、圆角、阴影等视觉细节。

---

## 1. 全局基调 (`globals.css`)


| 调整项  | 调整前    | 调整后                              |
| ---- | ------ | -------------------------------- |
| 页面背景 | 白色（默认） | 浅灰 `#f9fafb`（gray-50）            |
| 文字颜色 | 黑色（默认） | 深灰 `#1f2937`（gray-800），降低对比度，更柔和 |


## 2. 顶部导航栏 (`layout.tsx`)


| 调整项  | 调整前                             | 调整后                                                   |
| ---- | ------------------------------- | ----------------------------------------------------- |
| 背景色  | `bg-gray-800`                   | `bg-white`，亮色模式，用底部边框线 `border-b border-gray-200` 分隔   |
| 链接颜色 | `text-white`，悬停 `text-gray-400` | `text-gray-500`，悬停 `text-gray-900`，深色文字配亮色背景            |
| 品牌标识 | 无                               | 新增 "TaskBoard" `text-gray-900` 加粗文字                    |
| 间距   | `p-4 space-x-4`                 | `px-6 py-3 space-x-6`，水平更宽松，垂直更紧凑                      |
| 阴影   | 无                               | 去掉 shadow，改用 `border-b` 分隔，更轻量                         |
| 过渡动画 | 无                               | `transition-colors`，悬停颜色平滑过渡                            |
| 垂直对齐 | 无                               | `items-center`，链接和品牌文字对齐                                |


## 3. 侧边栏 (`board/layout.tsx`)


| 调整项    | 调整前                  | 调整后                                                          |
| ------ | -------------------- | ------------------------------------------------------------ |
| 宽度     | `w-64`               | `w-56`，稍窄，给内容区更多空间                                           |
| 背景色    | `bg-gray-400`（中灰，显脏） | `bg-gray-50`，亮色浅灰底，用右侧边框线 `border-r border-gray-200` 分隔      |
| 文字颜色   | 默认黑色                 | `text-gray-600`，中灰色文字配亮色背景                                   |
| 链接样式   | 无样式纯文字               | `px-3 py-2 rounded-lg`，悬停 `hover:bg-gray-200 hover:text-gray-900` |
| 分区标题   | 无                    | 新增 "导航" 小标题，`text-gray-400 text-xs uppercase tracking-wide`  |
| 内容区内边距 | `p-4`                | `p-6`，更宽松                                                    |


## 4. 搜索栏和筛选栏 (`SearchBar.tsx`, `FilterBar.tsx`)


| 调整项           | 调整前                     | 调整后                                                  |
| ------------- | ----------------------- | ---------------------------------------------------- |
| 边框            | `border`（默认灰色）          | `border border-gray-300`，明确的浅灰边框                     |
| 圆角            | `rounded`               | `rounded-lg`，更大圆角，更现代                                |
| 内边距           | `p-2`                   | `px-3 py-2`，水平更宽松                                    |
| 字号            | 默认                      | `text-sm`，小一号更精致                                     |
| 阴影            | 无                       | `shadow-sm`，微阴影增加立体感                                 |
| 搜索提示文案        | "搜索..."                 | "搜索任务..."，更明确                                        |
| FilterBar 焦点态 | 无                       | 新增 `focus:border-blue-500 focus:outline-none`，与搜索栏一致 |
| 列间距           | `gap-4` → `gap-3`，工具栏间距 | `mb-4` → `mb-6`，工具栏与列之间间距加大                          |
| 列间距           | `gap-4`                 | `gap-5`，三列之间更宽松                                      |


## 5. 看板列 (`BoardColumn.tsx`)


| 调整项     | 调整前                           | 调整后                                                            |
| ------- | ----------------------------- | -------------------------------------------------------------- |
| 外层容器    | `bg-gray-100 rounded-lg p-4`  | `bg-white rounded-xl shadow-sm border border-gray-200`，白色卡片+阴影 |
| 列头样式    | `text-lg font-bold mb-3` 普通文字 | 彩色横幅：待办=蓝、进行中=琥珀、已完成=绿，白色文字                                    |
| 任务计数    | 无                             | 列头右侧显示任务数量（半透明白色）                                              |
| 空状态     | `text-gray-600 text-center`   | `text-gray-400 text-sm py-6`，更淡更小，增加垂直留白                       |
| 新增 prop | 无                             | `status: TaskStatus`，用于决定列头颜色                                  |


## 6. 任务卡片 (`TaskCard.tsx`)


| 调整项    | 调整前                     | 调整后                                                |
| ------ | ----------------------- | -------------------------------------------------- |
| 整体交互   | 内部有"详情"链接               | 整张卡片可点击（外层包裹 `<Link>`）                             |
| 背景     | `bg-white`              | `bg-gray-50`，配合白色列容器形成层次                           |
| 边框     | `border-gray-200`       | `border-gray-100`，更淡                               |
| 悬停效果   | `hover:shadow-md`       | `hover:shadow hover:border-gray-300`，更克制的阴影 + 边框变化 |
| 标题     | `text-base font-bold`   | `text-sm font-semibold text-gray-800`，更精致          |
| 描述     | 始终显示                    | 有描述才显示，`line-clamp-2` 限制两行                         |
| 日期     | `text-sm text-gray-500` | `text-xs text-gray-400 mt-2`，更小更淡                  |
| "详情"链接 | 蓝色文字链接                  | 去掉，整张卡片就是链接                                        |
| 过渡动画   | 无                       | `transition-all`，悬停效果平滑过渡                          |


## 7. 任务详情页 (`board/[id]/page.tsx`)


| 调整项     | 调整前                             | 调整后                                                                      |
| ------- | ------------------------------- | ------------------------------------------------------------------------ |
| 外层容器    | 无样式                             | `bg-white rounded-xl shadow-sm border border-gray-200 p-6 max-w-lg`，卡片布局 |
| 状态显示    | 纯文字三元表达式                        | 彩色标签（Badge）：蓝/琥珀/绿背景 + 对应深色文字，`rounded-full`                             |
| 描述      | `text-gray-700 p-2`             | `text-gray-600 mt-3`，去掉内边距                                               |
| 创建日期    | `text-gray-700 p-2`             | `text-xs text-gray-400`，与状态标签同行                                          |
| 操作按钮    | `bg-blue-400 rounded p-1`（实心蓝色） | 柔和色调：返回=灰底、编辑=蓝底、删除=红底，统一 `rounded-lg`                                   |
| 按钮分隔    | 无                               | `border-t border-gray-100 pt-4`，操作区与内容区用分隔线隔开                            |
| "任务不存在" | 纯文字                             | 居中 + 灰色 + 垂直留白                                                           |


## 8. 任务表单 (`TaskForm.tsx`)


| 调整项      | 调整前                  | 调整后                                                                      |
| -------- | -------------------- | ------------------------------------------------------------------------ |
| 外层容器     | 无样式                  | `bg-white rounded-xl shadow-sm border border-gray-200 p-6 max-w-lg`，卡片布局 |
| 表单标题     | 无                    | 新增 "新建任务" / "编辑任务"，根据 `defaultValue` 切换                                  |
| label 字重 | `font-bold`          | `font-medium`，减轻视觉重量                                                     |
| label 颜色 | 默认黑色                 | `text-gray-700`，柔和                                                       |
| 输入框      | `border rounded p-2` | `border border-gray-300 rounded-lg px-3 py-2 text-sm shadow-sm`，统一风格     |
| 输入框焦点    | 无                    | `focus:border-blue-500 focus:outline-none`                               |
| textarea | 无高度控制                | `rows={3}`，固定初始高度                                                        |
| 提交按钮     | `bg-blue-400`        | `bg-blue-500`，颜色更正（400 偏淡）                                               |
| 按钮文字     | 固定"提交"               | "创建任务" / "保存修改"，语义更明确                                                    |
| 按钮样式     | `rounded p-2`        | `rounded-lg px-4 py-2 text-sm font-medium shadow-sm transition-colors`   |


## 9. 删除按钮 (`DeleteButton.tsx`)


| 调整项 | 调整前                            | 调整后                                      |
| --- | ------------------------------ | ---------------------------------------- |
| 样式  | `bg-red-400 rounded p-1`（实心红色） | `bg-red-50 text-red-600 rounded-lg`，柔和红底 |
| 悬停  | 无                              | `hover:bg-red-100 transition-colors`     |
| 字号  | 默认                             | `text-sm`，与其他按钮一致                        |


## 10. 首页 (`page.tsx`)


| 调整项 | 调整前             | 调整后                        |
| --- | --------------- | -------------------------- |
| 内容  | "Home Page" 纯文字 | 品牌标题 + 描述文案 + "进入看板"按钮     |
| 布局  | 无               | `text-center py-20`，垂直居中留白 |


---

## 设计思路总结

- **色调统一**：全局亮色模式，导航栏白底+底部边框线，侧边栏浅灰底+右侧边框线，用边框线替代深色背景分隔区域
- **层次感**：页面灰底 → 列白底 → 卡片浅灰底，通过背景色差异区分层级
- **色彩语义**：蓝=待办、琥珀=进行中、绿=已完成，贯穿列头和详情页状态标签
- **交互反馈**：所有可交互元素加 `transition-colors`，悬停有明确的视觉变化
- **圆角统一**：小元素 `rounded-lg`，大容器 `rounded-xl`，标签 `rounded-full`
- **阴影克制**：仅在卡片容器用 `shadow-sm`，悬停时 `shadow`，不过度使用

