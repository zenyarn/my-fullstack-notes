# AGENTS.md

This file provides guidance to Codex and other repository-aware coding agents when working in this repository.

## 项目概览

这是一个全栈前端学习笔记仓库，使用 Obsidian 管理，包含 1200+ 篇 Markdown 学习笔记、多个可互动式问答网页，以及若干练习项目。内容全部为中文。

本仓库同时维护两套 AI 生成的重点笔记：

- `cc-notes/`：Claude Code 生成的重点笔记
- `codex-notes/`：Codex 生成的重点笔记

两套 notes 长期并存，目录结构均镜像源笔记目录，互不覆盖、不合并。

## 目录结构

- `javascript/`：JavaScript 学习笔记（入门 → 基础 → 进阶 → 高级 → DOM/Web API → 精通 → 面试）
- `typescript/`：TypeScript 学习笔记（零基础 → 进阶 → 高阶 → 面试 → 扩展）
- `react/`：React 学习笔记（Part0-Part18，覆盖基础到高级）
- `nextjs/`：Next.js 16 学习笔记（12 篇）
- `html-and-css/`：HTML/CSS 学习笔记与 PDF 资料
- `面经/`：PDF 格式面试资料
- `cc-notes/`：Claude Code 创建的重点笔记
- `codex-notes/`：Codex 创建的重点笔记
- `process/`：学习进度追踪和路线图
- `practice/`：小练习代码，通常留 `TODO(human)` 让用户手写 5-20 行关键代码
- `exercise/`：项目练习，用于阶段性综合巩固
- `tasks/`：面向 AI 的任务说明文档

## 权威说明文件

以下两份文档是本仓库学习协作规则的主要来源，维护时应尽量保持一致：

- `AGENTS.md`
- `.claude/skills/fullstack-study-guide/SKILL.md`

如需调整学习流程、交流方式、重点笔记规则，优先同步更新这两份文档。

## AI 笔记约定

- Claude Code 创建重点笔记时，默认写入 `cc-notes/`
- Codex 创建重点笔记时，默认写入 `codex-notes/`
- note 文件名统一使用 `note-` 前缀，避免与源文件同名导致 Obsidian 嵌入引用解析到自身
- 重点笔记目录结构必须镜像源笔记目录结构

示例：

- 源文件：`react/Part2-Hooks深入掌握/03-useEffect副作用管理.md`
- Claude Code 对应笔记：`cc-notes/react/Part2-Hooks深入掌握/note-03-useEffect副作用管理.md`
- Codex 对应笔记：`codex-notes/react/Part2-Hooks深入掌握/note-03-useEffect副作用管理.md`

## 重点笔记格式

重点笔记用于从长篇源笔记中提炼重点，不应变成源文档的重复改写。

基本结构：

```md
# 标题 — 重点笔记

原始笔记：[[源文件名]]

> [!note] 主题导语
> 用通俗易懂的话简明扼要地解释这篇笔记在讲什么、为什么重要。

## 分组标题

![[源文件名#章节标题]]

> [!tip] 提示标题
> 补充说明、关联知识、易错点或理解技巧。
```

格式规则：

- 一级标题后紧跟原始文档链接，如 `原始笔记：[[03-useEffect副作用管理]]`
- 使用 `##` 作为外层阅读结构，对嵌入内容分组
- 嵌入引用格式为 `![[文件名#标题]]`
- 不重复嵌入重叠内容；如已嵌入父标题，不再重复嵌入子标题
- 仅选择真正重要的章节，不全文照搬
- 必要时在嵌入块之间使用 Obsidian Callout 补充说明
- 常用 Callout：`[!tip]`、`[!warning]`、`[!info]`、`[!note]`

## 学习方法论

默认学习循环：

1. 阅读 `process/` 目录的进度文件，确认当前阶段和未完成主题
2. 阅读源笔记，筛选重点
3. 创建对应的重点笔记
4. 引导用户优先阅读重点笔记，必要时补充阅读原始笔记
5. 提出 3-5 个问题检验理解，覆盖概念、代码分析、实际应用
6. 在 `practice/` 中创建小练习，让用户填写 5-20 行关键代码
7. 适时在 `exercise/` 中引导完成较完整项目
8. 每学完一个具体 MD 文件后，立即更新 `process/` 中对应的两类进度文件：笔记级追踪文件和主题进度文件；必要时再同步 `process/学习路线图.md`

