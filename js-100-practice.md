# JavaScript 从浅入深 100 题训练计划

> 目标：系统掌握 JavaScript，从基础语法到手写实现 Promise、MVVM 等核心原理
> 建议周期：10 周（每周 10 题，每天 1-2 题）

---

## 📅 每日练习计划总览

| 周次 | 主题 | 题号 | 每日建议 |
|------|------|------|----------|
| 第 1 周 | 基础语法 & 数据类型 | 1-10 | 每天 1-2 题 + 复习 |
| 第 2 周 | 函数 & 作用域 & 闭包 | 11-20 | 每天 1-2 题 |
| 第 3 周 | 数组 & 字符串进阶 | 21-30 | 每天 1-2 题 |
| 第 4 周 | 对象 & 原型链 & 继承 | 31-40 | 每天 1-2 题 |
| 第 5 周 | 异步编程基础 | 41-50 | 每天 1-2 题 |
| 第 6 周 | Promise 专题 | 51-60 | 每天 1-2 题 |
| 第 7 周 | 手写实现核心 API | 61-70 | 每天 1-2 题 |
| 第 8 周 | MVVM & 响应式原理 | 71-80 | 每天 1-2 题 |
| 第 9 周 | 性能优化 & 设计模式 | 81-90 | 每天 1-2 题 |
| 第 10 周 | 综合实战 & 源码模拟 | 91-100 | 每天 1-2 题 |

---

## 🟢 第 1 周：基础语法 & 数据类型（题 1-10）

### 题 1：变量声明与提升
**难度**：⭐
**题目**：解释 `var`、`let`、`const` 的区别，并写出以下代码的输出：
```js
console.log(a);
var a = 1;
let b = 2;
console.log(b);
```
**目标**：理解变量提升和暂时性死区

---

### 题 2：数据类型判断
**难度**：⭐
**题目**：手写一个 `getType` 函数，精确判断所有 JavaScript 数据类型（包括数组、null、NaN 等）
**示例**：
```js
getType([])        // "Array"
getType(null)       // "Null"
getType(NaN)       // "NaN"
getType(Promise.resolve()) // "Promise"
```

---

### 题 3：深拷贝实现
**难度**：⭐⭐
**题目**：手写深拷贝函数 `deepClone`，处理基本类型、对象、数组、循环引用、Date、RegExp 等
**要求**：不能使用 `JSON.parse(JSON.stringify())`

---

### 题 4：扁平化数组
**难度**：⭐
**题目**：将多维数组扁平化
```js
// 输入
[1, [2, [3, [4, 5]]]]
// 输出
[1, 2, 3, 4, 5]
```
**要求**：分别用递归、迭代、和 `flat` 方法实现

---

### 题 5：防抖函数（Debounce）
**难度**：⭐⭐
**题目**：手写防抖函数，支持立即执行模式和取消功能
```js
function debounce(fn, delay, immediate) {}
```

---

### 题 6：节流函数（Throttle）
**难度**：⭐⭐
**题目**：手写节流函数，分别用时间戳和定时器两种方式实现，并比较区别

---

### 题 7：柯里化（Curry）
**难度**：⭐⭐
**题目**：实现 `curry` 函数，将多参数函数转换为一系列单参数函数
```js
function add(a, b, c) { return a + b + c; }
const curriedAdd = curry(add);
curriedAdd(1)(2)(3) // 6
curriedAdd(1, 2)(3) // 6
```

---

### 题 8：模板字符串解析
**难度**：⭐⭐
**题目**：实现一个简单的模板字符串解析函数
```js
// 输入
const template = 'Hello, ${name}! You are ${age} years old.';
const data = { name: 'Alice', age: 25 };
// 输出
'Hello, Alice! You are 25 years old.'
```

---

### 题 9：事件总线（Event Bus）
**难度**：⭐⭐
**题目**：实现一个简单的事件总线，支持 `on`、`emit`、`off`、`once` 方法

---

### 题 10：发布订阅模式
**难度**：⭐⭐
**题目**：实现发布订阅模式，与事件总线的区别是什么？

---

## 🟡 第 2 周：函数 & 作用域 & 闭包（题 11-20）

### 题 11：闭包计数器
**难度**：⭐⭐
**题目**：用闭包实现一个计数器，支持 `increment`、`decrement`、`getValue`
```js
const counter = createCounter(10);
counter.increment();
counter.getValue(); // 11
```

---

