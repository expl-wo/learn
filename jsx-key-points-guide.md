# JSX 语法重点、常用知识与难点总结

---

## 目录

1. [JSX 本质与编译原理](#1-jsx-本质与编译原理)
2. [JSX 核心语法](#2-jsx-核心语法)
3. [表达式与插值](#3-表达式与插值)
4. [条件渲染](#4-条件渲染)
5. [列表渲染与 key](#5-列表渲染与-key)
6. [事件处理](#6-事件处理)
7. [样式处理](#7-样式处理)
8. [Props 与children](#8-props-与-children)
9. [Fragment](#9-fragment)
10. [组件模式](#10-组件模式)
11. [TypeScript + JSX](#11-typescript--jsx)
12. [Vue 中的 JSX](#12-vue-中的-jsx)
13. [React 中的 JSX](#13-react-中的-jsx)
14. [高级模式与难点](#14-高级模式与难点)
15. [常见陷阱与避坑](#15-常见陷阱与避坑)

---

## 1. JSX 本质与编译原理

### JSX 不是模板，是语法糖

```jsx
// 你写的 JSX
const element = <h1 className="title">Hello, {name}!</h1>

// 编译后（React）—— React.createElement
const element = React.createElement(
  'h1',
  { className: 'title' },
  'Hello, ',
  name,
  '!'
)

// 编译后（Vue）—— h 函数
const element = h('h1', { class: 'title' }, ['Hello, ', name, '!'])
```

### 编译配置

```json
// tsconfig.json
{
  "jsx": "react-jsx",        // React 17+ 新转换（无需 import React）
  // "jsx": "react",         // React 17 以前（需要 import React）
  // "jsx": "preserve",      // 不编译，保留原样
  // "jsx": "vue",           // Vue JSX
}
```

### 核心认知

```
JSX = JavaScript + XML 的语法扩展
- 看起来像 HTML，但本质是 JavaScript 对象
- 最终编译为函数调用（createElement / h）
- 所有 JSX 表达式都返回一个"虚拟 DOM 节点"
- JSX 中只能写表达式，不能写语句
```

---

## 2. JSX 核心语法

### 基本规则

```jsx
// 1. 必须有且仅有一个根元素
// ❌ 错误
return (
  <h1>Title</h1>
  <p>Content</p>
)

// ✅ 正确：用 Fragment 包裹
return (
  <>
    <h1>Title</h1>
    <p>Content</p>
  </>
)

// 2. 所有标签必须闭合
// ❌ <img src="x.jpg">  <br>  <input type="text">
// ✅ <img src="x.jpg" />  <br />  <input type="text" />

// 3. 属性名使用 camelCase
// ❌ <div onclick={fn} class="box" tabindex="0">
// ✅ <div onClick={fn} className="box" tabIndex="0">
```

### HTML 属性 → JSX 属性映射

```
class        → className
for          → htmlFor
tabindex     → tabIndex
readonly     → readOnly
maxlength    → maxLength
colspan      → colSpan
rowspan      → rowSpan
cellpadding  → cellPadding
bgcolor      → bgColor
onclick      → onClick
onchange     → onChange
oninput      → onInput
onsubmit     → onSubmit
autofocus    → autoFocus
autocomplete → autoComplete
```

### Boolean 属性

```jsx
// 布尔属性：省略值等同于 true
<button disabled>不可点击</button>          // disabled={true}
<button disabled={false}>可点击</button>

<input required />                          // required={true}
<input required={isRequired} />
```

---

## 3. 表达式与插值

### 大括号 `{}` 中可以放什么

```jsx
const name = '张三'
const age = 25
const user = { name: '李四', role: 'admin' }

return (
  <div>
    {/* ✅ 变量 */}
    <p>{name}</p>

    {/* ✅ 表达式 */}
    <p>{age + 1}</p>
    <p>{name.toUpperCase()}</p>
    <p>{age >= 18 ? '成年' : '未成年'}</p>

    {/* ✅ 函数调用 */}
    <p>{formatDate(new Date())}</p>
    <p>{name.split('').reverse().join('')}</p>

    {/* ✅ 对象属性 */}
    <p>{user.name}</p>

    {/* ✅ 数组（自动展开） */}
    <ul>{[1, 2, 3].map(n => <li key={n}>{n}</li>)}</ul>

    {/* ✅ JSX 本身也是表达式 */}
    {status === 'loading' && <Spinner />}
    {status === 'error' && <ErrorMessage />}

    {/* ✅ IIFE（立即执行函数）—— 少用 */}
    {(() => {
      const result = complexCalc()
      return <span>{result}</span>
    })()}
  </div>
)
```

### 大括号中不能放什么

```jsx
// ❌ 语句（if/for/while/switch）
{if (show) { <div /> }}        // 语法错误

// ❌ 赋值表达式（虽然语法上可以，但不推荐）
{x = 10}                       // 不推荐

// ❌ 对象字面量（需要用括号包裹）
{{ color: 'red' }}              // 被当成代码块
({ color: 'red' })              // ✅ 正确写法，用在 style 中
```

---

## 4. 条件渲染

### 三种核心模式

```jsx
const { isLoggedIn, role, status } = props

return (
  <div>
    {/* ========== 模式1：逻辑与（&&）========== */}
    {/* 适合"显示/隐藏"场景 */}
    {isLoggedIn && <UserPanel />}
    {/* ⚠️ 注意：0 和 "" 是 falsy 但会被渲染 */}
    {items.length && <List items={items} />}        {/* ❌ length=0 时渲染 0 */}
    {items.length > 0 && <List items={items} />}    {/* ✅ */}

    {/* ========== 模式2：三元表达式（? :）========== */}
    {/* 适合"二选一"场景 */}
    {isLoggedIn ? <Dashboard /> : <LoginButton />}
    {/* 可以嵌套，但不要太深 */}
    {status === 'loading'
      ? <Spinner />
      : status === 'error'
        ? <ErrorDisplay />
        : <Content data={data} />
    }

    {/* ========== 模式3：提前 return ========== */}
    {/* 适合复杂的守卫逻辑，放在函数开头 */}
  </div>
)
```

### 提前 return 模式

```tsx
function UserPage({ user, loading, error }: Props) {
  // 守卫条件提前 return
  if (loading) return <Spinner />
  if (error) return <ErrorDisplay error={error} />
  if (!user) return <NotFound />

  // 主逻辑：此时 TypeScript 知道 user 一定存在
  return (
    <div>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
    </div>
  )
}
```

### 使用辅助函数处理复杂条件

```tsx
function renderContent(status: string) {
  switch (status) {
    case 'loading': return <Spinner />
    case 'error':   return <ErrorDisplay />
    case 'empty':   return <EmptyState />
    case 'success': return <Content />
    default:        return null
  }
}

return <div>{renderContent(status)}</div>
```

---

## 5. 列表渲染与 key

### 基础用法

```jsx
const users = [
  { id: 1, name: '张三', age: 25 },
  { id: 2, name: '李四', age: 30 },
  { id: 3, name: '王五', age: 28 },
]

return (
  <ul>
    {users.map(user => (
      <li key={user.id}>
        <span>{user.name}</span>
        <span>{user.age}岁</span>
      </li>
    ))}
  </ul>
)
```

### key 的核心规则

```
✅ 用唯一的、稳定的标识（如数据库 id）
❌ 不要用数组索引（index）—— 会导致状态错乱
❌ 不要用随机数（Math.random()）—— 每次渲染都变，失去复用意义
❌ 不要用 index 作为 key 在以下场景：
   - 列表项会被重新排序
   - 列表项会被删除/插入
   - 列表项有状态（输入框、选中态等）
```

### key 的本质：帮助 Diff 算法

```jsx
// ❌ 用 index 作 key 的问题
// 列表 [A, B, C] → 删除 A → [B, C]
// index 0: A → B  （React 认为第0项还在，只是内容变了）
// index 1: B → C  （同上）
// index 2: C → 删除
// 结果：如果 B 有输入框，值会保留 A 的值！

// ✅ 用 id 作 key
// React 能精确知道 A 被删除了，B 和 C 只是位置移动
```

### 嵌套列表

```jsx
const categories = [
  { id: 1, name: '前端', articles: [
    { id: 101, title: 'Vue3 入门' },
    { id: 102, title: 'React 实战' },
  ]},
  { id: 2, name: '后端', articles: [
    { id: 201, title: 'Node.js' },
  ]},
]

return (
  <div>
    {categories.map(category => (
      <section key={category.id}>
        <h2>{category.name}</h2>
        {category.articles.map(article => (
          <article key={article.id}>
            <h3>{article.title}</h3>
          </article>
        ))}
      </section>
    ))}
  </div>
)
```

---

## 6. 事件处理

### 基础用法

```jsx
function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div>
      {/* 内联函数（简单场景） */}
      <button onClick={() => setCount(c => c + 1)}>+1</button>

      {/* 引用函数（推荐） */}
      <button onClick={handleClick}>点击</button>

      {/* 传参 */}
      <button onClick={(e) => handleDelete(id, e)}>删除</button>
      <button onClick={handleDelete.bind(null, id)}>删除（bind 方式）</button>
    </div>
  )
}
```

### 事件对象

```tsx
function Form() {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()    // 阻止默认行为
    e.stopPropagation()   // 阻止冒泡
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    console.log(e.target.value)  // 输入值
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      e.preventDefault()
      submit()
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input onChange={handleChange} onKeyDown={handleKeyDown} />
    </form>
  )
}
```

### React 事件 vs 原生事件

```
React 合成事件（SyntheticEvent）
├── 跨浏览器一致性封装
├── 事件委托到根节点（React 17+）或 document（React 16）
├── 事件池化（React 16，React 17 已移除）
└── 事件名 camelCase

原生事件
├── addEventListener 绑定
├── 冒泡顺序：原生事件先 → React 合成事件后
└── e.nativeEvent 获取原生事件对象
```

### 执行顺序

```jsx
function App() {
  useEffect(() => {
    // 原生事件：绑定在 document 上
    document.addEventListener('click', () => {
      console.log('1. 原生 document click')
    })
  }, [])

  function handleClick() {
    console.log('2. React 合成事件')
  }

  return <div onClick={handleClick}>Click me</div>
}

// 点击 div 输出顺序：
// 2. React 合成事件（冒泡到根节点触发）
// 1. 原生 document click（document 上的监听器）
// 注意：React 17+ 事件委托到 root 节点而非 document
```

---

## 7. 样式处理

### className 字符串

```jsx
// 基础
<div className="container">...</div>

// 模板字符串拼接
<div className={`box ${isActive ? 'active' : ''}`}>

// 数组 join
<div className={['box', isActive && 'active'].filter(Boolean).join(' ')}>

// clsx / classnames 库（推荐）
import clsx from 'clsx'
<div className={clsx('box', { active: isActive, disabled: isDisabled })}>

// classnames 库
import cn from 'classnames'
<div className={cn('box', { active: isActive })}>
```

### inline style

```jsx
// ⚠️ style 值必须是对象，属性名 camelCase
<div style={{
  backgroundColor: 'red',        // 不是 background-color
  fontSize: 16,                   // 自动加 px（字符串数字除外）
  marginTop: '2rem',
  opacity: 0.8,
  WebkitTransition: 'all 0.3s',  // 浏览器前缀大写
}}>

// 动态样式
<div style={{
  width: `${percent}%`,
  transform: `translateX(${offset}px)`,
  color: isValid ? 'green' : 'red',
}}>

// CSS 变量
<div style={{
  '--custom-color': themeColor,
  '--custom-spacing': '16px',
} as React.CSSProperties}>
```

### CSS Modules

```tsx
import styles from './Button.module.css'

function Button({ variant }: { variant: 'primary' | 'secondary' }) {
  return (
    <button className={`${styles.btn} ${styles[variant]}`}>
      Click me
    </button>
  )
}
```

### CSS-in-JS（styled-components）

```tsx
import styled from 'styled-components'

const Button = styled.button<{ $primary?: boolean }>`
  padding: 8px 16px;
  border-radius: 4px;
  background: ${props => props.$primary ? '#667eea' : '#fff'};
  color: ${props => props.$primary ? '#fff' : '#333'};
  &:hover {
    opacity: 0.9;
  }
`

// 使用
<Button $primary>主要按钮</Button>
<Button>次要按钮</Button>
```

---

## 8. Props 与 children

### Props 传递

```tsx
interface CardProps {
  title: string
  content: string
  isActive?: boolean
  onClick?: () => void
}

function Card({ title, content, isActive = false, onClick }: CardProps) {
  return (
    <div className={`card ${isActive ? 'active' : ''}`} onClick={onClick}>
      <h2>{title}</h2>
      <p>{content}</p>
    </div>
  )
}

// 使用
<Card title="标题" content="内容" isActive onClick={() => {}} />
```

### children —— 组件的内容插槽

```tsx
// 基础用法
interface LayoutProps {
  children: React.ReactNode
}

function Layout({ children }: LayoutProps) {
  return (
    <div className="layout">
      <header>Header</header>
      <main>{children}</main>
      <footer>Footer</footer>
    </div>
  )
}

// 使用
<Layout>
  <h1>页面内容</h1>
  <p>这里是 children</p>
</Layout>
```

### 多个插槽（命名 children）

```tsx
interface PageProps {
  header: React.ReactNode
  children: React.ReactNode
  footer?: React.ReactNode
}

function Page({ header, children, footer }: PageProps) {
  return (
    <div>
      <header>{header}</header>
      <main>{children}</main>
      {footer && <footer>{footer}</footer>}
    </div>
  )
}

// 使用
<Page
  header={<nav>导航</nav>}
  footer={<p>版权信息</p>}
>
  <p>主内容</p>
</Page>
```

### Props 展开与剩余

```tsx
const props = { id: 1, name: '张三', age: 25 }

// 展开传递
<UserCard {...props} />

// 剩余 props
function Button({ children, ...rest }: ButtonProps) {
  return <button {...rest}>{children}</button>
}
// rest 包含除 children 外的所有 props（如 onClick, className, disabled 等）

// 提取特定 prop，其余传递
function Input({ label, ...inputProps }: InputProps) {
  return (
    <label>
      <span>{label}</span>
      <input {...inputProps} />
    </label>
  )
}
```

---

## 9. Fragment

### 为什么需要 Fragment

```jsx
// ❌ 多根元素报错
return (
  <td>Hello</td>
  <td>World</td>
)

// ✅ 用 div 包裹—— 但会多一个 DOM 节点
return (
  <div>
    <td>Hello</td>
    <td>World</td>
  </div>
)

// ✅ 用 Fragment—— 不产生额外 DOM 节点
return (
  <>
    <td>Hello</td>
    <td>World</td>
  </>
)

// 需要 key 时用完整写法
return (
  <React.Fragment key={item.id}>
    <dt>{item.term}</dt>
    <dd>{item.description}</dd>
  </React.Fragment>
)
```

---

## 10. 组件模式

### 函数组件

```tsx
// 基础函数组件
interface GreetingProps {
  name: string
}

function Greeting({ name }: GreetingProps) {
  return <h1>Hello, {name}!</h1>
}

// 箭头函数组件
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <h1>Hello, {name}!</h1>
}

// ⚠️ React.FC 的缺点：children 需要手动声明，泛型支持差
// 推荐使用普通函数 + 类型注解
```

### 泛型组件

```tsx
// 泛型列表组件
interface ListProps<T> {
  items: T[]
  renderItem: (item: T, index: number) => React.ReactNode
  keyExtractor: (item: T) => string | number
}

function List<T>({ items, renderItem, keyExtractor }: ListProps<T>) {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={keyExtractor(item)}>
          {renderItem(item, index)}
        </li>
      ))}
    </ul>
  )
}

// 使用—— T 自动推断为 User
<List
  items={users}
  renderItem={(user) => <span>{user.name}</span>}
  keyExtractor={(user) => user.id}
/>
```

### 高阶组件（HOC）

```tsx
// withAuth：给组件注入认证信息
function withAuth<P extends object>(
  WrappedComponent: React.ComponentType<P>
) {
  return function AuthenticatedComponent(props: P) {
    const { user, loading } = useAuth()

    if (loading) return <Spinner />
    if (!user) return <Navigate to="/login" />

    return <WrappedComponent {...props} user={user} />
  }
}

// 使用
const ProtectedDashboard = withAuth(Dashboard)
```

### Render Props

```tsx
// 将渲染逻辑通过 props 传入
interface MouseProps {
  render: (state: { x: number; y: number }) => React.ReactNode
}

function Mouse({ render }: MouseProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handler = (e: MouseEvent) => setPosition({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  return <>{render(position)}</>
}

// 使用
<Mouse render={({ x, y }) => (
  <h1>鼠标位置: {x}, {y}</h1>
)} />
```

---

## 11. TypeScript + JSX

### 常用类型

```tsx
// 基础类型
const element: JSX.Element = <div>Hello</div>
const node: React.ReactNode = <div /> | 'text' | 123 | null | undefined | []
const element2: React.ReactElement = <div>严格类型，必须有 type 和 props</div>

// Props 类型
interface ButtonProps {
  children: React.ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'danger'  // 联合类型
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
}

// 事件类型
function Form() {
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {}
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {}
  const onClick = (e: React.MouseEvent<HTMLButtonElement>) => {}
  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {}
  const onDrag = (e: React.DragEvent<HTMLDivElement>) => {}
  const onFocus = (e: React.FocusEvent<HTMLInputElement>) => {}
}
```

### Ref 类型

```tsx
// DOM Ref
const inputRef = useRef<HTMLInputElement>(null)
<input ref={inputRef} />
// 使用: inputRef.current?.focus()

// 组件 Ref
const childRef = useRef<ChildHandle>(null)

// forwardRef
const Input = forwardRef<HTMLInputElement, InputProps>(
  (props, ref) => <input ref={ref} {...props} />
)

// useImperativeHandle —— 暴露特定的方法
interface ChildHandle {
  focus: () => void
  scrollIntoView: () => void
}

const Child = forwardRef<ChildHandle, ChildProps>((props, ref) => {
  const divRef = useRef<HTMLDivElement>(null)

  useImperativeHandle(ref, () => ({
    focus: () => divRef.current?.focus(),
    scrollIntoView: () => divRef.current?.scrollIntoView(),
  }))

  return <div ref={divRef}>{props.children}</div>
})
```

### 组件类型工具

```tsx
// 获取组件的 Props 类型
type MyComponentProps = React.ComponentProps<typeof MyComponent>
type MyComponentProps2 = React.ComponentProps<'div'>  // 原生元素 props

// 获取 HTML 元素属性类型
type InputProps = React.InputHTMLAttributes<HTMLInputElement>
type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>

// 继承原生元素属性
interface CustomInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
}

function CustomInput({ label, error, ...inputProps }: CustomInputProps) {
  return (
    <label>
      <span>{label}</span>
      <input {...inputProps} />
      {error && <span className="error">{error}</span>}
    </label>
  )
}
```

---

## 12. Vue 中的 JSX

### 基础语法差异

```tsx
// Vue JSX 使用 h 函数（自动注入）
import { defineComponent } from 'vue'

export default defineComponent({
  setup() {
    const count = ref(0)

    // Vue JSX 特有写法
    return () => (
      <div>
        {/* 指令 */}
        <div v-show={count.value > 0}>显示条件</div>
        <div v-if={count.value > 0}>条件渲染</div>

        {/* v-model */}
        <input v-model={count.value} />
        {/* 具名 v-model */}
        <MyInput v-model:value={count.value} />

        {/* v-for */}
        {items.value.map(item => (
          <div key={item.id}>{item.name}</div>
        ))}

        {/* 事件：支持 camelCase 和 onXxx */}
        <button onClick={handleClick}>点击</button>
        <button on-click={handleClick}>点击</button>

        {/* 修饰符 */}
        <form onSubmit.prevent={handleSubmit}>
          <input onInput.stop={handleInput} />
        </form>

        {/* 插槽 */}
        <MyComponent>
          {{ default: () => <div>默认插槽</div> }}
          {{ header: () => <div>头部插槽</div> }}
        </MyComponent>

        {/* 作用域插槽 */}
        <List items={items.value}>
          {{ item: (slotProps: { item: Item }) => (
            <span>{slotProps.item.name}</span>
          )}}
        </List>

        {/* v-slots（推荐） */}
        <MyComponent v-slots={{
          default: () => <div>默认</div>,
          header: () => <div>头部</div>,
        }} />
      </div>
    )
  }
})
```

### Vue JSX 与 React JSX 核心差异

```
┌──────────────┬──────────────────────┬──────────────────────┐
│   特性       │   Vue JSX            │   React JSX          │
├──────────────┼──────────────────────┼──────────────────────┤
│ class        │ class="xxx"          │ className="xxx"      │
│ style        │ style={{ color: x }} │ style={{ color: x }} │
│ 事件         │ onClick / on-click   │ onClick              │
│ v-model      │ v-model={val}        │ value + onChange     │
│ 条件渲染     │ v-if / v-show        │ && / 三元            │
│ 列表渲染     │ v-for / map          │ map                  │
│ 插槽         │ v-slots / 对象语法   │ children / render    │
│ 指令         │ v-show / v-memo      │ 无（纯 JS）          │
│ ref 模板引用 │ ref={elRef}          │ ref={elRef}          │
│ key          │ key={id}             │ key={id}             │
│ Fragment     │ <>                   │ <>                   │
└──────────────┴──────────────────────┴──────────────────────┘
```

### Vue 3 函数式组件 + JSX

```tsx
import { defineComponent, PropType } from 'vue'

interface Item {
  id: number
  title: string
  status: 'active' | 'archived'
}

export default defineComponent({
  name: 'ItemList',
  props: {
    items: {
      type: Array as PropType<Item[]>,
      required: true,
    },
    filter: {
      type: String as PropType<'all' | 'active' | 'archived'>,
      default: 'all',
    },
  },
  emits: {
    select: (id: number) => true,
    delete: (id: number) => true,
  },
  setup(props, { emit, slots }) {
    const filteredItems = computed(() => {
      if (props.filter === 'all') return props.items
      return props.items.filter(i => i.status === props.filter)
    })

    return () => (
      <div class="item-list">
        {filteredItems.value.length === 0 ? (
          <div class="empty">
            {slots.empty ? slots.empty() : <p>暂无数据</p>}
          </div>
        ) : (
          filteredItems.value.map(item => (
            <div
              key={item.id}
              class={['item', `item--${item.status}`]}
              onClick={() => emit('select', item.id)}
            >
              {slots.default
                ? slots.default({ item })
                : <span>{item.title}</span>
              }
              <button
                class="delete-btn"
                onClick={(e: Event) => {
                  e.stopPropagation()
                  emit('delete', item.id)
                }}
              >
                删除
              </button>
            </div>
          ))
        )}
      </div>
    )
  },
})
```

---

## 13. React 中的 JSX

### Hooks + JSX

```tsx
function UserProfile({ userId }: { userId: number }) {
  // 状态
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // 副作用
  useEffect(() => {
    let cancelled = false
    setLoading(true)

    fetchUser(userId)
      .then(data => { if (!cancelled) setUser(data) })
      .catch(err => { if (!cancelled) setError(err.message) })
      .finally(() => { if (!cancelled) setLoading(false) })

    return () => { cancelled = true }
  }, [userId])

  // 提前 return
  if (loading) return <Spinner />
  if (error) return <ErrorDisplay message={error} />
  if (!user) return <NotFound />

  return (
    <div className="profile">
      <Avatar src={user.avatar} alt={user.name} />
      <h1>{user.name}</h1>
      <p>{user.bio}</p>
    </div>
  )
}
```

### 自定义 Hook + JSX

```tsx
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}

// 使用
function SearchBox() {
  const [keyword, setKeyword] = useState('')
  const debouncedKeyword = useDebounce(keyword, 300)

  useEffect(() => {
    if (debouncedKeyword) {
      searchAPI(debouncedKeyword)
    }
  }, [debouncedKeyword])

  return (
    <input
      value={keyword}
      onChange={e => setKeyword(e.target.value)}
      placeholder="搜索..."
    />
  )
}
```

---

## 14. 高级模式与难点

### 14.1 renderProps 与 children as function

```tsx
// children 作为函数 —— 将渲染逻辑交给父组件控制
interface DataFetcherProps<T> {
  url: string
  children: (state: {
    data: T | null
    loading: boolean
    error: Error | null
  }) => React.ReactNode
}

function DataFetcher<T>({ url, children }: DataFetcherProps<T>) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    fetch(url)
      .then(r => r.json())
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [url])

  return <>{children({ data, loading, error })}</>
}

// 使用 —— 完全自定义渲染
<DataFetcher<User[]> url="/api/users">
  {({ data, loading, error }) => {
    if (loading) return <Spinner />
    if (error) return <ErrorDisplay />
    return <UserList users={data!} />
  }}
</DataFetcher>
```

### 14.2 复合组件（Compound Components）

```tsx
// 通过 context 共享状态，子组件配合使用
const TabsContext = createContext<{
  activeTab: string
  setActiveTab: (tab: string) => void
} | null>(null)

function useTabs() {
  const ctx = useContext(TabsContext)
  if (!ctx) throw new Error('Tabs compound components must be used inside <Tabs>')
  return ctx
}

function Tabs({ defaultTab, children }: { defaultTab: string; children: React.ReactNode }) {
  const [activeTab, setActiveTab] = useState(defaultTab)
  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div className="tabs">{children}</div>
    </TabsContext.Provider>
  )
}

function TabList({ children }: { children: React.ReactNode }) {
  return <div className="tab-list">{children}</div>
}

function Tab({ value, children }: { value: string; children: React.ReactNode }) {
  const { activeTab, setActiveTab } = useTabs()
  return (
    <button
      className={`tab ${activeTab === value ? 'active' : ''}`}
      onClick={() => setActiveTab(value)}
    >
      {children}
    </button>
  )
}

function TabPanel({ value, children }: { value: string; children: React.ReactNode }) {
  const { activeTab } = useTabs()
  return activeTab === value ? <div className="tab-panel">{children}</div> : null
}

// 使用——语义清晰
<Tabs defaultTab="profile">
  <TabList>
    <Tab value="profile">个人资料</Tab>
    <Tab value="settings">设置</Tab>
    <Tab value="security">安全</Tab>
  </TabList>
  <TabPanel value="profile"><ProfileForm /></TabPanel>
  <TabPanel value="settings"><SettingsForm /></TabPanel>
  <TabPanel value="security"><SecurityForm /></TabPanel>
</Tabs>
```

### 14.3 受控 vs 非受控组件

```tsx
// ====== 受控组件：状态由 React 管理 ======
function ControlledInput() {
  const [value, setValue] = useState('')

  return (
    <input
      value={value}
      onChange={e => setValue(e.target.value)}
    />
  )
  // value 始终由 state 驱动，可以在 onChange 中做验证
}

// ====== 非受控组件：状态由 DOM 管理 ======
function UncontrolledInput() {
  const inputRef = useRef<HTMLInputElement>(null)

  function handleSubmit() {
    console.log(inputRef.current?.value) // 需要时从 DOM 读取
  }

  return (
    <>
      <input ref={inputRef} defaultValue="初始值" />
      <button onClick={handleSubmit}>提交</button>
    </>
  )
}

// ====== 选择指南 ======
// 受控：需要实时验证、格式化输入、条件禁用提交
// 非受控：文件上传、简单表单、与第三方库集成
```

### 14.4 错误边界（Error Boundary）

```tsx
// 错误边界必须是类组件
interface ErrorBoundaryState {
  hasError: boolean
  error: Error | null
}

class ErrorBoundary extends React.Component<
  { fallback?: React.ReactNode; children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false, error: null }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo)
    // 可以上报错误到监控服务
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="error-boundary">
          <h2>出了点问题</h2>
          <p>{this.state.error?.message}</p>
          <button onClick={() => this.setState({ hasError: false, error: null })}>
            重试
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

// 使用
<ErrorBoundary fallback={<ErrorDisplay />}>
  <MyComponent />
</ErrorBoundary>
```

### 14.5 Portals

```tsx
// 将子组件渲染到 DOM 的其他位置
function Modal({ children, isOpen, onClose }: ModalProps) {
  if (!isOpen) return null

  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        {children}
      </div>
    </div>,
    document.body  // 渲染到 body 下
  )
}
```

### 14.6 动态组件

```tsx
// 根据字符串渲染不同组件
const componentMap: Record<string, React.ComponentType<any>> = {
  text: TextWidget,
  image: ImageWidget,
  video: VideoWidget,
  chart: ChartWidget,
}

function DynamicWidget({ type, ...props }: { type: string } & Record<string, any>) {
  const Component = componentMap[type]
  if (!Component) return <div>未知组件类型: {type}</div>
  return <Component {...props} />
}
```

### 14.7 性能优化模式

```tsx
import { memo, useMemo, useCallback } from 'react'

// 1. React.memo —— 跳过不必要的重渲染
const ExpensiveItem = memo(function ExpensiveItem({
  item,
  onSelect,
}: {
  item: Item
  onSelect: (id: number) => void
}) {
  console.log('ExpensiveItem rendered', item.id)
  return <div onClick={() => onSelect(item.id)}>{item.title}</div>
})

// 2. useMemo —— 缓存计算结果
function SearchResults({ items, keyword }: Props) {
  const filtered = useMemo(
    () => items.filter(i => i.title.includes(keyword)),
    [items, keyword]  // 只在 items 或 keyword 变化时重新计算
  )
  return <List items={filtered} />
}

// 3. useCallback —— 缓存函数引用
function Parent() {
  const [count, setCount] = useState(0)

  // ❌ 每次渲染都创建新函数 → 子组件 memo 失效
  // const handleClick = (id: number) => { ... }

  // ✅ 用 useCallback 缓存
  const handleClick = useCallback((id: number) => {
    console.log('clicked', id)
  }, []) // 依赖不变则函数引用不变

  return <ExpensiveList onClick={handleClick} />
}

// 4. 惰性初始化 state
function ExpensiveInit() {
  // ❌ 每次渲染都执行 expensiveCalc()
  // const [data, setData] = useState(expensiveCalc())

  // ✅ 传入函数，只在首次渲染执行
  const [data, setData] = useState(() => expensiveCalc())
}
```

---

## 15. 常见陷阱与避坑

### 15.1 && 渲染陷阱

```tsx
// ❌ 0 会被渲染出来
{items.length && <List items={items} />}
// 当 items 为空数组时，页面会显示 "0"

// ✅ 正确写法
{items.length > 0 && <List items={items} />}
{!!items.length && <List items={items} />}
{items.length ? <List items={items} /> : null}
```

### 15.2 闭包陷阱（Stale Closure）

```tsx
function Counter() {
  const [count, setCount] = useState(0)

  // ❌ 闭包陷阱：handleClick 中的 count 永远是 0
  const handleClick = () => {
    setTimeout(() => {
      console.log(count) // 永远是 0
    }, 1000)
  }

  // ✅ 使用函数式更新
  const handleClickFixed = () => {
    setTimeout(() => {
      setCount(prev => prev + 1) // 基于最新值更新
    }, 1000)
  }

  // ✅ 使用 useRef 保存最新值
  const countRef = useRef(count)
  countRef.current = count

  const handleClickRef = () => {
    setTimeout(() => {
      console.log(countRef.current) // 始终是最新值
    }, 1000)
  }
}
```

### 15.3 key 陷阱

```tsx
// ❌ 用 index 作 key 导致状态错乱
{items.map((item, index) => (
  <Item key={index} {...item} />  // 列表顺序变化时状态错位
))}

// ❌ 用 Math.random 作 key
{items.map(item => (
  <Item key={Math.random()} {...item} />  // 每次渲染 key 不同，组件无法复用
))}

// ✅ 用稳定唯一的 id
{items.map(item => (
  <Item key={item.id} {...item} />
))}
```

### 15.4 事件处理中的 this（类组件）

```tsx
class Button extends React.Component {
  // ❌ 回调中 this 为 undefined
  handleClick() {
    console.log(this.props.text) // TypeError: Cannot read property 'props'
  }

  // ✅ 方式1：构造函数中 bind
  constructor(props) {
    super(props)
    this.handleClick = this.handleClick.bind(this)
  }

  // ✅ 方式2：类字段 + 箭头函数（推荐）
  handleClick = () => {
    console.log(this.props.text)
  }
}
```

### 15.5 setState 异步陷阱

```tsx
function Counter() {
  const [count, setCount] = useState(0)

  const handleClick = () => {
    // ❌ 连续 setState，只生效最后一次
    setCount(count + 1)  // 0 + 1 = 1
    setCount(count + 1)  // 0 + 1 = 1（count 还没更新）
    setCount(count + 1)  // 0 + 1 = 1
    // 最终 count = 1

    // ✅ 使用函数式更新
    setCount(prev => prev + 1)  // 0 + 1 = 1
    setCount(prev => prev + 1)  // 1 + 1 = 2
    setCount(prev => prev + 1)  // 2 + 1 = 3
    // 最终 count = 3
  }
}
```

### 15.6 对象/数组引用比较

```tsx
function Parent() {
  const [filters, setFilters] = useState({ status: 'active' })

  // ❌ 每次渲染创建新对象/数组 → memo 失效
  return <ChildComp items={[1, 2, 3]} style={{ color: 'red' }} />

  // ✅ 常量提取到组件外
  const items = [1, 2, 3]
  const style = { color: 'red' }
  return <ChildComp items={items} style={style} />

  // ✅ 或用 useMemo
  const memoItems = useMemo(() => [1, 2, 3], [])
  const memoStyle = useMemo(() => ({ color: 'red' }), [])
  return <ChildComp items={memoItems} style={memoStyle} />
}
```

### 15.7 dangerouslySetInnerHTML

```tsx
// 插入原始 HTML（XSS 风险！）
const htmlContent = '<p style="color:red">Hello</p>'

// React 写法
<div dangerouslySetInnerHTML={{ __html: htmlContent }} />

// Vue JSX 写法
<div domPropsInnerHTML={htmlContent} />

// ⚠️ 一定要对 HTML 做消毒处理
import DOMPurify from 'dompurify'
<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(htmlContent) }} />
```

### 15.8 子组件 re-render 优化

```tsx
// 场景：父组件频繁更新，子组件不需要更新

// ❌ 子组件每次都 re-render
function Parent() {
  const [count, setCount] = useState(0)
  return (
    <div>
      <button onClick={() => setCount(c => c + 1)}>+1</button>
      <p>{count}</p>
      <StaticChild />  {/* count 变化时也会 re-render */}
    </div>
  )
}

// ✅ 方案1：React.memo
const StaticChild = memo(function StaticChild() {
  return <div>静态内容</div>
})

// ✅ 方案2：将状态下移
function Parent() {
  return (
    <div>
      <CounterSection />  {/* 状态在这个组件内部 */}
      <StaticChild />
    </div>
  )
}

// ✅ 方案3：children 作为 slot
function CounterWrapper({ children }: { children: React.ReactNode }) {
  const [count, setCount] = useState(0)
  return (
    <div>
      <button onClick={() => setCount(c => c + 1)}>+1</button>
      <p>{count}</p>
      {children}  {/* children 不会因为 count 变化而 re-render */}
    </div>
  )
}
```

---

## 速查表

### JSX 快速对照表

| 操作 | React JSX | Vue JSX |
|------|-----------|---------|
| 类名 | `className="box"` | `class="box"` |
| 内联样式 | `style={{ color: 'red' }}` | `style={{ color: 'red' }}` |
| 点击事件 | `onClick={fn}` | `onClick={fn}` / `on-click={fn}` |
| 双向绑定 | `value={v} onChange={fn}` | `v-model={v}` |
| 条件渲染 | `{show && <Comp />}` | `v-if={show}` / `{show && <Comp />}` |
| 列表渲染 | `{list.map(i => ...)}` | `v-for` / `{list.map(i => ...)}` |
| 插槽 | `{children}` | `v-slots={{ default: ... }}` |
| Ref | `ref={elRef}` | `ref={elRef}` |
| key | `key={id}` | `key={id}` |
| Fragment | `<>...</>` | `<>...</>` |
| 原生 HTML | `dangerouslySetInnerHTML` | `domPropsInnerHTML` |

### 事件类型速查

| 事件 | TypeScript 类型 |
|------|----------------|
| 点击 | `React.MouseEvent<T>` |
| 改变 | `React.ChangeEvent<T>` |
| 提交 | `React.FormEvent<T>` |
| 键盘 | `React.KeyboardEvent<T>` |
| 拖拽 | `React.DragEvent<T>` |
| 焦点 | `React.FocusEvent<T>` |
| 滚动 | `React.UIEvent<T>` |
| 剪切板 | `React.ClipboardEvent<T>` |
| 动画 | `React.AnimationEvent<T>` |
| 过渡 | `React.TransitionEvent<T>` |

---

> **总结**：JSX 的本质是 `createElement/h` 函数调用的语法糖。掌握其编译原理、表达式规则、条件/列表渲染模式、事件系统、TypeScript 类型约束是基础；复合组件、Render Props、错误边界、性能优化（memo/useMemo/useCallback）是进阶重点；闭包陷阱、key 陷阱、setState 异步、引用比较等是需要刻意避开的常见坑。
