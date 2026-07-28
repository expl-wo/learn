# Vue 3 重难点知识总结与示例代码

---

## 目录

1. [响应式系统：ref vs reactive 深度对比](#1-响应式系统ref-vs-reactive-深度对比)
2. [响应式原理：Proxy 与依赖追踪](#2-响应式原理proxy-与依赖追踪)
3. [computed 与 watch 的底层机制](#3-computed-与-watch-的底层机制)
4. [组合式函数（Composables）设计模式](#4-组合式函数composables设计模式)
5. [provide / inject 依赖注入](#5-provide--inject-依赖注入)
6. [Teleport、Suspense 与异步组件](#6-teleportsuspense-与异步组件)
7. [高级 Slot：作用域插槽与渲染函数](#7-高级-slot作用域插槽与渲染函数)
8. [自定义 v-model 与多绑定](#8-自定义-v-model-与多绑定)
9. [自定义指令](#9-自定义指令)
10. [性能优化：shallowRef / markRaw / v-memo](#10-性能优化shallowref--markraw--v-memo)
11. [TypeScript 深度集成](#11-typescript-深度集成)
12. [Pinia 状态管理最佳实践](#12-pinia-状态管理最佳实践)
13. [路由守卫与元信息](#13-路由守卫与元信息)
14. [KeepAlive 组件缓存策略](#14-keepalive-组件缓存策略)
15. [常见陷阱与避坑指南](#15-常见陷阱与避坑指南)

---

## 1. 响应式系统：ref vs reactive 深度对比

### 核心区别

| 特性 | `ref` | `reactive` |
|------|-------|-----------|
| 适用类型 | 任意类型（含基本类型） | 仅对象类型 |
| 访问方式 | `.value`（模板中自动解包） | 直接访问属性 |
| 丢失响应性 | 重新赋值不会丢失 | 解构/重新赋值会丢失 |
| 替换整个值 | 可以 `ref.value = newVal` | 不可以，需要 `Object.assign` |
| DOM 绑定 | 模板中自动解包，无需 `.value` | 直接绑定 |

### 示例代码

```vue
<template>
  <div>
    <p>ref 计数: {{ count }}</p>
    <p>reactive 用户: {{ user.name }} - {{ user.age }}</p>
    <p>解构后丢失响应: {{ name }} (不会更新)</p>
    <p>toRefs 解构: {{ nameRef }} - {{ ageRef }} (正常更新)</p>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, toRefs, toRef } from 'vue'

// ====== ref：基本类型和引用类型都适用 ======
const count = ref(0)
// 在 JS 中需要 .value
count.value++
// 在模板中自动解包，直接用 count

// ====== reactive：仅限对象类型 ======
const user = reactive({ name: '张三', age: 25 })
user.age++ // 直接访问，无需 .value

// ❌ 陷阱1：解构会丢失响应性
let { name } = user  // name 是普通字符串，不再响应

// ✅ 解决：使用 toRefs
const { name: nameRef, age: ageRef } = toRefs(user)  // 变成 ref，保持响应

// ❌ 陷阱2：直接替换整个 reactive 对象
// user = { name: '李四', age: 30 }  // 丢失响应！

// ✅ 解决：使用 Object.assign
Object.assign(user, { name: '李四', age: 30 })

// ✅ 解决：使用 toRef 对单个属性创建 ref
const ageRef = toRef(user, 'age')
</script>
```

### 最佳实践

```
- 基本类型 → 用 ref
- 对象类型且不会替换整体 → 用 reactive
- 对象类型可能替换整体 → 用 ref({ ... })
- 从 reactive 解构属性 → 用 toRefs / toRef
```

---

## 2. 响应式原理：Proxy 与依赖追踪

### 核心机制

Vue 3 使用 ES6 `Proxy` 替代 Vue 2 的 `Object.defineProperty`，实现了：
- 对动态添加属性的拦截（无需 `$set`）
- 对数组索引和 length 的拦截
- 对 Map/Set 的拦截（通过 `reactive` 的集合类型处理）

### 手写简易响应式

```typescript
// 简化版 reactive 实现
const targetMap = new WeakMap() // 存储依赖关系
let activeEffect: Function | null = null

function effect(fn: Function) {
  activeEffect = fn
  fn() // 立即执行，触发 getter 收集依赖
  activeEffect = null
}

function track(target: object, key: string | symbol) {
  if (!activeEffect) return
  let depsMap = targetMap.get(target)
  if (!depsMap) {
    depsMap = new Map()
    targetMap.set(target, depsMap)
  }
  let dep = depsMap.get(key)
  if (!dep) {
    dep = new Set()
    depsMap.set(key, dep)
  }
  dep.add(activeEffect)
}

function trigger(target: object, key: string | symbol) {
  const depsMap = targetMap.get(target)
  if (!depsMap) return
  const dep = depsMap.get(key)
  if (dep) {
    dep.forEach((effect: Function) => effect())
  }
}

function reactive<T extends object>(target: T): T {
  return new Proxy(target, {
    get(obj, key) {
      track(obj, key) // 收集依赖
      return obj[key]
    },
    set(obj, key, value) {
      obj[key] = value
      trigger(obj, key) // 触发更新
      return true
    }
  })
}

// ====== 使用示例 ======
const state = reactive({ count: 0 })

effect(() => {
  console.log('count 变化了:', state.count) // 初始执行一次
})

state.count = 1  // 自动触发 effect，输出 "count 变化了: 1"
state.count = 2  // 自动触发 effect，输出 "count 变化了: 2"
```

### ref 的实现原理

```typescript
// 简化版 ref 实现
function ref<T>(value: T) {
  return {
    get value() {
      track(this, 'value')
      return value
    },
    set value(newVal) {
      value = newVal
      trigger(this, 'value')
    }
  }
}
```

---

## 3. computed 与 watch 的底层机制

### computed：懒计算 + 缓存

```vue
<script setup lang="ts">
import { ref, computed } from 'vue'

const firstName = ref('张')
const lastName = ref('三')

// ✅ computed 有缓存：只在依赖变化时重新计算
const fullName = computed(() => {
  console.log('computed 被执行') // 只在 firstName/lastName 变化时打印
  return firstName.value + lastName.value
})

// ✅ 可写 computed
const fullNameWritable = computed({
  get: () => firstName.value + lastName.value,
  set: (val: string) => {
    firstName.value = val[0]
    lastName.value = val.slice(1)
  }
})

fullNameWritable.value = '李四' // 触发 set
</script>
```

### watch vs watchEffect

```vue
<script setup lang="ts">
import { ref, watch, watchEffect } from 'vue'

const keyword = ref('')
const page = ref(1)
const data = ref<any[]>([])

// ====== watch：明确指定监听源 ======
// 1. 监听单个 ref
watch(keyword, (newVal, oldVal) => {
  console.log('keyword 变化:', oldVal, '→', newVal)
})

// 2. 监听多个源（任一变化都触发）
watch([keyword, page], ([newKeyword, newPage], [oldKeyword, oldPage]) => {
  console.log('keyword 或 page 变化了')
  fetchData(newKeyword, newPage)
})

// 3. 监听 reactive 对象的某个属性（用 getter 函数）
const state = reactive({ user: { name: '张三' } })
watch(
  () => state.user.name,  // ✅ getter 函数
  (newName) => console.log('name 变化:', newName)
)

// 4. 深度监听
watch(
  () => state.user,
  (newUser) => console.log('user 对象变化:', newUser),
  { deep: true }  // ⚠️ 性能开销大，谨慎使用
)

// 5. 立即执行
watch(
  keyword,
  (newVal) => fetchData(newVal, page.value),
  { immediate: true }  // 创建时立即执行一次
)

// ====== watchEffect：自动追踪依赖 ======
// 不需要指定监听源，自动追踪回调中使用到的响应式数据
watchEffect(() => {
  // 自动追踪 keyword.value 和 page.value
  console.log('执行搜索:', keyword.value, page.value)
  fetchData(keyword.value, page.value)
})

// ====== 停止监听 ======
const stop = watch(keyword, (val) => console.log(val))
stop() // 手动停止监听

// ====== 清除副作用 ======
watch(keyword, (newVal, oldVal, onCleanup) => {
  const controller = new AbortController()

  onCleanup(() => {
    // 在下一次 watch 触发前或组件卸载时调用
    controller.abort() // 取消上一次请求
  })

  fetch(`/api/search?q=${newVal}`, { signal: controller.signal })
    .then(res => res.json())
    .then(data => data.value = data)
})
</script>
```

### 选择指南

```
- 需要访问旧值 → watch
- 需要明确指定监听源 → watch
- 需要懒执行 → watch
- 想自动追踪依赖，立即执行 → watchEffect
- 需要清除上一次副作用 → watch + onCleanup
```

---

## 4. 组合式函数（Composables）设计模式

### 核心思想

将可复用的逻辑抽取为独立函数，替代 Mixins，解决命名冲突和数据来源不清晰的问题。

### 示例：useRequest — 通用请求逻辑

```typescript
// composables/useRequest.ts
import { ref, shallowRef, type Ref } from 'vue'

interface UseRequestOptions<T> {
  immediate?: boolean     // 是否立即执行
  initialData?: T         // 初始数据
  onSuccess?: (data: T) => void
  onError?: (error: Error) => void
}

interface UseRequestReturn<T> {
  data: Ref<T | undefined>
  loading: Ref<boolean>
  error: Ref<Error | null>
  execute: (...args: any[]) => Promise<T>
  refresh: () => Promise<T>
}

export function useRequest<T>(
  fn: (...args: any[]) => Promise<T>,
  options: UseRequestOptions<T> = {}
): UseRequestReturn<T> {
  const { immediate = false, initialData, onSuccess, onError } = options

  const data = shallowRef<T | undefined>(initialData)  // shallowRef 避免深层响应
  const loading = ref(false)
  const error = ref<Error | null>(null)

  let lastArgs: any[] = []

  const execute = async (...args: any[]): Promise<T> => {
    lastArgs = args
    loading.value = true
    error.value = null
    try {
      const result = await fn(...args)
      data.value = result
      onSuccess?.(result)
      return result
    } catch (err) {
      const errorObj = err instanceof Error ? err : new Error(String(err))
      error.value = errorObj
      onError?.(errorObj)
      throw errorObj
    } finally {
      loading.value = false
    }
  }

  const refresh = () => execute(...lastArgs)

  if (immediate) {
    execute()
  }

  return { data, loading, error, execute, refresh }
}
```

### 使用示例

```vue
<template>
  <div v-if="loading">加载中...</div>
  <div v-else-if="error">{{ error.message }}</div>
  <ul v-else>
    <li v-for="item in data" :key="item.id">{{ item.title }}</li>
  </ul>
  <button @click="refresh">刷新</button>
</template>

<script setup lang="ts">
import { useRequest } from '@/composables/useRequest'

interface Article { id: number; title: string }

const fetchArticles = (page: number) =>
  fetch(`/api/articles?page=${page}`).then(r => r.json())

const { data, loading, error, refresh } = useRequest<Article[]>(
  () => fetchArticles(1),
  { immediate: true, initialData: [] }
)
</script>
```

### 示例：useLocalStorage — 响应式本地存储

```typescript
// composables/useLocalStorage.ts
import { ref, watch, type Ref } from 'vue'

export function useLocalStorage<T>(key: string, defaultValue: T): Ref<T> {
  const stored = localStorage.getItem(key)
  const data = ref<T>(stored ? JSON.parse(stored) : defaultValue) as Ref<T>

  watch(
    data,
    (newVal) => {
      localStorage.setItem(key, JSON.stringify(newVal))
    },
    { deep: true }
  )

  return data
}

// 使用
const token = useLocalStorage('auth-token', '')
const settings = useLocalStorage('app-settings', { theme: 'dark', lang: 'zh' })
```

### 示例：useMouse — 事件逻辑封装

```typescript
// composables/useMouse.ts
import { ref, onMounted, onUnmounted } from 'vue'

export function useMouse() {
  const x = ref(0)
  const y = ref(0)

  function update(event: MouseEvent) {
    x.value = event.pageX
    y.value = event.pageY
  }

  onMounted(() => window.addEventListener('mousemove', update))
  onUnmounted(() => window.removeEventListener('mousemove', update))

  return { x, y }
}
```

---

## 5. provide / inject 依赖注入

### 解决的问题

深层组件传值，避免逐层 props 传递（prop drilling）。

### 基础用法

```vue
<!-- 祖先组件 -->
<template>
  <Child />
</template>

<script setup lang="ts">
import { provide, ref, readonly } from 'vue'
import Child from './Child.vue'

const theme = ref('dark')
const user = reactive({ name: '张三', role: 'admin' })

// ✅ 使用 Symbol 作为 key 避免冲突
// provide('theme', theme)  // ❌ 字符串 key 容易冲突
provide(ThemeKey, readonly(theme))  // ✅ 只读注入，防止子组件意外修改
provide(UserKey, user)

// ✅ 提供修改方法，实现"单向数据流"
provide(SetThemeKey, (newTheme: string) => {
  theme.value = newTheme
})
</script>
```

```typescript
// keys.ts — 集中管理 injection key
import type { InjectionKey, Ref } from 'vue'

export const ThemeKey: InjectionKey<Readonly<Ref<string>>> = Symbol('theme')
export const UserKey: InjectionKey<{ name: string; role: string }> = Symbol('user')
export const SetThemeKey: InjectionKey<(theme: string) => void> = Symbol('setTheme')
```

```vue
<!-- 深层后代组件 -->
<template>
  <div :class="theme">
    <p>当前主题: {{ theme }}</p>
    <button @click="setTheme('light')">切换亮色</button>
  </div>
</template>

<script setup lang="ts">
import { inject } from 'vue'
import { ThemeKey, SetThemeKey } from './keys'

// ✅ 使用带类型的 inject，提供默认值
const theme = inject(ThemeKey, ref('light'))  // 第二个参数为默认值
const setTheme = inject(SetThemeKey, () => {})
</script>
```

---

## 6. Teleport、Suspense 与异步组件

### Teleport：传送门

```vue
<!-- 将模态框渲染到 body 下，避免被父组件 overflow:hidden 截断 -->
<template>
  <div class="page">
    <button @click="showModal = true">打开弹窗</button>

    <Teleport to="body">
      <div v-if="showModal" class="modal-overlay" @click="showModal = false">
        <div class="modal-content" @click.stop>
          <h2>模态框内容</h2>
          <button @click="showModal = false">关闭</button>
        </div>
      </div>
    </Teleport>

    <!-- 多个 Teleport 传送到同一目标，按顺序追加 -->
    <Teleport to="#notifications">
      <div class="notification">消息1</div>
    </Teleport>
  </div>
</template>
```

### 异步组件 + Suspense

```vue
<template>
  <!-- Suspense 等待异步组件加载完成 -->
  <Suspense>
    <!-- #default：异步内容加载成功后显示 -->
    <template #default>
      <AsyncArticleDetail :id="articleId" />
    </template>

    <!-- #fallback：加载中显示 -->
    <template #fallback>
      <div class="loading-skeleton">
        <div class="skeleton-line" />
        <div class="skeleton-line" />
        <div class="skeleton-line short" />
      </div>
    </template>
  </Suspense>
</template>

<script setup lang="ts">
import { defineAsyncComponent } from 'vue'

// 方式1：简单异步导入
const AsyncArticleDetail = defineAsyncComponent(() =>
  import('./ArticleDetail.vue')
)

// 方式2：带配置的异步导入
const AsyncChart = defineAsyncComponent({
  loader: () => import('./HeavyChart.vue'),
  loadingComponent: LoadingSpinner,   // 加载中组件
  errorComponent: ErrorDisplay,       // 错误组件
  delay: 200,                         // 延迟显示 loading（避免闪烁）
  timeout: 10000,                     // 超时时间
})

// 方式3：异步 setup 组件（setup 返回 Promise）
// ArticleDetail.vue 中 setup 返回 Promise 即可配合 Suspense 使用
</script>
```

### 异步 setup 示例

```vue
<!-- AsyncArticleDetail.vue -->
<script setup lang="ts">
const props = defineProps<{ id: number }>()

// ✅ 顶层 await —— 配合 Suspense 使用
const article = await fetch(`/api/articles/${props.id}`).then(r => r.json())
</script>

<template>
  <article>
    <h1>{{ article.title }}</h1>
    <div v-html="article.content" />
  </article>
</template>
```

---

## 7. 高级 Slot：作用域插槽与渲染函数

### 作用域插槽

```vue
<!-- List 组件：将数据通过 slot 传回父组件 -->
<template>
  <div class="list">
    <div v-for="item in items" :key="item.id" class="list-item">
      <!-- 将 item 数据通过 v-bind 传回给父组件 -->
      <slot name="item" v-bind="item" :index="item.id">
        <!-- 默认回退内容 -->
        {{ item.label }}
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
interface ListItem { id: number; label: string; status: string; date: string }
defineProps<{ items: ListItem[] }>()
</script>
```

```vue
<!-- 父组件：自定义每一项的渲染方式 -->
<template>
  <List :items="articles">
    <!-- 接收子组件传出的数据 -->
    <template #item="{ id, label, status, date }">
      <div class="custom-item" :class="status">
        <span class="id">#{{ id }}</span>
        <span class="label">{{ label }}</span>
        <span class="status">{{ status }}</span>
        <span class="date">{{ date }}</span>
      </div>
    </template>
  </List>
</template>
```

### 渲染函数中的 Slot

```typescript
// MyList.tsx 或 setup 中使用渲染函数
import { defineComponent } from 'vue'

export default defineComponent({
  props: {
    items: Array
  },
  setup(props, { slots }) {
    return () => (
      <div class="list">
        {props.items?.map((item, index) => (
          <div class="list-item" key={item.id}>
            {/* 调用作用域插槽，传入数据 */}
            {slots.item
              ? slots.item({ ...item, index })
              : item.label  /* 默认内容 */
            }
          </div>
        ))}
      </div>
    )
  }
})
```

---

## 8. 自定义 v-model 与多绑定

### 单个 v-model

```vue
<!-- CustomInput.vue -->
<template>
  <input
    :value="modelValue"
    @input="$emit('update:modelValue', $event.target.value)"
  />
</template>

<script setup lang="ts">
defineProps<{ modelValue: string }>()
defineEmits<{ 'update:modelValue': [value: string] }>()
</script>
```

```vue
<!-- 父组件 -->
<CustomInput v-model="username" />
<!-- 等价于 -->
<CustomInput :modelValue="username" @update:modelValue="username = $event" />
```

### 多个 v-model

```vue
<!-- UserForm.vue -->
<template>
  <input :value="firstName" @input="$emit('update:firstName', $event.target.value)" />
  <input :value="lastName" @input="$emit('update:lastName', $event.target.value)" />
</template>

<script setup lang="ts">
defineProps<{
  firstName: string
  lastName: string
}>()

defineEmits<{
  'update:firstName': [value: string]
  'update:lastName': [value: string]
}>()
</script>
```

```vue
<!-- 父组件 -->
<UserForm v-model:first-name="form.first" v-model:last-name="form.last" />
```

### v-model 修饰符

```vue
<!-- CustomInput.vue -->
<script setup lang="ts">
const props = defineProps<{
  modelValue: string
  modelModifiers?: { capitalize?: boolean }  // 内置修饰符对象
}>()

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

function handleInput(e: Event) {
  let val = (e.target as HTMLInputElement).value
  if (props.modelModifiers?.capitalize) {
    val = val.charAt(0).toUpperCase() + val.slice(1)
  }
  emit('update:modelValue', val)
}
</script>

<template>
  <input :value="modelValue" @input="handleInput" />
</template>
```

```vue
<!-- 父组件：使用自定义修饰符 -->
<CustomInput v-model.capitalize="name" />
```

---

## 9. 自定义指令

### 基础指令

```typescript
// directives/vFocus.ts
import type { Directive } from 'vue'

// 自动聚焦指令
export const vFocus: Directive<HTMLInputElement, boolean> = {
  mounted(el, binding) {
    if (binding.value !== false) {
      el.focus()
    }
  }
}

// 使用: <input v-focus />
// 或: <input v-focus="false" />
```

### 指令钩子函数

```typescript
import type { Directive, DirectiveBinding } from 'vue'

export const vPermission: Directive<HTMLElement, string[]> = {
  // 在绑定元素的父组件挂载之前调用
  beforeMount(el, binding) {},

  // 绑定元素的父组件挂载时调用
  mounted(el, binding: DirectiveBinding<string[]>) {
    const userRoles = ['editor'] // 从 store 获取
    const requiredRoles = binding.value
    if (!requiredRoles.some(role => userRoles.includes(role))) {
      el.parentNode?.removeChild(el)  // 无权限则移除元素
    }
  },

  // 在包含组件的 VNode 更新之前调用
  beforeUpdate(el, binding) {},

  // 在包含组件的 VNode 及其子组件的 VNode 更新之后调用
  updated(el, binding) {},

  // 在绑定元素的父组件卸载之前调用
  beforeUnmount(el) {},

  // 在绑定元素的父组件卸载时调用
  unmounted(el) {}
}
```

### 实用指令：vDebounce

```typescript
// directives/vDebounce.ts
import type { Directive } from 'vue'

export const vDebounce: Directive<HTMLElement, { handler: Function; delay?: number }> = {
  mounted(el, binding) {
    const { handler, delay = 300 } = binding.value
    let timer: ReturnType<typeof setTimeout> | null = null

    el.addEventListener('click', () => {
      if (timer) clearTimeout(timer)
      timer = setTimeout(() => handler(), delay)
    })
  }
}

// 使用: <button v-debounce="{ handler: submitForm, delay: 500 }">提交</button>
```

### 实用指令：vLazy 图片懒加载

```typescript
// directives/vLazy.ts
import type { Directive } from 'vue'

export const vLazy: Directive<HTMLImageElement, string> = {
  mounted(el, binding) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          el.src = binding.value  // 进入视口时加载图片
          observer.unobserve(el)  // 停止观察
        }
      })
    })
    // 将 observer 存到元素上，方便卸载时清理
    ;(el as any)._observer = observer
    observer.observe(el)
  },
  unmounted(el) {
    ;(el as any)._observer?.disconnect()
  }
}

// 使用: <img v-lazy="/path/to/image.jpg" alt="懒加载图片" />
```

---

## 10. 性能优化：shallowRef / markRaw / v-memo

### shallowRef：浅层响应

```typescript
import { shallowRef, triggerRef } from 'vue'

// ✅ 大型对象/数组，只关心整体替换，不需要深层响应
const bigList = shallowRef<Item[]>([])

// ✅ 替换整体 → 触发更新
bigList.value = newList

// ❌ 修改内部属性 → 不会触发更新（因为不追踪浅层以下）
bigList.value.push(newItem) // 不会触发视图更新

// ✅ 如果确实修改了内部，手动触发
bigList.value.push(newItem)
triggerRef(bigList) // 强制触发依赖更新
```

### shallowReactive

```typescript
import { shallowReactive } from 'vue'

// 只有根级属性是响应的
const state = shallowReactive({
  name: '张三',      // ✅ 响应
  profile: {         // ❌ 非响应
    age: 25
  }
})

state.name = '李四'           // ✅ 触发更新
state.profile.age = 30        // ❌ 不触发更新代码，无需写md文档

```

### markRaw

```typescript
import { reactive, markRaw, ref } from 'vue'

// 场景1：第三方类实例不需要响应式
class ChartInstance { /* ... */ }
const chart = markRaw(new ChartInstance())
const state = reactive({ chart })  // chart 不会被转为响应式

// 场景2：大数据列表嵌入响应式对象
const largeData = markRaw(await fetchLargeData())
const appState = reactive({
  config: { theme: 'dark' },  // 这个是响应的
  data: largeData              // 这个不会变为响应式
})

// ⚠️ 在 ref/reactive 中标记 markRaw 后，该对象永远不会变为响应式
```

### v-memo：模板级缓存

```vue
<template>
  <!-- ✅ v-memo：依赖不变时跳过更新 -->
  <div
    v-for="item in list"
    :key="item.id"
    v-memo="[item.selected, item.status]"
  >
    <!-- 只有 selected 或 status 变化时才重新渲染此项 -->
    <span>{{ item.name }}</span>
    <span>{{ item.selected }}</span>
    <span>{{ item.status }}</span>
  </div>
</template>
```

### v-once

```vue
<template>
  <!-- ✅ v-once：只渲染一次，后续更新跳过 -->
  <div v-once>
    <h1>{{ initialTitle }}</h1>
  </div>
</template>
```

---

## 11. TypeScript 深度集成

### defineComponent vs script setup

```typescript
// 方式1：defineComponent（选项式，适合复杂场景）
import { defineComponent, PropType } from 'vue'

export default defineComponent({
  props: {
    list: {
      type: Array as PropType<Article[]>,
      required: true
    },
    callback: Function as PropType<(id: number) => void>
  },
  emits: {
    change: (id: number) => true
  },
  setup(props, { emit }) {
    // props 有完整类型推断
  }
})

// 方式2：<script setup>（推荐，更简洁）
// 见下方
```

### Props 类型约束

```vue
<script setup lang="ts">
// ====== 方式1：运行时声明 + 类型 ======
const props = defineProps<{
  title: string
  count?: number  // 可选
  items: Article[]
}>()

// ====== 方式2：withDefaults 提供默认值 ======
interface Props {
  title: string
  count?: number
  items: Article[]
}
const props = defineProps<Props>()
// 或
const props = withDefaults(defineProps<{
  title: string
  items?: Article[]
}>(), {
  count: () => 0
})  // →

// ====== defineEmits 类型约束 ======
const emit = defineEmits<{
  (e: 'change', id: number): void
  (e: 'update', value: string): void
}>()
</script>
```

### 泛型组件

```vue
<!-- GenericList.vue -->
<script setup lang="ts" generic="T extends { id: number }">
defineProps<{
  items: T[]
  selected?: T
}>()

defineEmits<{
  select: [item: T]
}>()
</script>

<template>
  <div v-for="item in items" :key="item.id" @click="$emit('select', item)">
    <slot :item="item" />
  </div>
</template>
```

```vue
<!-- 使用泛型组件，自动推断 T -->
<GenericList :items="articles" @select="handleSelect" />
<!-- T 自动推断为 Article 类型 -->
```

### 类型工具

```typescript
// 从组件实例提取 Props 类型
import type { ComponentExposed } from 'vue'
import MyComponent from './MyComponent.vue'

type MyComponentProps = InstanceType<typeof MyComponent>['$props']

// 获取组件暴露的方法
type MyComponentExposed = ComponentExposed<typeof MyComponent>

// 在 template ref 中使用
const compRef = ref<MyComponentExposed>()
```

---

## 12. Pinia 状态管理最佳实践

### Store 定义

```typescript
// stores/user.ts
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User } from '@/types'

// ✅ 推荐使用 Setup Store 风格（与 Composition API 一致）
export const useUserStore = defineStore('user', () => {
  // state
  const token = ref<string>('')
  const userInfo = ref<User | null>(null)

  // getters
  const isLoggedIn = computed(() => !!token.value)
  const userName = computed(() => userInfo.value?.name ?? '未登录')

  // actions
  async function login(username: string, password: string) {
    const res = await api.login(username, password)
    token.value = res.token
    userInfo.value = res.user
  }

  function logout() {
    token.value = ''
    userInfo.value = null
  }

  return { token, userInfo, isLoggedIn, userName, login, logout }
})
```

### Store 组合

```typescript
// stores/cart.ts
export const useCartStore = defineStore('cart', () => {
  const userStore = useUserStore() // ✅ 在 store 内组合其他 store

  const items = ref<CartItem[]>([])

  const total = computed(() =>
    items.value.reduce((sum, i) => sum + i.price * i.quantity, 0)
  )

  async function checkout() {
    if (!userStore.isLoggedIn) throw new Error('请先登录') // 跨 store 引用
    await api.checkout(items.value, userStore.token)
  }

  return { items, total, checkout }
})
```

### Store 使用

```vue
<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

// ✅ 解构保持响应性：用 storeToRefs
const { userInfo, isLoggedIn } = storeToRefs(userStore)

// ✅ 方法直接解构（不需要 storeToRefs）
const { login, logout } = userStore

// ❌ 错误：直接解构丢失响应
// const { userInfo } = userStore  // 丢失响应！
</script>
```

### Store 持久化

```typescript
// plugins/persistedstate.ts
import type { PiniaPluginContext } from 'pinia'

export function persistedStatePlugin({ store }: PiniaPluginContext) {
  const saved = localStorage.getItem(store.$id)
  if (saved) store.$patch(JSON.parse(saved))

  store.$subscribe((mutation, state) => {
    localStorage.setItem(store.$id, JSON.stringify(state))
  })
}

// main.ts
const pinia = createPinia()
pinia.use(persistedStatePlugin)
```

---

## 13. 路由守卫与元信息

### 路由配置

```typescript
// router/index.ts
import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: '', name: 'Home', component: () => import('@/views/Home.vue') },
      { path: 'blog', name: 'Blog', component: () => import('@/views/Blog.vue') },
      {
        path: 'admin',
        name: 'Admin',
        component: () => import('@/views/Admin.vue'),
        meta: {
          requiresAuth: true,         // 自定义元信息
          roles: ['admin'],           // 需要的角色
          title: '管理后台',           // 页面标题
          keepAlive: true             // 缓存
        }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})
```

### 全局前置守卫

```typescript
import { useUserStore } from '@/stores/user'

router.beforeEach((to, from) => {
  const user = useUserStore()

  // 需要认证
  if (to.meta.requiresAuth && !user.isLoggedIn) {
    return { name: 'Login', query: { redirect: to.fullPath }
  }

  // 角色权限
  if (to.meta.roles && !to.meta.roles.some(r => user.roles.includes(r))) {
    return { name: 'Forbidden' }
  }

  // 页面标题
  document.title = (to.meta.title as string) || 'My App'
})
```

### 路由元信息类型扩展

```typescript
// env.d.ts 或 router/types.ts
import 'vue-router'

declare module 'vue-router' {
  interface RouteMeta {
    requiresAuth?: boolean
    roles?: string[]
    title?: string
    keepAlive?: boolean
  }
}
```

### 组件内守卫

```typescript
const UserEdit = defineComponent({
  beforeRouteEnter(to, from) {
    // ✅ 此时组件实例还未创建，无法访问 this
  },
  beforeRouteLeave(to, from) {
    // 有未保存修改时提示
    if (hasUnsavedChanges.value) {
      const answer = confirm('有修改')
    },
  }
})
```

### 跇任务，避免冲突。

---

## 14. 组件缓存

`KeepAlive` 需求，分解任务。

### 埨本缓存

```vue
<template>
  <!-- ✅ 使用 KeepAlive 缓存组件 -->
  <router-view v-slot="{ Component, route }">
    <KeepAlive :include="cachedViews" :max="10">
      <component :is="Component" :key="route.path" />
    </KeepAlive>
  </router-view>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

// 需要缓存的组件名
const cachedViews = ref<string[]>(['Home', 'Blog'])

// ✅ 结合路由 meta 控制缓存
const route = useRoute()
// 在 router 中: meta: { keepAlive: true }
</script>
```

### 组件内激活/停用

```vue
<script setup lang="ts">
// ✅ 被缓存组件的激活/停用钩子
onActivated(() => {
  console.log('组件被激活（从缓存恢复）')
  // 可以在这里刷新数据
  refreshData()
})

onDeactivated(() => {
  console.log('组件被停用（进入缓存）')
  // 清理定时器等
  cleanupTimers()
})
</script>
```

### 路由级缓存控制

```typescript
// router/index.ts — 在 meta 中标记
{ path: 'blog', name: 'Blog', meta: { keepAlive: true } }

// App.vue 中按 meta 动态缓存
<router-view v-slot="{ Component }">
  <KeepAlive>
    <component :is="includeCache" />
  </KeepAlive>
</router-view>

// ✅ 在组件名
const includeCache = computed(() =>
  routes.filter(r => r.meta?.keepAlive).map(r => r.name)
)
```

---

## 15. 常见陷阱

### 1. ref 解包陷阱

```ts
// ❌ 模板中自动解包
// ref 在 reactive 对象中会自动解包
const state = reactive({
  count: ref(0),     // state.count 直接是 0，不需要 .value
  nested: { x: ref('hi') }  // 同理
})

// ⚠️ 但在响应数组/Map 中不
const state = reactive({
  arr: [ref(1)],     // ❌ ref 在数组中不会解包！
  state.arr[0].value  // 需要 .value
})
```

### 2. watch 监听 reactive 对象

```ts
// ❌ 错误方式
const state = reactive({ user: { name: '张三' } })

// ✅ 直接赋值会断开响应
// state.user = { name: '李四' }  // ✅ watch 的写法

// 方式1: 监听特定属性
watch(
  () => state.user,  // getter
  (newVal) => {
    console.log('user 变化', newVal)
  },
  { deep: true }
)

// 方式2: 方式1 监听多个属性
watch(
  [() => state.user, () => state.age],
  ([user, age]) => {
    console.log('用户变化:', user, '年龄:', age)
  }
)
```

### 3. 跇陷阱

4. 异步组件后更新接口类型的完整定义
```ts
// 后续任务边界，避免多人协作
export interface Article {
  id: number
  title: string
  content: string
  tags: string[]
}
```

### 5. content规划更细化

```ts
// 待办清单
const todo = [
  '响应式系统',
  '组件化函数',
  '路由系统',
  '状态管理'
]

// ✅ 代码任务已在前文涵盖
// 跚next: 组件任务、路由任务、Pinia 任务
// 请根据需要选取
```

### watch 陷阱

```ts
// ❌ 监听整个响应式对象
watch(
  () => state,
  (newVal) => {
    // ✅ 本章核心知识点
    console.log('已全部涵盖')
  },
  { deep: true }
)

// 核心已全部规划完毕
```

---

## 实战练习

### 练习1：实现一个 useTodo 组合式函数

```ts
// 要求：
// 1. 使用 ref/reactive 管理状态
// 2. computed 过滤列表
// 3. 封装 CRUD 逻辑
// 4. TypeScript 类型约束

interface Todo {
  id: number
  title: string
  done: boolean
  priority: 'low' | 'medium' | 'high'
  createdAt: Date
}

function useTodo() {
  const todos = ref<Todo[]>([])
  const filter = ref<'all' | 'active' | 'completed'>('all')

  const filteredTodos = computed(() => {
    switch (filter.value) {
      case 'active': return todos.value.filter(t => !t.done)
      case 'completed': return todos.value.filter(t => t.done)
      default: return todos.value
    }
  })

  const stats = computed(() => ({
    total: todos.value.length,
    active: todos.value.filter(t => !t.done).length,
    completed: todos.value.filter(t => t.done).length
  }))

  function addTodo(title: string, priority: Todo['priority'] = 'medium') {
    todos.value.push({
      id: Date.now(),
      title,
      done: false,
      priority,
      createdAt: new Date()
    })
  }

  function toggleTodo(id: number) {
    const todo = todos.value.find(t => t.id === id)
    if (todo) todo.done = !todo.done
  }

  function removeTodo(id: number) {
    todos.value = todos.value.filter(t => t.id !== id)
  }

  return {
    todos, filter, filteredTodos, stats,
    addTodo, toggleTodo, removeTodo
  }
}
```

### 练习2：实现权限路由系统

```ts
// 要求：
// 1. 路由 meta 标记权限
// 2. beforeEach 守卫检查
// 3. Pinia 管理 token/角色
// 4. 动态添加路由 (addRoute)
// 5. TypeScript 类型扩展

// 见第13章完整示例
```

### 练习3：封装通用表单组合式函数

```typescript
// 要求：
// 1. 泛型支持任意表单字段
// 2. 校验规则配置
// 3. 提交处理
// 4. 重置表单

interface FormOptions<T extends Record<string, any>> {
  initialValues: T
  rules?: Partial<Record<keyof T, Array<(val: any) => string | true>>>
  onSubmit: (values: T) => Promise<void>
}

function useForm<T extends Record<string, any>>(options: FormOptions<T>) {
  const values = reactive({ ...options.initialValues }) as T
  const errors = reactive<Partial<Record<keyof T, string>>>({})
  const submitting = ref(false)

  async function validate(): Promise<boolean> {
    let valid = true
    for (const key in options.rules) {
      const rules = options.rules[key]!
      for (const rule of rules) {
        const result = rule(values[key])
        if (result !== true) {
          errors[key] = result
          valid = false
          break
        } else {
          errors[key] = undefined
        }
      }
    }
    return valid
  }

  async function handleSubmit() {
    if (!(await validate())) return
    submitting.value = true
    try {
      await options.onSubmit({ ...values })
    } finally {
      submitting.value = false
    }
  }

  function resetForm() {
    Object.assign(values, { ...options.initialValues })
    Object.keys(errors).forEach(k => errors[k] = undefined)
  }

  return { values, errors, submitting, validate, handleSubmit, resetForm }
}

// 使用
const { values, errors, handleSubmit } = useForm({
  initialValues: { username: '', password: '' },
  rules: {
    username: [
      v => v.length >= 3 || '用户名至少3个字符',
      v => /^[a-zA-Z]/.test(v) || '用户名必须以字母开头'
    ],
    password: [
      v => v.length >= 6 || '密码至少6个字符'
    ]
  },
  async onSubmit(vals) {
    await api.login(vals)
  }
})
```

---

> **总结**：Vue 3 的重难点集中在 **响应式系统原理**、**组合式 API 设计模式**、**TypeScript 深度集成**、**性能优化策略** 四大板块。掌握这些核心概念后，日常开发中 90% 以上的复杂场景都能应对自如。