### 题 12：this 指向
**难度**：⭐⭐
**题目**：以下代码输出什么？解释原因并修改
```js
const obj = {
  value: 1,
  getValue: function() {
    return function() {
      return this.value;
    };
  }
};
console.log(obj.getValue()());
```

---

### 题 13：call / apply / bind 实现
**难度**：⭐⭐⭐
**题目**：手写 `call`、`apply`、`bind` 方法
**要求**：考虑边界情况（this 为 null、参数处理等）

---

### 题 14：new 关键字原理
**难度**：⭐⭐⭐
**题目**：手写 `myNew` 函数，模拟 `new` 关键字的行为
```js
function myNew(fn, ...args) {}
```

---

### 题 15：函数组合（Compose & Pipe）
**难度**：⭐⭐⭐
**题目**：实现 `compose` 和 `pipe` 函数
```js
// compose: 从右到左
compose(f, g, h)(x) === f(g(h(x)))
// pipe: 从左到右
pipe(f, g, h)(x) === h(g(f(x)))
```

---

### 题 16：惰性函数
**难度**：⭐⭐
**题目**：什么是惰性函数？实现一个惰性加载的 `addEvent` 函数

---

### 题 17：递归优化
**难度**：⭐⭐⭐
**题目**：实现尾递归版本的斐波那契数列，并解释为什么尾递归可以被优化

---

### 题 18：函数缓存（Memoization）
**难度**：⭐⭐
**题目**：实现一个 `memoize` 函数，缓存函数的计算结果
```js
const fib = n => n <= 1 ? n : fib(n-1) + fib(n-2);
const memoizedFib = memoize(fib);
```

---

### 题 19：作用域链题目
**难度**：⭐⭐
**题目**：以下代码输出什么？画出示意图
```js
var x = 10;
function foo() {
  var y = 20;
  function bar() {
    var z = 30;
    console.log(x, y, z);
  }
  bar();
}
foo();
```

---

### 题 20：闭包经典面试题
**难度**：⭐⭐⭐
**题目**：以下代码输出什么？如何让它输出 `0 1 2 3 4`？
```js
for (var i = 0; i < 5; i++) {
  setTimeout(() => console.log(i), 0);
}
```

---

## 🟡 第 3 周：数组 & 字符串进阶（题 21-30）

### 题 21：数组去重
**难度**：⭐⭐
**题目**：实现数组去重，要求处理基本类型、NaN、对象引用等边界情况
**要求**：至少用 3 种方法实现

---

### 题 22：数组交集 / 并集 / 差集
**难度**：⭐⭐
**题目**：实现数组的交集、并集、差集（对称差集）
```js
intersection([1,2,3], [2,3,4]) // [2,3]
union([1,2,3], [2,3,4])        // [1,2,3,4]
difference([1,2,3], [2,3,4])   // [1]
```

---

### 题 23：最大子数组和（Kadane 算法）
**难度**：⭐⭐⭐
**题目**：给定一个整数数组，找出和最大的连续子数组
```js
maxSubArray([-2,1,-3,4,-1,2,1,-5,4]) // 6 (子数组 [4,-1,2,1])
```

---

### 题 24：字符串反转
**难度**：⭐
**题目**：反转字符串，要求处理 Unicode 字符（如 emoji）
```js
reverseString("hello")      // "olleh"
reverseString("👋🌍")      // "🌍👋"
```

---

### 题 25：最长无重复子串
**难度**：⭐⭐⭐
**题目**：给定字符串，找出不含重复字符的最长子串长度
```js
lengthOfLongestSubstring("abcabcbb") // 3 ("abc")
```

---

### 题 26：有效括号匹配
**难度**：⭐⭐
**题目**：判断字符串中的括号是否有效匹配
```js
isValid("()[]{}")   // true
isValid("([)]")     // false
```

---

### 题 27：数组乱序（Fisher-Yates）
**难度**：⭐⭐
**题目**：实现数组的随机乱序，保证每个元素在每个位置的概率相等

---

### 题 28：两数之和
**难度**：⭐⭐
**题目**：给定数组和目标值，找出和为目标值的两个数的索引
```js
twoSum([2,7,11,15], 9) // [0,1]
```

---

### 题 29：字符串转整数（atoi）
**难度**：⭐⭐
**题目**：实现 `myAtoi` 函数，模拟 C 语言的 `atoi`
**规则**：忽略前导空格、处理正负号、遇到非数字停止、处理溢出

---

### 题 30：TOP K 高频元素
**难度**：⭐⭐⭐
**题目**：给定数组，返回出现频率最高的前 K 个元素
```js
topKFrequent([1,1,1,2,2,3], 2) // [1,2]
```

