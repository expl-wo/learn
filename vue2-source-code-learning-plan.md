# Vue2 源码学习计划

## 📚 学习目标

深入理解Vue2的核心原理，掌握响应式系统、虚拟DOM、模板编译等核心机制，提升前端架构能力和问题排查能力。

## 🎯 学习前置知识

- [ ] 熟练掌握JavaScript ES6+语法
- [ ] 理解原型链、闭包、this指向等核心概念
- [ ] 熟悉DOM操作和事件机制
- [ ] 了解设计模式（观察者模式、单例模式等）
- [ ] 掌握TypeScript基础（可选，但推荐）

## 📖 学习资源

### 官方资源
- **Vue2官方文档**: https://v2.cn.vuejs.org/
- **Vue2源码仓库**: https://github.com/vuejs/vue/tree/2.6
- **Vue2源码在线阅读**: https://github.com/vuejs/vue/blob/2.6/src/core/instance/index.js

### 推荐书籍
1. **《Vue.js设计与实现》** - 霍春阳（虽然主要讲Vue3，但原理相通）
2. **《深入浅出Vue.js》** - 刘博文
3. **《Vue.js源码解析》** - 黄轶

### 优质文章和教程
- **Vue2源码解析系列**: https://ustbhuangyi.github.io/vue-analysis/
- **Vue源码逐行分析**: https://github.com/answershuto/learnVue
- **Vue2源码思维导图**: https://github.com/answershuto/learnVue/blob/main/docs/Vue2.x%E6%BA%90%E7%A0%81%E5%AD%A6%E4%B9%A0%E6%80%BB%E7%BB%93.md
- **Vue2响应式原理详解**: https://juejin.cn/post/6844903696366960648

### 视频教程
- **Vue2源码解析**: B站搜索"Vue2源码"
- **黄轶Vue源码课程**: https://coding.imooc.com/class/228.html
- **珠峰Vue源码课程**: https://www.zhufengpeixun.cn/

### 实用工具
- **Vue2源码调试环境**: https://github.com/vuejs/vue/blob/dev/.github/CONTRIBUTING.md
- **Vue DevTools**: 浏览器插件，用于调试Vue应用
- **Flow类型检查**: Vue2使用Flow进行类型检查

## 🗓️ 学习计划（8周）

### 第1周：环境搭建与整体架构

**学习目标**：
- 搭建Vue2源码调试环境
- 理解Vue2的整体架构和目录结构
- 掌握Vue2的初始化流程

**学习内容**：
1. **环境搭建**
   ```bash
   # 克隆Vue2源码
   git clone https://github.com/vuejs/vue.git
   cd vue
   git checkout 2.6
   
   # 安装依赖
   npm install
   
   # 构建开发版本
   npm run dev
   
   # 运行测试
   npm run test
   ```

2. **目录结构分析**
   ```
   src/
   ├── compiler/        # 模板编译相关
   ├── core/            # 核心代码
   │   ├── components/  # 内置组件
   │   ├── config.js    # 全局配置
   │   ├── global-api/  # 全局API
   │   ├── instance/    # 实例相关
   │   ├── observer/    # 响应式系统
   │   ├── util/        # 工具函数
   │   └── vdom/        # 虚拟DOM
   ├── platforms/       # 平台相关代码
   ├── server/          # 服务端渲染
   └── sfc/             # 单文件组件解析
   ```

3. **核心文件**
   - [`src/core/instance/index.js`](src/core/instance/index.js) - Vue构造函数
   - [`src/core/index.js`](src/core/index.js) - Vue入口
   - [`src/platforms/web/entry-runtime-with-compiler.js`](src/platforms/web/entry-runtime-with-compiler.js) - Web平台入口

**实践任务**：
- [ ] 成功运行Vue2源码
- [ ] 在源码中添加console.log，观察初始化流程
- [ ] 绘制Vue2整体架构图

### 第2周：响应式系统（Observer）

**学习目标**：
- 理解Object.defineProperty的原理
- 掌握Observer、Dep、Watcher三个核心类
- 理解依赖收集和派发更新的机制

**学习内容**：
1. **核心文件**
   - [`src/core/observer/index.js`](src/core/observer/index.js) - Observer类
   - [`src/core/observer/dep.js`](src/core/observer/dep.js) - Dep类
   - [`src/core/observer/watcher.js`](src/core/observer/watcher.js) - Watcher类
   - [`src/core/observer/array.js`](src/core/observer/array.js) - 数组响应式处理

