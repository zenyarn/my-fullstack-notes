/**
 * 练习 03：React 基础
 *
 * 启动：cd practice/03-react-basics && pnpm dev
 * 然后在浏览器打开显示的地址查看效果
 */

import { useState, useEffect, useRef } from 'react'

// ============================================
// 已完成：用户卡片 + 列表渲染
// ============================================

interface UserCardProps {
  name: string
  age: number
  isOnline: boolean
}

function UserCard({ name, age, isOnline }: UserCardProps) {
  return (
    <div>
      <p>名字: {name}</p>
      <p>年龄: {age}</p>
      <p>在线状态: {isOnline ? '✅' : '⚠️'}</p>
    </div>
  )
}

const users = [
  { id: 1, name: '小明', age: 20, isOnline: true },
  { id: 2, name: '小红', age: 22, isOnline: false },
  { id: 3, name: '小蓝', age: 19, isOnline: true },
]

// ============================================
// 练习 3：计数器组件（State + 事件 + TypeScript）
// ============================================

// 要求：
// 1. 显示当前计数值
// 2. 三个按钮：-1、重置(归零)、+1
// 3. 计数值不能小于 0（最小为 0）
// 4. 当计数值 >= 10 时，数字显示为红色
// 提示：用 useState + 事件处理 + 条件样式

// TODO(human): 实现 Counter 组件
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount(prev => prev + 1)}>+1</button>
      {/* <button onClick={() => count >= 1 ? setCount(prev => prev - 1) : false}>-1</button> */}
      <button onClick={() => setCount(prev => Math.max(0, prev - 1))}>-1</button>
      <button onClick={() => setCount(0)}>重置</button>
      <p style={{color: count >= 10 ? 'red' : 'black'}}>计数：{count}</p>
      {/* {
        count >= 10 ?
        <p style={{color: 'red'}}>计数：{count}</p> :
        <p>计数：{count}</p>
      } */}
    </div>
  )
}

// ============================================
// 练习 4：秒表组件（useEffect + 清理函数）
// ============================================

// 要求：
// 1. 显示已经过的秒数
// 2. 两个按钮：开始/暂停（切换）、重置
// 3. 点击"开始"后每秒 +1，点击"暂停"停止计时
// 4. 重置按钮：停止计时并归零
// 提示：用 useEffect 启动/清理 setInterval，依赖数组里放什么？

// 练习 4（已完成）：秒表 → 重构为自定义 Hook

// TODO(human): 实现 useStopwatch 自定义 Hook
// 把秒表的状态逻辑抽到这里，返回组件需要的数据和操作函数
// 返回值：{ seconds, isRunning, toggle, reset }
function useStopwatch() {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)

  const timerRef = useRef(0)

  const start = () => {
    timerRef.current = setInterval(() => setSeconds(prev => prev + 1), 1000)
    setIsRunning(true)
  }

  const stop = () => {
    clearInterval(timerRef.current)
    setIsRunning(false)
  }

  const toggle = () => {
    isRunning ? 
      stop() :
      start()
  }

  const reset = () => {
    stop()
    setSeconds(0)
  }

  return { seconds , isRunning, toggle, reset }
}

// Stopwatch 组件只负责 UI，逻辑全部来自 useStopwatch
function Stopwatch() {
  const { seconds, isRunning, toggle, reset } = useStopwatch()

  return (
    <div>
      <p>已经过 {seconds} 秒</p>
      <button onClick={toggle}>{isRunning ? "暂停" : "开始"}</button>
      <button onClick={reset}>重置</button>
    </div>
  )
}

// ============================================
// 练习 5：TodoList（组件通信）
// ============================================

// 这个练习包含 3 个组件，演示组件通信：
// - TodoApp（父）：管理 todos 状态
// - TodoInput（子）：输入框 + 添加按钮，子→父通信
// - TodoItem（子）：显示单条 todo + 删除按钮，子→父通信

interface Todo {
  id: number
  text: string
}

// TodoInput：输入新 todo，点击添加时通知父组件
// TODO(human): 实现 TodoInput 组件
// 提示：
// - 接收 onAdd prop（类型：(text: string) => void）
// - 用 useState 管理输入框的值
// - 点击添加按钮时：调用 onAdd(text)，然后清空输入框
// - 输入为空时不允许添加
function TodoInput({ onAdd }: { onAdd: (text: string) => void }) {
  const [text, setText] = useState("")

  return (
    <div>
      <input type = "text" value={text} onChange={(e) => setText(e.target.value)}/>
      {/* <button onClick={() => { text !== "" && onAdd(text) ; setText("") }}>添加</button> */}
      <button onClick={() => { 
        if (text == "") return
        onAdd(text)
        setText("") 
      }}>添加</button>
    </div>
  )
}

// TodoItem：显示一条 todo，点击删除时通知父组件
function TodoItem({ todo, onDelete }: { todo: Todo; onDelete: (id: number) => void }) {
  return (
    <li>
      {todo.text}
      <button onClick={() => onDelete(todo.id)} style={{ marginLeft: 8 }}>删除</button>
    </li>
  )
}

// TodoApp：父组件，管理状态，协调子组件
function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [nextId, setNextId] = useState(1)

  const handleAdd = (text: string) => {
    setTodos(prev => [...prev, { id: nextId, text }])
    setNextId(prev => prev + 1)
  }

  const handleDelete = (id: number) => {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }

  return (
    <div>
      <TodoInput onAdd={handleAdd} />
      {todos.length === 0 ? (
        <p style={{ color: '#999' }}>暂无待办事项</p>
      ) : (
        <ul>
          {todos.map(todo => (
            <TodoItem key={todo.id} todo={todo} onDelete={handleDelete} />
          ))}
        </ul>
      )}
    </div>
  )
}

// ============================================
// App 主组件
// ============================================

export default function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>用户列表</h1>
      {users.map((user) => (
        <UserCard key={user.id} name={user.name} age={user.age} isOnline={user.isOnline} />
      ))}

      <hr style={{ margin: '20px 0' }} />

      <h1>计数器</h1>
      <Counter />

      <hr style={{ margin: '20px 0' }} />

      <h1>秒表</h1>
      <Stopwatch />

      <hr style={{ margin: '20px 0' }} />

      <h1>待办事项</h1>
      <TodoApp />
    </div>
  )
}