---

## 🟠 第 4 周：对象 & 原型链 & 继承（题 31-40）

### 题 31：原型链图解
**难度**：⭐⭐
**题目**：画出 `Object`、`Function`、`Array` 之间的原型链关系图，并解释 `instanceof` 原理

---

### 题 32：继承实现（6 种方式）
**难度**：⭐⭐⭐
**题目**：分别用以下方式实现继承：
1. 原型链继承
2. 构造函数继承
3. 组合继承
4. 原型式继承
5. 寄生式继承
6. 寄生组合式继承（推荐）

---

### 题 33：instanceof 实现
**难度**：⭐⭐⭐
**题目**：手写 `myInstanceof` 函数，模拟 `instanceof` 操作符

---

### 题 34：Object.create 实现
**难度**：⭐⭐⭐
**题目**：手写 `myObjectCreate`，模拟 `Object.create`

---

### 题 35：属性描述符
**难度**：⭐⭐
**题目**：解释 `writable`、`enumerable`、`configurable`，并用 `Object.defineProperty` 实现一个只读属性

---

### 题 36：Proxy 实现属性校验
**难度**：⭐⭐⭐
**题目**：用 `Proxy` 实现一个属性校验器，当设置不符合规则的值时抛出错误
```js
const validator = createValidator({ name: 'string', age: 'number' });
validator.name = 123; // 报错
```

---

### 题 37：Object.freeze 深度冻结
**难度**：⭐⭐
**题目**：实现一个 `deepFreeze` 函数，深度冻结对象及其嵌套属性

---

### 题 38：Mixins 实现
**难度**：⭐⭐⭐
**题目**：用 Mixin 模式实现一个可以复用方法的类，不使用继承

---

### 题 39：类数组转数组
**难度**：⭐
**题目**：将类数组对象（如 `arguments`、`NodeList`）转为真正数组，至少用 4 种方法

---

### 题 40：JSON.stringify 实现
**难度**：⭐⭐⭐
**题目**：手写简易版 `JSON.stringify`，处理基本类型、对象、数组、循环引用

---

## 🔵 第 5 周：异步编程基础（题 41-50）

### 题 41：Event Loop 详解
**难度**：⭐⭐⭐
**题目**：解释 Event Loop 机制，以下代码输出顺序是什么？
```js
console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');
```
**要求**：解释宏任务和微任务的执行顺序

---

### 题 42：回调地狱改造
**难度**：⭐⭐
**题目**：将以下回调嵌套代码用 Promise 重构
```js
asyncTask1((err, result1) => {
  if (err) return handleError(err);
  asyncTask2(result1, (err, result2) => {
    if (err) return handleError(err);
    asyncTask3(result2, (err, result3) => {
      // ...
    });
  });
});
```

---

### 题 43：Generator 基础
**难度**：⭐⭐⭐
**题目**：用 Generator 实现一个简单的异步流程控制
```js
function* gen() {
  const a = yield asyncTask1();
  const b = yield asyncTask2(a);
  return b;
}
```

---

### 题 44：async/await 转 Promise
**难度**：⭐⭐
**题目**：将 async/await 代码转写为等价的 Promise 链式调用

---

### 题 45：Promise.all 实现
**难度**：⭐⭐⭐
**题目**：手写 `promiseAll` 函数，模拟 `Promise.all`
**要求**：处理空数组、非 Promise 值、错误处理

---

### 题 46：Promise.race 实现
**难度**：⭐⭐⭐
**题目**：手写 `promiseRace` 函数，模拟 `Promise.race`

---

### 题 47：Promise.allSettled 实现
**难度**：⭐⭐⭐
**题目**：手写 `promiseAllSettled`，无论成功失败都返回结果

---

### 题 48：Promise.any 实现
**难度**：⭐⭐⭐
**题目**：手写 `promiseAny`，返回第一个成功的结果

---

### 题 49：异步串行执行
**难度**：⭐⭐⭐
**题目**：给定一组异步任务，用多种方式实现串行执行（依次执行）

---

### 题 50：异步并行限制
**难度**：⭐⭐⭐⭐
**题目**：实现 `pLimit`，限制并发异步任务的数量
```js
const limit = pLimit(3);
const tasks = [task1, task2, task3, task4, task5];
// 最多同时执行 3 个任务
await Promise.all(tasks.map(fn => limit(fn)));
```

---

## 🔵 第 6 周：Promise 专题（题 51-60）

