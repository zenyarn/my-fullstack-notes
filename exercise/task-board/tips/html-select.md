# HTML select 下拉选择框

## 基本语法

```html
<select name="status">
  <option value="todo">待办</option>
  <option value="in-progress">进行中</option>
  <option value="done">已完成</option>
</select>
```

- `name`：表单提交时的字段名（Server Action 通过 `formData.get('status')` 获取）
- `value`：每个选项的实际值（提交时发送的值）
- 标签之间的文字：用户看到的显示文本

## 在 React 中做受控组件

```tsx
const [status, setStatus] = useState('todo')

<select name="status" value={status} onChange={(e) => setStatus(e.target.value)}>
  <option value="todo">待办</option>
  <option value="in-progress">进行中</option>
  <option value="done">已完成</option>
</select>
```

和 `<input>` 的受控模式一样：`value` 绑定 state，`onChange` 更新 state。

## 设置默认选中项

受控组件中，`useState` 的初始值就是默认选中的选项：

```tsx
const [status, setStatus] = useState("in-progress"); // 默认选中"进行中"
```
