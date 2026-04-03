# Vue3 代码示例集合

## 📖 目录

1. [基础语法示例](#基础语法示例)
2. [组件开发示例](#组件开发示例)
3. [路由使用示例](#路由使用示例)
4. [API调用示例](#api调用示例)
5. [状态管理示例](#状态管理示例)
6. [工具函数示例](#工具函数示例)
7. [最佳实践示例](#最佳实践示例)

## 基础语法示例

### 1. 响应式数据

#### ref 使用
```javascript
import { ref } from 'vue'

// 基本类型
const count = ref(0)
const message = ref('Hello Vue3')

// 访问值
console.log(count.value) // 0
count.value = 1

// 在模板中直接使用，不需要.value
// <template>{{ count }}</template>
```

#### reactive 使用
```javascript
import { reactive } from 'vue'

// 对象类型
const state = reactive({
  count: 0,
  user: {
    name: '张三',
    age: 25
  }
})

// 直接访问
console.log(state.count) // 0
state.count = 1
state.user.name = '李四'
```

#### computed 使用
```javascript
import { ref, computed } from 'vue'

const firstName = ref('张')
const lastName = ref('三')

const fullName = computed(() => {
  return firstName.value + lastName.value
})

// 可写的computed
const count = ref(1)
const doubleCount = computed({
  get: () => count.value * 2,
  set: (val) => {
    count.value = val / 2
  }
})
```

#### watch 使用
```javascript
import { ref, watch, watchEffect } from 'vue'

const count = ref(0)
const message = ref('')

// 监听单个值
watch(count, (newVal, oldVal) => {
  console.log(`count changed: ${oldVal} -> ${newVal}`)
})

// 监听多个值
watch([count, message], ([newCount, newMessage], [oldCount, oldMessage]) => {
  console.log('multiple values changed')
})

// 立即执行监听
watch(count, (newVal) => {
  console.log('immediate watch:', newVal)
}, { immediate: true })

// watchEffect - 自动收集依赖
watchEffect(() => {
  console.log(`count is: ${count.value}`)
})
```

### 2. 生命周期

```javascript
import { onMounted, onUpdated, onUnmounted, ref } from 'vue'

export default {
  setup() {
    const count = ref(0)
    
    // 组件挂载后
    onMounted(() => {
      console.log('Component mounted')
      // 可以访问DOM
    })
    
    // 组件更新后
    onUpdated(() => {
      console.log('Component updated')
    })
    
    // 组件卸载前
    onUnmounted(() => {
      console.log('Component unmounted')
      // 清理定时器、事件监听等
    })
    
    return { count }
  }
}
```

## 组件开发示例

### 1. 基础组件

#### Counter.vue
```vue
<template>
  <div class="counter">
    <h2>计数器: {{ count }}</h2>
    <button @click="increment">+1</button>
    <button @click="decrement">-1</button>
    <button @click="reset">重置</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// 响应式数据
const count = ref(0)

// 方法
const increment = () => {
  count.value++
}

const decrement = () => {
  count.value--
}

const reset = () => {
  count.value = 0
}

// 暴露给父组件
defineExpose({
  count,
  increment,
  reset
})
</script>

<style scoped>
.counter {
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
}

button {
  margin: 0 5px;
  padding: 5px 10px;
}
</style>
```

### 2. 父子组件通信

#### ParentComponent.vue
```vue
<template>
  <div class="parent">
    <h2>父组件</h2>
    <p>子组件消息: {{ childMessage }}</p>
    
    <ChildComponent 
      :message="parentMessage"
      :count="count"
      @child-event="handleChildEvent"
      @update:count="handleCountUpdate"
    />
    
    <button @click="sendMessageToChild">发送消息给子组件</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ChildComponent from './ChildComponent.vue'

const parentMessage = ref('来自父组件的消息')
const childMessage = ref('')
const count = ref(0)

// 处理子组件事件
const handleChildEvent = (data) => {
  childMessage.value = data
  console.log('收到子组件事件:', data)
}

// 处理count更新
const handleCountUpdate = (newCount) => {
  count.value = newCount
}

// 发送消息给子组件
const sendMessageToChild = () => {
  parentMessage.value = `消息发送时间: ${new Date().toLocaleTimeString()}`
}
</script>
```

#### ChildComponent.vue
```vue
<template>
  <div class="child">
    <h3>子组件</h3>
    <p>父组件消息: {{ message }}</p>
    <p>计数: {{ count }}</p>
    
    <button @click="sendMessageToParent">发送消息给父组件</button>
    <button @click="updateCount">更新计数</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// 接收props
const props = defineProps({
  message: {
    type: String,
    default: ''
  },
  count: {
    type: Number,
    default: 0
  }
})

// 定义emits
const emit = defineEmits(['child-event', 'update:count'])

// 发送消息给父组件
const sendMessageToParent = () => {
  const message = `来自子组件的消息: ${new Date().toLocaleTimeString()}`
  emit('child-event', message)
}

// 更新count
const updateCount = () => {
  const newCount = props.count + 1
  emit('update:count', newCount)
}
</script>
```

### 3. 插槽使用

#### CardComponent.vue
```vue
<template>
  <div class="card">
    <div class="card-header">
      <slot name="header">
        <h3>默认标题</h3>
      </slot>
    </div>
    
    <div class="card-body">
      <slot>
        <p>默认内容</p>
      </slot>
    </div>
    
    <div class="card-footer">
      <slot name="footer" :data="footerData">
        <button>默认按钮</button>
      </slot>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const footerData = ref({
  time: new Date().toLocaleTimeString(),
  author: 'Vue3'
})
</script>

<style scoped>
.card {
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  margin: 10px;
}

.card-header, .card-body, .card-footer {
  padding: 15px;
}

.card-header {
  background-color: #f5f5f5;
  border-bottom: 1px solid #ddd;
}

.card-footer {
  background-color: #fafafa;
  border-top: 1px solid #ddd;
}
</style>
```

#### 使用CardComponent
```vue
<template>
  <div>
    <CardComponent>
      <template #header>
        <h2>自定义标题</h2>
      </template>
      
      <p>这是自定义内容</p>
      <p>可以包含多个元素</p>
      
      <template #footer="{ data }">
        <div>
          <span>作者: {{ data.author }}</span>
          <span>时间: {{ data.time }}</span>
          <button>自定义操作</button>
        </div>
      </template>
    </CardComponent>
  </div>
</template>
```

## 路由使用示例

### 1. 路由配置

```javascript
// router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import About from '../views/About.vue'
import User from '../views/User.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/about',
    name: 'About',
    component: About
  },
  {
    path: '/user/:id',
    name: 'User',
    component: User,
    props: true // 将路由参数作为props传递
  },
  {
    path: '/admin',
    component: () => import('../views/Admin.vue'), // 懒加载
    children: [
      {
        path: 'dashboard',
        component: () => import('../views/Dashboard.vue')
      },
      {
        path: 'users',
        component: () => import('../views/UserList.vue')
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/NotFound.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  console.log('路由跳转:', from.path, '->', to.path)
  
  // 检查是否需要登录
  if (to.meta.requiresAuth && !isLoggedIn()) {
    next('/login')
  } else {
    next()
  }
})

function isLoggedIn() {
  return localStorage.getItem('token')
}

export default router
```

### 2. 路由使用

#### Navigation.vue
```vue
<template>
  <nav>
    <router-link to="/">首页</router-link>
    <router-link to="/about">关于</router-link>
    <router-link :to="`/user/${userId}`">用户页面</router-link>
    
    <!-- 编程式导航 -->
    <button @click="goToAdmin">管理后台</button>
    <button @click="goBack">返回</button>
  </nav>
  
  <!-- 路由出口 -->
  <router-view />
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()
const userId = ref(123)

// 编程式导航
const goToAdmin = () => {
  router.push('/admin/dashboard')
}

const goBack = () => {
  router.go(-1)
}

// 监听路由变化
watch(() => route.path, (newPath) => {
  console.log('当前路径:', newPath)
})
</script>
```

#### User.vue
```vue
<template>
  <div>
    <h2>用户页面</h2>
    <p>用户ID: {{ id }}</p>
    <p>查询参数: {{ $route.query }}</p>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
const id = route.params.id

// 或者使用props接收（需要在路由配置中设置props: true）
const props = defineProps({
  id: String
})
</script>
```

## API调用示例

### 1. 基础API封装

```javascript
// api/request.js
import axios from 'axios'
import { message } from 'ant-design-vue'

const service = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000
})

// 请求拦截器
service.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  response => {
    const res = response.data
    
    if (res.code !== 200) {
      message.error(res.message || '请求失败')
      return Promise.reject(new Error(res.message))
    }
    
    return res
  },
  error => {
    message.error(error.message || '网络错误')
    return Promise.reject(error)
  }
)

export default service
```

### 2. API模块化

```javascript
// api/user.js
import request from './request'

// 用户相关API
export const userApi = {
  // 获取用户列表
  getUsers(params) {
    return request.get('/users', params)
  },
  
  // 获取用户详情
  getUserDetail(id) {
    return request.get(`/users/${id}`)
  },
  
  // 创建用户
  createUser(data) {
    return request.post('/users', data)
  },
  
  // 更新用户
  updateUser(id, data) {
    return request.put(`/users/${id}`, data)
  },
  
  // 删除用户
  deleteUser(id) {
    return request.delete(`/users/${id}`)
  }
}
```

### 3. 在组件中使用API

#### UserList.vue
```vue
<template>
  <div class="user-list">
    <h2>用户列表</h2>
    
    <div class="search-bar">
      <input v-model="searchKeyword" placeholder="搜索用户" />
      <button @click="searchUsers">搜索</button>
      <button @click="loadUsers">刷新</button>
    </div>
    
    <div v-if="loading" class="loading">加载中...</div>
    
    <div v-else-if="error" class="error">
      {{ error }}
      <button @click="loadUsers">重试</button>
    </div>
    
    <ul v-else class="user-items">
      <li v-for="user in users" :key="user.id" class="user-item">
        <span>{{ user.name }} ({{ user.email }})</span>
        <div class="actions">
          <button @click="editUser(user)">编辑</button>
          <button @click="deleteUser(user.id)">删除</button>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { userApi } from '../api/user'

// 响应式数据
const users = ref([])
const loading = ref(false)
const error = ref('')
const searchKeyword = ref('')

// 加载用户列表
const loadUsers = async () => {
  loading.value = true
  error.value = ''
  
  try {
    const response = await userApi.getUsers()
    users.value = response.data
  } catch (err) {
    error.value = err.message || '加载失败'
  } finally {
    loading.value = false
  }
}

// 搜索用户
const searchUsers = async () => {
  if (!searchKeyword.value.trim()) {
    loadUsers()
    return
  }
  
  loading.value = true
  
  try {
    const response = await userApi.getUsers({
      keyword: searchKeyword.value
    })
    users.value = response.data
  } catch (err) {
    error.value = err.message || '搜索失败'
  } finally {
    loading.value = false
  }
}

// 删除用户
const deleteUser = async (id) => {
  if (!confirm('确定要删除这个用户吗？')) {
    return
  }
  
  try {
    await userApi.deleteUser(id)
    // 重新加载列表
    loadUsers()
  } catch (err) {
    alert('删除失败: ' + err.message)
  }
}

// 编辑用户
const editUser = (user) => {
  // 跳转到编辑页面
  router.push(`/users/${user.id}/edit`)
}

// 组件挂载时加载数据
onMounted(() => {
  loadUsers()
})
</script>

<style scoped>
.user-list {
  padding: 20px;
}

.search-bar {
  margin-bottom: 20px;
}

.search-bar input {
  padding: 8px;
  margin-right: 10px;
}

.user-items {
  list-style: none;
  padding: 0;
}

.user-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  border-bottom: 1px solid #eee;
}

.actions button {
  margin-left: 10px;
  padding: 5px 10px;
}

.loading, .error {
  text-align: center;
  padding: 20px;
}

.error {
  color: red;
}
</style>
```

## 状态管理示例

### 1. 使用组合式函数

```javascript
// composables/useCounter.js
import { ref, computed } from 'vue'

export function useCounter(initialValue = 0) {
  const count = ref(initialValue)
  
  const doubleCount = computed(() => count.value * 2)
  
  const increment = () => {
    count.value++
  }
  
  const decrement = () => {
    count.value--
  }
  
  const reset = () => {
    count.value = initialValue
  }
  
  return {
    count,
    doubleCount,
    increment,
    decrement,
    reset
  }
}
```

#### 在组件中使用
```vue
<template>
  <div>
    <p>计数: {{ count }}</p>
    <p>双倍: {{ doubleCount }}</p>
    <button @click="increment">+1</button>
    <button @click="decrement">-1</button>
    <button @click="reset">重置</button>
  </div>
</template>

<script setup>
import { useCounter } from '../composables/useCounter'

const { count, doubleCount, increment, decrement, reset } = useCounter(10)
</script>
```

### 2. 全局状态管理

```javascript
// stores/userStore.js
import { ref, computed } from 'vue'

// 用户状态
const user = ref(null)
const isLoggedIn = computed(() => !!user.value)

export function useUserStore() {
  const login = async (credentials) => {
    try {
      // 调用登录API
      const response = await userApi.login(credentials)
      user.value = response.data
      localStorage.setItem('token', response.token)
      return response
    } catch (error) {
      throw error
    }
  }
  
  const logout = () => {
    user.value = null
    localStorage.removeItem('token')
  }
  
  const updateUser = (newUserData) => {
    user.value = { ...user.value, ...newUserData }
  }
  
  return {
    user: readonly(user),
    isLoggedIn,
    login,
    logout,
    updateUser
  }
}
```

## 工具函数示例

### 1. 日期工具

```javascript
// utils/dateUtils.js
export function formatDate(date, format = 'YYYY-MM-DD') {
  const d = new Date(date)
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  const hours = String(d.getHours()).padStart(2, '0')
  const minutes = String(d.getMinutes()).padStart(2, '0')
  const seconds = String(d.getSeconds()).padStart(2, '0')
  
  return format
    .replace('YYYY', year)
    .replace('MM', month)
    .replace('DD', day)
    .replace('HH', hours)
    .replace('mm', minutes)
    .replace('ss', seconds)
}

export function timeAgo(date) {
  const now = new Date()
  const past = new Date(date)
  const diff = now - past
  
  const seconds = Math.floor(diff / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)
  
  if (days > 0) return `${days}天前`
  if (hours > 0) return `${hours}小时前`
  if (minutes > 0) return `${minutes}分钟前`
  return '刚刚'
}
```

### 2. 存储工具

```javascript
// utils/storageUtils.js
export const storage = {
  set(key, value, expire = null) {
    const data = {
      value,
      expire: expire ? Date.now() + expire : null
    }
    localStorage.setItem(key, JSON.stringify(data))
  },
  
  get(key) {
    const item = localStorage.getItem(key)
    if (!item) return null
    
    const data = JSON.parse(item)
    
    // 检查是否过期
    if (data.expire && Date.now() > data.expire) {
      localStorage.removeItem(key)
      return null
    }
    
    return data.value
  },
  
  remove(key) {
    localStorage.removeItem(key)
  },
  
  clear() {
    localStorage.clear()
  }
}
```

## 最佳实践示例

### 1. 组件命名规范

```javascript
// 推荐的组件命名
// UserList.vue
// UserProfile.vue
// UserListItem.vue
// BaseButton.vue
// BaseInput.vue
```

### 2. Props验证

```javascript
const props = defineProps({
  // 基础类型检查
  title: String,
  
  // 多个可能的类型
  value: [String, Number],
  
  // 必填字段
  requiredProp: {
    type: String,
    required: true
  },
  
  // 带默认值
  optionalProp: {
    type: String,
    default: 'default value'
  },
  
  // 对象/数组的默认值
  objectProp: {
    type: Object,
    default: () => ({})
  },
  
  // 自定义验证函数
  customProp: {
    type: String,
    validator: (value) => {
      return ['success', 'warning', 'danger'].includes(value)
    }
  }
})
```

### 3. 事件命名规范

```javascript
// 使用kebab-case命名事件
const emit = defineEmits([
  'item-click',
  'user-selected',
  'data-loaded',
  'form-submit'
])

// 触发事件
const handleClick = (item) => {
  emit('item-click', item)
}
```

### 4. 样式最佳实践

```vue
<template>
  <div class="user-card">
    <h3 class="user-card__title">{{ user.name }}</h3>
    <p class="user-card__email">{{ user.email }}</p>
  </div>
</template>

<style scoped>
/* BEM命名规范 */
.user-card {
  padding: 16px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
}

.user-card__title {
  margin: 0 0 8px 0;
  font-size: 18px;
  font-weight: 600;
}

.user-card__email {
  margin: 0;
  color: #666;
}

/* 使用CSS变量 */
.user-card {
  --card-padding: 16px;
  --card-border-color: #e0e0e0;
  --card-border-radius: 8px;
  
  padding: var(--card-padding);
  border: 1px solid var(--card-border-color);
  border-radius: var(--card-border-radius);
}
</style>
```

---

这些示例涵盖了Vue3开发中最常用的场景和最佳实践。通过学习和实践这些代码示例，你将能够快速掌握Vue3的开发技巧！🚀