### 题 51：手写 Promise（基础版）
**难度**：⭐⭐⭐⭐
**题目**：手写简易版 Promise，支持 `then`、`catch`
**要求**：状态管理（pending/fulfilled/rejected）、then 链式调用

---

### 题 52：手写 Promise（完整版）
**难度**：⭐⭐⭐⭐⭐
**题目**：完整实现 Promise A+ 规范
**要求**：
- 三种状态，状态不可逆
- `then` 方法异步执行（微任务）
- 穿透特性（`then` 参数非函数时的处理）
- 返回值是一个新的 Promise
- 处理 `thenable` 对象

---

### 题 53：Promise 中断
**难度**：⭐⭐⭐
**题目**：如何中断一个正在执行的 Promise？实现 `promiseTimeout` 和 `promiseCancel`

---

### 题 54：Promise 重试机制
**难度**：⭐⭐⭐
**题目**：实现 `promiseRetry`，失败后自动重试指定次数
```js
promiseRetry(fetchData, 3); // 失败后重试 3 次
```

---

### 题 55：Promise 缓存
**难度**：⭐⭐⭐
**题目**：实现 `promiseCache`，缓存 Promise 结果，相同参数只请求一次

---

### 题 56：defer 模式
**难度**：⭐⭐⭐
**题目**：实现 `defer()` 函数，外部控制 Promise 的 resolve/reject
```js
const deferred = defer();
deferred.promise.then(console.log);
deferred.resolve('done');
```

---

### 题 57：Promise.try 实现
**难度**：⭐⭐⭐
**题目**：实现 `Promise.try`，将同步函数和异步函数统一用 Promise 处理

---

### 题 58：异步任务队列
**难度**：⭐⭐⭐
**题目**：实现一个异步任务队列，支持添加任务、按顺序执行、错误处理

---

### 题 59：sleep 函数
**难度**：⭐⭐
**题目**：实现 `sleep` 函数，用 Promise 和 async/await 两种方式

---

### 题 60：Promise 性能优化
**难度**：⭐⭐⭐
**题目**：分析以下代码的性能问题并优化
```js
// 如何优化大量 Promise 的创建和执行？
for (let i = 0; i < 10000; i++) {
  Promise.resolve().then(() => console.log(i));
}
```

---

## 🟣 第 7 周：手写实现核心 API（题 61-70）

### 题 61：Array.map 实现
**难度**：⭐⭐
**题目**：手写 `myMap`，模拟 `Array.prototype.map`
**要求**：处理 `this` 指向、稀疏数组

---

### 题 62：Array.reduce 实现
**难度**：⭐⭐⭐
**题目**：手写 `myReduce`，模拟 `Array.prototype.reduce`
**要求**：处理初始值、空数组

---

### 题 63：Array.flat 实现
**难度**：⭐⭐⭐
**题目**：手写 `myFlat`，支持指定扁平化深度

---

### 题 64：Object.assign 实现
**难度**：⭐⭐
**题目**：手写 `myAssign`，模拟 `Object.assign`

---

### 题 65：Array.sort 排序算法
**难度**：⭐⭐⭐
**题目**：用快速排序和归并排序分别实现数组排序，并比较两者的时间复杂度和适用场景

---

### 题 66：发布订阅 vs 观察者模式
**难度**：⭐⭐⭐
**题目**：分别实现两种模式，并解释它们的区别

---

### 题 67：LRU 缓存实现
**难度**：⭐⭐⭐⭐
**题目**：实现 LRU（最近最少使用）缓存
```js
const cache = new LRUCache(2);
cache.put(1, 1);
cache.put(2, 2);
cache.get(1); // 1
cache.put(3, 3); // 淘汰 key=2
```

---

### 题 68：简单路由实现
**难度**：⭐⭐⭐
**题目**：实现一个简单的哈希路由，支持 `push`、`replace`、`go`、`back`

---

### 题 69：简易模块加载器
**难度**：⭐⭐⭐⭐
**题目**：实现一个简易的 CommonJS 模块加载器，支持 `require` 和 `module.exports`

---

### 题 70：AST 解析基础
**难度**：⭐⭐⭐⭐
**题目**：用正则表达式或递归下降解析器，实现一个简单的四则运算表达式解析器
```js
calculate("1 + 2 * 3") // 7
calculate("(1 + 2) * 3") // 9
```

---

## 🔴 第 8 周：MVVM & 响应式原理（题 71-80）