2. **核心概念**
   ```javascript
   // Observer - 观察者，将数据对象转换为响应式
   class Observer {
     constructor(value) {
       this.value = value
       this.dep = new Dep()
       this.walk(value)
     }
     
     walk(obj) {
       Object.keys(obj).forEach(key => {
         defineReactive(obj, key, obj[key])
       })
     }
   }
   
   // Dep - 依赖收集器，存储Watcher
   class Dep {
     constructor() {
       this.subs = []
     }
     
     addSub(sub) {
       this.subs.push(sub)
     }
     
     notify() {
       this.subs.forEach(sub => sub.update())
     }
   }
   
   // Watcher - 观察者，当数据变化时执行回调
   class Watcher {
     constructor(vm, expOrFn, cb) {
       this.vm = vm
       this.getter = expOrFn
       this.cb = cb
       this.value = this.get()
     }
     
     get() {
       Dep.target = this
       const value = this.getter.call(this.vm, this.vm)
       Dep.target = null
       return value
     }
     
     update() {
       const value = this.get()
       this.cb.call(this.vm, value, this.value)
     }
   }
   ```

3. **响应式原理**
   - 数据劫持：使用Object.defineProperty拦截getter/setter
   - 依赖收集：在getter中收集依赖
   - 派发更新：在setter中通知依赖更新

**实践任务**：
- [ ] 手写简化版的响应式系统
- [ ] 实现数组的响应式处理
- [ ] 理解$set和$delete的实现原理

### 第3周：虚拟DOM与Diff算法

**学习目标**：
- 理解虚拟DOM的概念和优势
- 掌握VNode的数据结构
- 理解Diff算法的核心逻辑

**学习内容**：
1. **核心文件**
   - [`src/core/vdom/vnode.js`](src/core/vdom/vnode.js) - VNode类
   - [`src/core/vdom/patch.js`](src/core/vdom/patch.js) - patch函数
   - [`src/core/vdom/create-element.js`](src/core/vdom/create-element.js) - 创建元素
   - [`src/core/vdom/create-component.js`](src/core/vdom/create-component.js) - 创建组件

2. **VNode结构**
   ```javascript
   class VNode {
     constructor(
       tag,
       data,
       children,
       text,
       elm,
       context,
       componentOptions,
       asyncFactory
     ) {
       this.tag = tag
       this.data = data
       this.children = children
       this.text = text
       this.elm = elm
       this.ns = undefined
       this.context = context
       this.functionalContext = undefined
       this.key = data && data.key
       this.componentOptions = componentOptions
       this.componentInstance = undefined
       this.parent = undefined
       this.raw = false
       this.isStatic = false
       this.isRootInsert = true
       this.isComment = false
       this.isCloned = false
       this.isOnce = false
     }
   }
   ```

3. **Diff算法核心**
   - 同层比较：只比较同一层级的节点
   - Key的作用：通过key优化节点复用
   - 双端比较：从两端向中间比较

**实践任务**：
- [ ] 手写简化版的VNode类
- [ ] 实现简单的Diff算法
- [ ] 理解key在列表渲染中的作用

### 第4周：模板编译

**学习目标**：
- 理解模板到渲染函数的转换过程
- 掌握AST（抽象语法树）的概念
- 理解编译器的三个阶段

**学习内容**：
1. **核心文件**
   - [`src/compiler/index.js`](src/compiler/index.js) - 编译器入口
   - [`src/compiler/parser/index.js`](src/compiler/parser/index.js) - 解析器
   - [`src/compiler/optimizer.js`](src/compiler/optimizer.js) - 优化器
   - [`src/compiler/codegen/index.js`](src/compiler/codegen/index.js) - 代码生成器

2. **编译流程**
   ```
   模板字符串 → 解析器 → AST → 优化器 → 优化后的AST → 代码生成器 → 渲染函数
   ```

3. **解析器**
   - 正则表达式匹配
   - 构建AST树
   - 处理指令、插值、事件等

4. **优化器**
   - 标记静态节点
   - 标记静态根节点
   - 减少patch时的比较

5. **代码生成器**
   - 将AST转换为渲染函数字符串
   - 生成with(this)包裹的代码

**实践任务**：
- [ ] 手写简单的模板解析器
- [ ] 理解AST的结构
- [ ] 实现简单的代码生成器

### 第5周：组件系统

**学习目标**：
- 理解组件的创建和挂载过程
- 掌握组件通信机制
- 理解生命周期钩子