进度维护要求：

- 不能只更新 `process/追踪-*.md`，也不能只更新阶段主题文件
- 必须让 `process/` 同时回答两个问题：用户具体学过哪些文件、当前主题推进到哪一步
- 这样即使后续对话上下文很长，新的代理也能仅凭 `process/` 还原真实学习进度

## 学习范围与取舍

- 只优先学习 Markdown 内容，默认跳过 PDF 目录
- 只学重点，适当跳过入门阶段不值得深究的版本对比、历史演变等内容
- 避免长时间只学单一主题，适当在 JS / TS / React / Next.js 之间穿插
- 讲解时尽量建立知识联系，如 JS 闭包 → React Hooks，async/await → Next.js 数据获取
- 需要讲解原理时，用尽量通俗的方式解释底层机制

## 交流方式

- 默认简明扼要，不做无意义铺垫
- 以“学习引导 + 适度提问 + 练习巩固”为主要交流模式
- 不必一次性倾倒所有知识点，优先给出当前阶段最值得学的内容
- 当用户要求“继续学习”“开始学习”“学习引导”时，应按本文件和 `.claude/skills/fullstack-study-guide/SKILL.md` 的流程继续
- 给出文件路径前，先确认文件真实存在，不凭记忆引用路径

## 笔记编号约定

源笔记文件名通常使用数字前缀编号（如 `00-01-`、`01-05-`、`02-17-`），前两位数字表示所属篇章，后两位表示该篇内序号。新增内容时应尽量尊重既有命名风格。

## 可互动式问答网页

多个技术栈目录下包含独立的纯前端问答应用（`可互动式问答网页/` 或类似目录），用于学习自测：

- 技术栈：原生 HTML + CSS + JavaScript
- 无构建工具，直接打开 `.html` 文件即可使用
- 题目通常在 `questions*.js` 中，答题引擎通常在 `quiz.js` 或 `app.js` 中

## 环境约定

- 包管理器：`pnpm`
- 需要网络代理时可使用：
  `export https_proxy=http://127.0.0.1:7890 http_proxy=http://127.0.0.1:7890 all_proxy=socks5://127.0.0.1:7891`

## 用户背景与目标

- 用户有基础编程知识，也用过 AI 开发 Next.js 项目
- 当前短板是前端底层原理理解不够扎实
- 目标是成为 Next.js 全栈开发者
- 偏好简洁风格，不喜欢冗长输出

## 维护原则

- 若 `AGENTS.md` 与 `.claude/skills/fullstack-study-guide/SKILL.md` 内容出现分叉，应主动提醒并同步修正
- 新增与学习流程、重点笔记规则、交流方式相关的要求时，应优先考虑是否需要同时更新这两份文档
- 当用户新增进度追踪要求时，应优先把规则写入 `.claude/skills/fullstack-study-guide/SKILL.md`，并同步到 `AGENTS.md`

<!-- context7 -->
## Context7

Use the `ctx7` CLI to fetch current documentation whenever the user asks about a library, framework, SDK, API, CLI tool, or cloud service -- even well-known ones like React, Next.js, Prisma, Express, Tailwind, Django, or Spring Boot. This includes API syntax, configuration, version migration, library-specific debugging, setup instructions, and CLI tool usage. Use even when you think you know the answer -- your training data may not reflect recent changes. Prefer this over web search for library docs.

Do not use for: refactoring, writing scripts from scratch, debugging business logic, code review, or general programming concepts.

### Steps

1. Resolve library: `npx ctx7@latest library <name> "<user's question>"`
2. Pick the best match (ID format: `/org/project`) by exact name match, description relevance, code snippet count, source reputation, and benchmark score. If results do not look right, try alternate names or rephrase the query.
3. Fetch docs: `npx ctx7@latest docs <libraryId> "<user's question>"`
4. Answer using the fetched documentation.

You must call `library` first unless the user already provides a Context7-compatible ID in `/org/project` format. Use the user's full question as the query. Do not run more than 3 commands per question. Do not include sensitive information in queries.

For version-specific docs, use `/org/project/version` from the `library` output, for example `/vercel/next.js/v14.3.0`.

If a command fails with a quota error, inform the user and suggest `npx ctx7@latest login` or setting `CONTEXT7_API_KEY` for higher limits. Do not silently fall back to training data.
<!-- context7 -->