### 题 71：Object.defineProperty 响应式
**难度**：⭐⭐⭐⭐
**题目**：用 `Object.defineProperty` 实现一个简易的响应式系统
```js
const obj = reactive({ name: 'Alice', age: 25 });
effect(() => console.log(obj.name));
obj.name = 'Bob'; // 自动触发 effect
```

---

### 题 72：Proxy 响应式系统
**难度**：⭐⭐⭐⭐
**题目**：用 `Proxy` 实现完整的响应式系统（Vue 3 风格）
**要求**：支持嵌套对象、数组、集合类型

---

### 题 73：依赖收集 & 派发更新
**难度**：⭐⭐⭐⭐
**题目**：实现 `Dep`（依赖收集器）和 `Watcher`（观察者）
**要求**：理解 `track` 和 `trigger` 原理

---

### 题 74：简易 Virtual DOM
**难度**：⭐⭐⭐⭐⭐
**题目**：实现一个简易的 Virtual DOM
**要求**：
- 用 JS 对象描述 DOM 结构
- 实现 `h` 函数（创建 VNode）
- 实现 `patch` 函数（Diff 算法简化版）

---

### 题 75：Diff 算法实现
**难度**：⭐⭐⭐⭐⭐
**题目**：实现两个 VNode 的 Diff 算法
**要求**：处理同级比较、节点增删、属性更新、key 优化

---

### 题 76：简易 Vue（1）：响应式
**难度**：⭐⭐⭐⭐
**题目**：实现一个简易版 Vue，支持 `data` 响应式

---

### 题 77：简易 Vue（2）：编译模板
**难度**：⭐⭐⭐⭐⭐
**题目**：实现模板编译，将 `{{ name }}` 和 `v-model` 编译为渲染函数

---

### 题 78：简易 Vue（3）：完整版
**难度**：⭐⭐⭐⭐⭐
**题目**：整合响应式和模板编译，实现一个完整的迷你 Vue
**要求**：支持 `data`、`methods`、`computed`、`watch`

---

### 题 79：React useState 原理
**难度**：⭐⭐⭐⭐
**题目**：用闭包和数组模拟 React Hooks 的 `useState` 和 `useEffect`

---

### 题 80：Redux 核心实现
**难度**：⭐⭐⭐⭐
**题目**：实现 Redux 的核心：`createStore`、`combineReducers`、`applyMiddleware`
```js
const store = createStore(reducer, applyMiddleware(logger, thunk));
```

---

## 🔴 第 9 周：性能优化 & 设计模式（题 81-90）

### 题 81：单例模式
**难度**：⭐⭐
**题目**：用 JS 实现单例模式，分别用类和闭包实现

---

### 题 82：工厂模式
**难度**：⭐⭐
**题目**：实现工厂模式，根据传入参数创建不同类型的对象

---

### 题 83：装饰器模式
**难度**：⭐⭐⭐
**题目**：用装饰器模式实现功能增强，分别用类和高阶函数实现

---

### 题 84：适配器模式
**难度**：⭐⭐
**题目**：实现适配器模式，让不兼容的接口可以一起工作

---

### 题 85：迭代器模式
**难度**：⭐⭐⭐
**题目**：实现一个可迭代对象，使其可以使用 `for...of` 遍历

---

### 题 86：内存泄漏分析
**难度**：⭐⭐⭐
**题目**：列举 JS 中常见的内存泄漏场景，并给出解决方案
**场景**：意外的全局变量、被遗忘的定时器、脱离 DOM 的引用、闭包

---

### 题 87：图片懒加载
**难度**：⭐⭐⭐
**题目**：用 `IntersectionObserver` 实现图片懒加载

---

### 题 88：大文件分片上传
**难度**：⭐⭐⭐⭐
**题目**：实现大文件分片上传，支持断点续传
**要求**：分片、hash 计算、并发控制、失败重试

---

### 题 89：Web Worker 实战
**难度**：⭐⭐⭐
**题目**：用 Web Worker 实现斐波那契数列的计算，避免阻塞主线程

---

### 题 90：性能监控 SDK
**难度**：⭐⭐⭐⭐
**题目**：实现一个简易的前端性能监控 SDK
**采集指标**：FCP、LCP、FID、TTI、资源加载时间、错误监控

---

## ⚫ 第 10 周：综合实战 & 源码模拟（题 91-100）

### 题 91：简化版 Express
**难度**：⭐⭐⭐⭐
**题目**：实现一个简化版 Express 框架
**要求**：支持 `get`、`post`、`use`（中间件）、路由匹配