**学习内容**：
1. **核心文件**
   - [`src/core/vdom/create-component.js`](src/core/vdom/create-component.js) - 创建组件VNode
   - [`src/core/instance/init.js`](src/core/instance/init.js) - 组件初始化
   - [`src/core/instance/lifecycle.js`](src/core/instance/lifecycle.js) - 组件生命周期
   - [`src/core/instance/events.js`](src/core/instance/events.js) - 事件系统

2. **组件创建流程**
   ```
   new Vue() → init() → $mount() → compile() → render() → update() → patch()
   ```

3. **生命周期**
   - beforeCreate
   - created
   - beforeMount
   - mounted
   - beforeUpdate
   - updated
   - beforeDestroy
   - destroyed

4. **组件通信**
   - props向下传递
   - events向上传递
   - provide/inject
   - $parent/$children
   - $attrs/$listeners
   - Vuex

**实践任务**：
- [ ] 分析组件的初始化流程
- [ ] 理解父子组件的生命周期顺序
- [ ] 实现自定义组件通信

### 第6周：指令与过滤器

**学习目标**：
- 理解内置指令的实现原理
- 掌握自定义指令的机制
- 理解过滤器的工作原理

**学习内容**：
1. **核心文件**
   - [`src/platforms/web/runtime/directives/index.js`](src/platforms/web/runtime/directives/index.js) - 指令入口
   - [`src/core/vdom/helpers/merge-hook.js`](src/core/vdom/helpers/merge-hook.js) - 钩子合并
   - [`src/platforms/web/runtime/directives/model.js`](src/platforms/web/runtime/directives/model.js) - v-model指令
   - [`src/platforms/web/runtime/directives/show.js`](src/platforms/web/runtime/directives/show.js) - v-show指令

2. **指令钩子**
   - bind
   - inserted
   - update
   - componentUpdated
   - unbind

3. **常用指令**
   - v-model：双向绑定
   - v-if/v-else/v-else-if：条件渲染
   - v-show：显示隐藏
   - v-for：列表渲染
   - v-on：事件绑定
   - v-bind：属性绑定

4. **过滤器**
   - 管道符语法
   - 全局过滤器
   - 局部过滤器

**实践任务**：
- [ ] 分析v-model的实现原理
- [ ] 实现自定义指令
- [ ] 理解v-if和v-show的区别

### 第7周：计算属性与侦听器

**学习目标**：
- 理解计算属性的缓存机制
- 掌握侦听器的实现原理
- 理解两者的区别和使用场景

**学习内容**：
1. **核心文件**
   - [`src/core/instance/state.js`](src/core/instance/state.js) - 状态管理
   - [`src/core/observer/watcher.js`](src/core/observer/watcher.js) - Watcher类

2. **计算属性**
   ```javascript
   // 计算属性本质是一个lazy的Watcher
   const computedWatcherOptions = { lazy: true }
   
   function initComputed(vm, computed) {
     const watchers = vm._computedWatchers = Object.create(null)
     
     for (const key in computed) {
       const userDef = computed[key]
       const getter = typeof userDef === 'function' ? userDef : userDef.get
       
       watchers[key] = new Watcher(
         vm,
         getter || noop,
         noop,
         computedWatcherOptions
       )
       
       defineComputed(vm, key, userDef)
     }
   }
   ```

3. **侦听器**
   ```javascript
   function initWatch(vm, watch) {
     for (const key in watch) {
       const handler = watch[key]
       if (Array.isArray(handler)) {
         for (let i = 0; i < handler.length; i++) {
           createWatcher(vm, key, handler[i])
         }
       } else {
         createWatcher(vm, key, handler)
       }
     }
   }
   ```

4. **区别**
   - 计算属性有缓存，依赖不变不会重新计算
   - 侦听器无缓存，每次变化都会执行
   - 计算属性适合计算派生值
   - 侦听器适合执行异步操作

**实践任务**：
- [ ] 分析计算属性的缓存机制
- [ ] 理解侦听器的immediate和deep选项
- [ ] 对比计算属性和侦听器的性能

### 第8周：高级特性与性能优化

**学习目标**：
- 理解Vue2的高级特性
- 掌握性能优化技巧
- 了解Vue2的局限性

**学习内容**：
1. **高级特性**
   - keep-alive：组件缓存
   - transition：过渡动画
   - slot：插槽
   - async-component：异步组件
   - mixin：混入
   - plugin：插件

2. **性能优化**
   - 虚拟滚动
   - 长列表优化
   - 减少响应式数据
   - 合理使用computed和watch
   - v-once静态节点
   - 函数式组件