---

### 题 92：简化版 Axios
**难度**：⭐⭐⭐⭐
**题目**：实现一个简化版 Axios
**要求**：支持请求/响应拦截器、请求取消、上传进度、适配器（XHR/Fetch）

---

### 题 93：简化版 Webpack
**难度**：⭐⭐⭐⭐⭐
**题目**：实现一个简化版模块打包器
**要求**：解析依赖、构建依赖图、生成 bundle

---

### 题 94：简化版 Babel
**难度**：⭐⭐⭐⭐⭐
**题目**：用 AST 实现一个 ES6 转 ES5 的简化编译器
**要求**：箭头函数转普通函数、`let/const` 转 `var`、模板字符串转拼接

---

### 题 95：简化版 React
**难度**：⭐⭐⭐⭐⭐
**题目**：实现一个简化版 React
**要求**：`createElement`、`Component`、`render`、`setState`（异步批量更新）

---

### 题 96：简化版 Vue Router
**难度**：⭐⭐⭐⭐
**题目**：实现简化版 Vue Router
**要求**：`hash` 模式和 `history` 模式、路由匹配、嵌套路由、路由守卫

---

### 题 97：简化版 Vuex / Pinia
**难度**：⭐⭐⭐⭐
**题目**：实现简化版状态管理库
**要求**：`state`、`mutations`、`actions`、`getters`、模块化

---

### 题 98：TCP 握手模拟
**难度**：⭐⭐⭐
**题目**：用 JS 模拟 TCP 三次握手和四次挥手的过程

---

### 题 99：前端面试真题综合
**难度**：⭐⭐⭐⭐
**题目**：综合题目，涵盖以上所有知识点
1. 事件循环 + 宏任务微任务
2. 手写 Promise.all
3. 实现深拷贝
4. 解释闭包
5. 实现响应式原理

---

### 题 100：终极挑战：Mini Framework
**难度**：⭐⭐⭐⭐⭐
**题目**：从零实现一个迷你前端框架
**要求**：
- 响应式系统（Proxy 版）
- Virtual DOM + Diff
- 组件系统
- 生命周期
- 简单路由

---

## 📊 难度分布

| 难度 | 星级 | 题号范围 | 数量 |
|------|------|----------|------|
| 入门 | ⭐ | 1-4, 24, 39 | 6 |
| 基础 | ⭐⭐ | 5-10, 11-13, 16, 18-20, 21-22, 26-27, 31, 35, 37, 42, 44, 59, 61-62, 64, 81-84, 85 | 30 |
| 进阶 | ⭐⭐⭐ | 14-15, 17, 23, 25, 28, 30, 32-34, 36, 43, 45-50, 53-58, 63, 65-66, 71, 86-89 | 30 |
| 高级 | ⭐⭐⭐⭐ | 52(部分), 67, 69, 72-73, 76, 80, 82(进阶), 88, 90-92, 96-97 | 12 |
| 专家 | ⭐⭐⭐⭐⭐ | 52(完整), 74-75, 77-78, 93-95, 100 | 8 |

---

## 📝 学习方法建议

### 每日学习流程
```
1. 读题，独立思考 15-30 分钟
2. 尝试手写实现
3. 对照参考答案（或自己查文档）
4. 用测试用例验证
5. 写学习笔记（记录踩坑点）
6. 复习前一天的题目（艾宾浩斯遗忘曲线）
```

### 周复习计划
```
每周日：复习本周 10 题
第 2 周末：复习第 1-2 周所有题目
第 4 周末：复习第 1-4 周所有题目
第 8 周末：复习第 1-8 周所有题目
第 10 周末：全部复习一遍
```

### 自测标准
- ✅ 能独立手写实现
- ✅ 能解释原理和边界情况
- ✅ 能说出时间/空间复杂度
- ✅ 能应对变种题

---

## 🔗 推荐资源

- **MDN**：https://developer.mozilla.org/zh-CN/docs/Web/JavaScript
- **Promise A+ 规范**：https://promisesaplus.com/
- **Vue 3 响应式源码**：https://github.com/vuejs/core
- **You Don't Know JS**：https://github.com/getify/You-Dont-Know-JS
- **33 道 JS 核心题**：https://github.com/yygmind/blog

---

> 💡 **提示**：不要只追求做完，要追求理解。每道题建议用 `console.time` 测试性能，用不同方法对比。
> 🚀 **进阶**：完成这 100 题后，可以尝试阅读 Vue/React 源码，或参与开源项目贡献。