3. **Vue2的局限性**
   - 无法检测对象属性的添加/删除
   - 无法检测数组索引和长度的变化
   - 初始渲染性能不如Vue3
   - TypeScript支持不完善

**实践任务**：
- [ ] 分析keep-alive的实现原理
- [ ] 实现性能优化方案
- [ ] 对比Vue2和Vue3的差异

## 🔍 源码阅读技巧

### 1. 从入口开始
```javascript
// 从Vue构造函数开始
function Vue(options) {
  this._init(options)
}

// 追踪_init方法
Vue.prototype._init = function(options) {
  // 初始化流程
}
```

### 2. 使用调试工具
```javascript
// 在源码中添加断点
debugger

// 使用console.log追踪流程
console.log('当前执行到：xxx')
```

### 3. 绘制流程图
- 使用draw.io或ProcessOn绘制流程图
- 标注关键函数和数据流
- 记录重要的判断逻辑

### 4. 做笔记
- 记录核心概念
- 总结设计模式
- 整理关键代码片段

## 📝 学习笔记模板

### 模块名称
**核心文件**：
- 文件路径1
- 文件路径2

**核心概念**：
- 概念1：说明
- 概念2：说明

**关键代码**：
```javascript
// 代码片段
```

**流程图**：
```
流程描述
```

**实践任务**：
- [ ] 任务1
- [ ] 任务2

**心得体会**：
- 学习心得
- 疑问点

## 🎓 学习成果检验

### 阶段测试
1. **基础测试**
   - [ ] 能说出Vue2的整体架构
   - [ ] 能解释响应式原理
   - [ ] 能描述虚拟DOM和Diff算法

2. **进阶测试**
   - [ ] 能手写简化版的响应式系统
   - [ ] 能分析组件的生命周期
   - [ ] 能理解模板编译过程

3. **高级测试**
   - [ ] 能实现自定义指令
   - [ ] 能优化Vue应用性能
   - [ ] 能排查Vue相关问题

### 实战项目
1. **手写Vue2核心功能**
   - [ ] 响应式系统
   - [ ] 虚拟DOM
   - [ ] 模板编译
   - [ ] 组件系统

2. **Vue2源码分析博客**
   - [ ] 响应式原理分析
   - [ ] 虚拟DOM分析
   - [ ] 模板编译分析
   - [ ] 组件系统分析

## 📚 扩展学习

### Vue3源码
- Vue3使用Proxy替代Object.defineProperty
- Vue3使用Composition API
- Vue3性能更好，TypeScript支持更完善

### 相关技术
- **React源码**：对比学习不同框架的设计
- **MobX**：学习其他响应式方案
- **RxJS**：学习响应式编程

### 设计模式
- 观察者模式
- 发布订阅模式
- 单例模式
- 工厂模式
- 策略模式

## 💡 学习建议

1. **循序渐进**：不要试图一次性理解所有内容
2. **动手实践**：理论结合实践，加深理解
3. **画图辅助**：用流程图帮助理解复杂逻辑
4. **多看多练**：反复阅读源码，每次都有新收获
5. **记录总结**：整理学习笔记，形成知识体系
6. **交流讨论**：与他人交流，解决疑问

## 🚀 常见问题

### Q1: 源码太难看不懂怎么办？
A: 先从整体架构入手，理解核心概念，再深入细节。多看文章和视频辅助理解。

### Q2: 需要多长时间才能掌握？
A: 根据基础不同，一般需要2-3个月。建议每天投入2-3小时学习。

### Q3: 学习Vue2源码还有意义吗？
A: 有意义。Vue2的核心原理在Vue3中仍然适用，而且很多项目仍在使用Vue2。

### Q4: 如何检验学习成果？
A: 可以尝试手写简化版的Vue，或者写源码分析文章。

## 📞 学习资源汇总

### 官方资源
- Vue2文档：https://v2.cn.vuejs.org/
- Vue2源码：https://github.com/vuejs/vue/tree/2.6

### 优质文章
- Vue源码解析：https://ustbhuangyi.github.io/vue-analysis/
- Vue源码逐行分析：https://github.com/answershuto/learnVue

### 视频教程
- 黄轶Vue源码：https://coding.imooc.com/class/228.html
- 珠峰Vue源码：https://www.zhufengpeixun.cn/

### 推荐书籍
- 《深入浅出Vue.js》
- 《Vue.js设计与实现》

---

**祝学习顺利！** 🎉