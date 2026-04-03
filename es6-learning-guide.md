# ES6 (ECMAScript 2015) 学习指南

## 📚 目录

- [学习计划](#学习计划)
- [核心知识点](#核心知识点)
- [代码示例](#代码示例)
- [实践项目](#实践项目)
- [学习资源](#学习资源)

---

## 🎯 学习计划

### 第一阶段：基础语法（1-2周）

#### 第1-2天：let 和 const
- **学习目标**：理解块级作用域，掌握变量声明的新方式
- **重点内容**：
  - let 与 var 的区别
  - const 的使用场景
  - 暂时性死区（TDZ）
  - 块级作用域的概念
- **实践任务**：
  - 重写现有代码，将 var 替换为 let/const
  - 编写测试用例验证作用域规则

#### 第3-4天：解构赋值
- **学习目标**：掌握数组、对象、字符串的解构
- **重点内容**：
  - 数组解构
  - 对象解构
  - 字符串解构
  - 函数参数解构
  - 解构的默认值
- **实践任务**：
  - 使用解构简化函数参数
  - 处理 API 响应数据

#### 第5-6天：字符串扩展
- **学习目标**：掌握字符串的新特性和模板字符串
- **重点内容**：
  - 模板字符串
  - 字符串方法（includes, startsWith, endsWith, repeat等）
  - 标签模板
  - Unicode 支持
- **实践任务**：
  - 使用模板字符串重构字符串拼接代码
  - 实现一个简单的模板引擎

#### 第7天：数值扩展
- **学习目标**：了解数值的新特性和方法
- **重点内容**：
  - 二进制和八进制表示法
  - Number.isFinite(), Number.isNaN()
  - Number.parseInt(), Number.parseFloat()
  - Number.isInteger()
  - Math 对象的扩展
- **实践任务**：
  - 编写数值验证工具函数

### 第二阶段：函数与对象（2-3周）

#### 第8-10天：箭头函数
- **学习目标**：掌握箭头函数的语法和使用场景
- **重点内容**：
  - 箭头函数的语法
  - this 指向问题
  - 不适用场景
  - 与普通函数的区别
- **实践任务**：
  - 使用箭头函数重构回调函数
  - 实现数组方法（map, filter, reduce）

#### 第11-13天：函数扩展
- **学习目标**：掌握函数参数的新特性
- **重点内容**：
  - 默认参数
  - rest 参数
  - 扩展运算符
  - name 属性
  - 尾调用优化
- **实践任务**：
  - 编写灵活的工具函数
  - 实现函数柯里化

#### 第14-16天：对象扩展
- **学习目标**：掌握对象的新特性和方法
- **重点内容**：
  - 属性的简洁表示法
  - 属性名表达式
  - 方法的 name 属性
  - Object.is()
  - Object.assign()
  - Object.keys(), Object.values(), Object.entries()
  - 对象的扩展运算符
- **实践任务**：
  - 实现对象深拷贝
  - 编写对象操作工具库

#### 第17-18天：Symbol
- **学习目标**：理解 Symbol 的概念和应用
- **重点内容**：
  - Symbol 的基本用法
  - Symbol 作为属性名
  - Symbol.for() 和 Symbol.keyFor()
  - 内置 Symbol 值
- **实践任务**：
  - 使用 Symbol 实现私有属性
  - 创建自定义迭代器

### 第三阶段：数据结构与集合（1-2周）

#### 第19-21天：Set 和 Map
- **学习目标**：掌握新的数据结构
- **重点内容**：
  - Set 的基本用法
  - Set 的实例属性和方法
  - WeakSet
  - Map 的基本用法
  - Map 的实例属性和方法
  - WeakMap
- **实践任务**：
  - 使用 Set 实现数组去重
  - 使用 Map 实现缓存系统

#### 第22-23天：Proxy 和 Reflect
- **学习目标**：理解元编程的概念
- **重点内容**：
  - Proxy 的基本概念
  - Proxy 实例的方法
  - Proxy.revocable()
  - Reflect 对象
- **实践任务**：
  - 实现数据验证
  - 创建响应式数据对象

#### 第24-25天：Iterator 和 for...of
- **学习目标**：掌握迭代器协议
- **重点内容**：
  - Iterator 的概念
  - 默认 Iterator 接口
  - for...of 循环
  - 使用场景
- **实践任务**：
  - 为自定义对象实现迭代器
  - 实现自定义数据结构

### 第四阶段：异步编程（2-3周）

#### 第26-28天：Promise
- **学习目标**：掌握 Promise 的使用和原理
- **重点内容**：
  - Promise 的基本概念
  - Promise.prototype.then()
  - Promise.prototype.catch()
  - Promise.prototype.finally()
  - Promise.all()
  - Promise.race()
  - Promise.allSettled()
  - Promise.any()
  - Promise.resolve() 和 Promise.reject()
- **实践任务**：
  - 封装 AJAX 请求
  - 实现图片加载
  - 处理多个异步操作

#### 第29-31天：Generator
- **学习目标**：理解 Generator 函数
- **重点内容**：
  - Generator 函数的基本概念
  - next 方法的参数
  - for...of 循环
  - Generator.prototype.throw()
  - Generator.prototype.return()
  - yield* 表达式
  - 作为对象属性的 Generator 函数
- **实践任务**：
  - 实现异步任务队列
  - 创建状态机

#### 第32-35天：async/await
- **学习目标**：掌握异步编程的最佳实践
- **重点内容**：
  - async 函数的基本用法
  - async 函数的返回值
  - await 命令
  - 错误处理
  - 并发处理
  - 与 Promise 的关系
- **实践任务**：
  - 重写 Promise 代码为 async/await
  - 实现异步流程控制
  - 处理复杂的异步场景

### 第五阶段：模块化与类（1-2周）

#### 第36-38天：Class
- **学习目标**：掌握面向对象编程的新语法
- **重点内容**：
  - Class 的基本语法
  - Class 的继承
  - 原生构造函数的继承
  - Class 的取值函数和存值函数
  - Class 的 Generator 方法
  - Class 的静态方法
  - Class 的静态属性和实例属性
  - new.target 属性
- **实践任务**：
  - 使用 Class 重构现有代码
  - 实现设计模式（单例、工厂、观察者）

#### 第39-42天：Module
- **学习目标**：掌握 ES6 模块化
- **重点内容**：
  - 模块化的历史
  - export 命令
  - import 命令
  - 模块的整体加载
  - export default 命令
  - export 与 import 的复合写法
  - 模块的继承
  - 跨模块常量
  - import()
- **实践任务**：
  - 将项目重构为模块化结构
  - 实现工具库的模块化

### 第六阶段：其他特性（1周）

#### 第43-45天：其他新特性
- **学习目标**：了解 ES6 的其他重要特性
- **重点内容**：
  - 二进制数组
  - SIMD
  - 尾调用优化
  - 对象的新增方法
  - 数组的新增方法
- **实践任务**：
  - 探索新特性的应用场景
  - 编写性能测试

#### 第46-49天：综合项目实践
- **学习目标**：将所学知识应用到实际项目中
- **实践任务**：
  - 选择一个综合项目
  - 使用 ES6 特性完成开发
  - 代码审查和优化

---

## 🔑 核心知识点

### 1. let 和 const

#### let 命令
- **块级作用域**：let 声明的变量只在所在的代码块内有效
- **不存在变量提升**：let 声明的变量不会在声明前使用
- **暂时性死区**：在代码块内，使用 let 命令声明变量之前，该变量都是不可用的
- **不允许重复声明**：let 不允许在相同作用域内，重复声明同一个变量

#### const 命令
- **基本用法**：const 声明一个只读的常量
- **本质**：const 实际上保证的，并不是变量的值不得改动，而是变量指向的那个内存地址所保存的数据不得改动
- **适用场景**：声明不会改变的变量、函数、对象等

### 2. 解构赋值

#### 数组解构
```javascript
// 基本用法
let [a, b, c] = [1, 2, 3];

// 默认值
let [foo = true] = [];
let [x, y = 'b'] = ['a'];

// 不完全解构
let [a, [b], d] = [1, [2, 3], 4];
```

#### 对象解构
```javascript
// 基本用法
let { foo, bar } = { foo: 'aaa', bar: 'bbb' };

// 重命名
let { foo: baz } = { foo: 'aaa', bar: 'bbb' };

// 默认值
var {x = 3} = {};
var {x, y = 5} = {x: 1};
```

#### 字符串解构
```javascript
const [a, b, c, d, e] = 'hello';
// a = 'h', b = 'e', c = 'l', d = 'l', e = 'o'
```

### 3. 字符串扩展

#### 模板字符串
```javascript
// 基本用法
let name = "Bob", time = "today";
`Hello ${name}, how are you ${time}?`

// 多行字符串
`In JavaScript this is
 not legal.`

// 嵌套表达式
let x = 1, y = 2;
`${x} + ${y} = ${x + y}`
```

#### 新增方法
- `includes()`：返回布尔值，表示是否找到了参数字符串
- `startsWith()`：返回布尔值，表示参数字符串是否在原字符串的头部
- `endsWith()`：返回布尔值，表示参数字符串是否在原字符串的尾部
- `repeat()`：返回一个新字符串，表示将原字符串重复n次
- `padStart()`、`padEnd()`：字符串补全长度

### 4. 数值扩展

#### 二进制和八进制表示法
```javascript
// 二进制
0b111110111 === 503 // true

// 八进制
0o767 === 503 // true
```

#### 新增方法
- `Number.isFinite()`：检查一个数值是否为有限的
- `Number.isNaN()`：检查一个值是否为 NaN
- `Number.parseInt()`、`Number.parseFloat()`：全局方法移植到 Number 对象
- `Number.isInteger()`：判断一个数值是否为整数
- `Number.EPSILON`：极小的常量
- `Number.isSafeInteger()`：判断整数是否在安全范围内

#### Math 对象扩展
- `Math.trunc()`：去除一个数的小数部分
- `Math.sign()`：判断一个数是正数、负数、还是零
- `Math.cbrt()`：计算一个数的立方根
- `Math.clz32()`：返回一个数的 32 位无符号整数形式有多少个前导 0
- `Math.imul()`：返回两个数以 32 位带符号整数形式相乘的结果
- `Math.fround()`：返回一个数的单精度浮点数形式
- `Math.hypot()`：返回所有参数的平方和的平方根
- `Math.expm1()`：返回 ex - 1
- `Math.log1p()`：返回 1 + x 的自然对数
- `Math.log10()`：返回以 10 为底的 x 的对数
- `Math.log2()`：返回以 2 为底的 x 的对数

### 5. 数组扩展

#### 扩展运算符
```javascript
// 数组展开
console.log(...[1, 2, 3])
// 1 2 3

// 复制数组
const a1 = [1, 2];
const a2 = [...a1];

// 合并数组
const arr1 = ['a', 'b'];
const arr2 = ['c'];
const arr3 = ['d', 'e'];
[...arr1, ...arr2, ...arr3]
```

#### 新增方法
- `Array.from()`：将两类对象转为真正的数组
- `Array.of()`：用于将一组值，转换为数组
- `copyWithin()`：在当前数组内部，将指定位置的成员复制到其他位置
- `find()`、`findIndex()`：找出第一个符合条件的数组成员
- `fill()`：使用给定值，填充一个数组
- `entries()`、`keys()`、`values()`：用于遍历数组
- `includes()`：返回一个布尔值，表示某个数组是否包含给定的值
- `flat()`、`flatMap()`：将嵌套的数组"拉平"

### 6. 函数扩展

#### 默认参数
```javascript
function log(x, y = 'World') {
  console.log(x, y);
}
log('Hello') // Hello World
log('Hello', 'China') // Hello China
```

#### rest 参数
```javascript
function add(...values) {
  let sum = 0;
  for (var val of values) {
    sum += val;
  }
  return sum;
}
add(2, 5, 3) // 10
```

#### 箭头函数
```javascript
// 基本用法
var f = v => v;

// 不需要参数或需要多个参数
var f = () => 5;
var sum = (num1, num2) => num1 + num2;

// 与变量解构结合使用
const full = ({ first, last }) => first + ' ' + last;

// 注意事项
// 1. 函数体内的 this 对象，就是定义时所在的对象，而不是使用时所在的对象
// 2. 不可以当作构造函数
// 3. 不可以使用 arguments 对象
// 4. 不可以使用 yield 命令
```

#### 尾调用优化
- **概念**：某个函数的最后一步是调用另一个函数
- **意义**：只保留内层函数的调用帧，大大节省内存
- **条件**：
  1. 尾调用函数不需要访问外层函数的变量
  2. 尾调用函数不是外层函数返回的值
  3. 尾调用函数之后没有其他操作

### 7. 对象扩展

#### 属性的简洁表示法
```javascript
const foo = 'bar';
const baz = {foo};
baz // {foo: "bar"}

function f(x, y) {
  return {x, y};
}
// 等同于
function f(x, y) {
  return {x: x, y: y};
}
```

#### 属性名表达式
```javascript
let propKey = 'foo';
let obj = {
  [propKey]: true,
  ['a' + 'bc']: 123
};
```

#### 方法的 name 属性
```javascript
const person = {
  sayName() {
    console.log('hello!');
  },
};
person.sayName.name   // "sayName"
```

#### Object.is()
```javascript
Object.is('foo', 'foo')
// true
Object.is({}, {})
// false

// 与 === 的区别
+0 === -0 //true
NaN === NaN // false
Object.is(+0, -0) // false
Object.is(NaN, NaN) // true
```

#### Object.assign()
```javascript
const target = { a: 1 };
const source1 = { b: 2 };
const source2 = { c: 3 };
Object.assign(target, source1, source2);
target // {a:1, b:2, c:3}
```

#### 属性的遍历
- `for...in`：循环遍历对象自身的和继承的可枚举属性（不含 Symbol 属性）
- `Object.keys(obj)`：返回一个数组，包括对象自身的（不含继承的）所有可枚举属性（不含 Symbol 属性）的键名
- `Object.getOwnPropertyNames(obj)`：返回一个数组，包含对象自身的所有属性（不含 Symbol 属性，但是包括不可枚举属性）的键名
- `Object.getOwnPropertySymbols(obj)`：返回一个数组，包含对象自身的所有 Symbol 属性的键名
- `Reflect.ownKeys(obj)`：返回一个数组，包含对象自身的（不含继承的）所有键名，不管键名是 Symbol 或字符串，也不管是否可枚举

### 8. Symbol

#### 基本用法
```javascript
let s = Symbol();
typeof s
// "symbol"

let s1 = Symbol('foo');
let s2 = Symbol('bar');
s1 === s2 // false
```

#### 作为属性名
```javascript
let mySymbol = Symbol();
let a = {};
a[mySymbol] = 'Hello!';
```

#### Symbol.for() 和 Symbol.keyFor()
```javascript
let s1 = Symbol.for('foo');
let s2 = Symbol.for('foo');
s1 === s2 // true

let s1 = Symbol.for("foo");
Symbol.keyFor(s1) // "foo"
```

### 9. Set 和 Map

#### Set
```javascript
// 基本用法
const s = new Set();
[2, 3, 5, 4, 5, 2, 2].forEach(x => s.add(x));
for (let i of s) {
  console.log(i);
}
// 2 3 5 4

// 实例属性和方法
// - Set.prototype.constructor：构造函数，默认就是Set函数
// - Set.prototype.size：返回Set实例的成员总数
// - Set.prototype.add(value)：添加某个值，返回Set结构本身
// - Set.prototype.delete(value)：删除某个值，返回一个布尔值
// - Set.prototype.has(value)：返回一个布尔值，表示该值是否为Set的成员
// - Set.prototype.clear()：清除所有成员，没有返回值
```

#### WeakSet
- 与 Set 的区别：
  1. WeakSet 的成员只能是对象，而不能是其他类型的值
  2. WeakSet 中的对象都是弱引用
  3. WeakSet 不可遍历

#### Map
```javascript
// 基本用法
const m = new Map();
const o = {p: 'Hello World'};
m.set(o, 'content')
m.get(o) // "content"
m.has(o) // true
m.delete(o) // true
m.has(o) // false

// 实例属性和方法
// - size 属性
// - set(key, value)
// - get(key)
// - has(key)
// - delete(key)
// - clear()
// - 遍历方法：keys(), values(), entries(), forEach()
```

#### WeakMap
- 与 Map 的区别：
  1. WeakMap 只接受对象作为键名（null除外）
  2. WeakMap 的键名所指向的对象，不计入内存回收机制
  3. WeakMap 不可遍历

### 10. Proxy 和 Reflect

#### Proxy
```javascript
// 基本用法
var proxy = new Proxy({}, {
  get: function(target, propKey) {
    return 35;
  }
});
proxy.time // 35
proxy.name // 35
proxy.title // 35

// Proxy 实例的方法
// - get(target, propKey, receiver)
// - set(target, propKey, value, receiver)
// - has(target, propKey)
// - deleteProperty(target, propKey)
// - ownKeys(target)
// - getOwnPropertyDescriptor(target, propKey)
// - defineProperty(target, propKey, propDesc)
// - preventExtensions(target)
// - getPrototypeOf(target)
// - isExtensible(target)
// - setPrototypeOf(target, proto)
// - apply(target, object, args)
// - construct(target, args)
```

#### Reflect
```javascript
// Reflect 对象的方法与 Proxy 对象的方法一一对应
// - Reflect.get(target, name, receiver)
// - Reflect.set(target, name, value, receiver)
// - Reflect.has(target, name)
// - Reflect.deleteProperty(target, name)
// - Reflect.construct(target, args)
// - Reflect.getPrototypeOf(target)
// - Reflect.setPrototypeOf(target, prototype)
// - Reflect.apply(func, thisArg, args)
// - Reflect.defineProperty(target, propertyKey, attributes)
// - Reflect.getOwnPropertyDescriptor(target, propertyKey)
// - Reflect.isExtensible(target)
// - Reflect.preventExtensions(target)
// - Reflect.ownKeys(target)
```

### 11. Iterator 和 for...of

#### Iterator 的概念
- Iterator 是一种接口，为各种不同的数据结构提供统一的访问机制
- 任何数据结构只要部署 Iterator 接口，就可以完成遍历操作

#### 默认 Iterator 接口
- ES6 规定，默认的 Iterator 接口部署在数据结构的 `Symbol.iterator` 属性
- 原生具备 Iterator 接口的数据结构：
  - Array
  - Map
  - Set
  - String
  - TypedArray
  - 函数的 arguments 对象
  - NodeList 对象

#### for...of 循环
```javascript
const arr = ['red', 'green', 'blue'];
for(let v of arr) {
  console.log(v); // red green blue
}

const m = new Map();
m.set('a', 1);
m.set('b', 2);
for (let [key, value] of m) {
  console.log(key + " is " + value);
}
```

### 12. Promise

#### 基本概念
- Promise 是异步编程的一种解决方案
- Promise 对象代表一个异步操作，有三种状态：pending、fulfilled、rejected
- 状态一旦改变，就不会再变

#### 基本用法
```javascript
const promise = new Promise(function(resolve, reject) {
  // ... some code
  if (/* 异步操作成功 */){
    resolve(value);
  } else {
    reject(error);
  }
});

promise.then(function(value) {
  // success
}, function(error) {
  // failure
});
```

#### Promise.prototype.then()
- then 方法返回的是一个新的 Promise 实例
- 可以采用链式写法

#### Promise.prototype.catch()
- `.then(null, rejection)` 或 `.then(undefined, rejection)` 的别名
- 用于指定发生错误时的回调函数

#### Promise.prototype.finally()
- 不管 Promise 对象最后状态如何，都会执行的操作

#### Promise.all()
```javascript
const p = Promise.all([p1, p2, p3]);
// p 的状态由 p1、p2、p3 决定
// 只有 p1、p2、p3 的状态都变成 fulfilled，p 的状态才会变成 fulfilled
// 只要 p1、p2、p3 之中有一个被 rejected，p 的状态就变成 rejected
```

#### Promise.race()
```javascript
const p = Promise.race([p1, p2, p3]);
// 只要 p1、p2、p3 之中有一个实例率先改变状态，p 的状态就跟着改变
```

#### Promise.allSettled()
- 等到所有这些参数实例都返回结果，不管是 fulfilled 还是 rejected

#### Promise.any()
- 只要参数实例有一个变成 fulfilled 状态，包装实例就会变成 fulfilled 状态
- 如果所有参数实例都变成 rejected 状态，包装实例就会变成 rejected 状态

#### Promise.resolve() 和 Promise.reject()
```javascript
// Promise.resolve()
Promise.resolve('foo');
// 等同于
new Promise(resolve => resolve('foo'));

// Promise.reject()
Promise.reject('出错了');
// 等同于
new Promise((resolve, reject) => reject('出错了'));
```

### 13. Generator

#### 基本概念
- Generator 函数是 ES6 提供的一种异步编程解决方案
- Generator 函数是一个状态机，封装了多个内部状态
- Generator 函数除了状态机，还是一个遍历器对象生成函数

#### 基本语法
```javascript
function* helloWorldGenerator() {
  yield 'hello';
  yield 'world';
  return 'ending';
}

var hw = helloWorldGenerator();
hw.next()
// { value: 'hello', done: false }
hw.next()
// { value: 'world', done: false }
hw.next()
// { value: 'ending', done: true }
hw.next()
// { value: undefined, done: true }
```

#### yield 表达式
- Generator 函数返回的遍历器对象，只有调用 next 方法才会遍历下一个内部状态
- yield 表达式就是暂停标志

#### next 方法的参数
- yield 表达式本身没有返回值，或者说总是返回 undefined
- next 方法可以带一个参数，该参数就会被当作上一个 yield 表达式的返回值

#### for...of 循环
- for...of 循环可以自动遍历 Generator 函数运行时生成的 Iterator 对象

#### Generator.prototype.throw()
- Generator 函数返回的遍历器对象，都有一个 throw 方法
- 可以在函数体外抛出错误，然后在 Generator 函数体内捕获

#### Generator.prototype.return()
- 返回给定的值，并且终结遍历 Generator 函数

#### yield* 表达式
- 用来在一个 Generator 函数里面执行另一个 Generator 函数

### 14. async/await

#### 基本用法
```javascript
async function timeout(ms) {
  await new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}
async function asyncPrint(value, ms) {
  await timeout(ms);
  console.log(value);
}
asyncPrint('hello world', 50);
```

#### 返回值
- async 函数返回一个 Promise 对象
- async 函数内部 return 语句返回的值，会成为 then 方法回调函数的参数

#### Promise 对象的状态变化
- async 函数返回的 Promise 对象，必须等到内部所有 await 命令后面的 Promise 对象执行完，才会发生状态改变

#### await 命令
- await 命令后面是一个 Promise 对象，返回该对象的结果
- 如果不是 Promise 对象，就直接返回对应的值

#### 错误处理
- 如果 await 后面的异步操作出错，那么等同于 async 函数返回的 Promise 对象被 reject

#### 使用注意点
1. await 命令后面的 Promise 对象，运行结果可能是 rejected
2. 多个 await 命令后面的异步操作，如果不存在继发关系，最好让它们同时触发
3. await 命令只能用在 async 函数之中

### 15. Class

#### 基本语法
```javascript
class Point {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }
  toString() {
    return '(' + this.x + ', ' + this.y + ')';
  }
}
```

#### Class 的继承
```javascript
class ColorPoint extends Point {
  constructor(x, y, color) {
    super(x, y); // 调用父类的constructor(x, y)
    this.color = color;
  }
  toString() {
    return this.color + ' ' + super.toString(); // 调用父类的toString()
  }
}
```

#### 取值函数和存值函数
```javascript
class MyClass {
  constructor() {
    // ...
  }
  get prop() {
    return 'getter';
  }
  set prop(value) {
    console.log('setter: '+value);
  }
}
```

#### 静态方法
```javascript
class Foo {
  static classMethod() {
    return 'hello';
  }
}
Foo.classMethod() // 'hello'
```

#### 静态属性和实例属性
```javascript
// 静态属性
class Foo {
  static prop = 1;
}

// 实例属性
class MyClass {
  myProp = 42;
  constructor() {
    console.log(this.myProp); // 42
  }
}
```

#### new.target 属性
- new 是从构造函数生成实例对象的命令
- ES6 为 new 命令引入了一个 new.target 属性，该属性一般用在构造函数之中，返回 new 命令作用于的那个构造函数

### 16. Module

#### 概述
- ES6 模块的设计思想是尽量的静态化，使得编译时就能确定模块的依赖关系，以及输入和输出的变量
- ES6 模块不是对象，而是通过 export 命令显式指定输出的代码，再通过 import 命令输入

#### export 命令
```javascript
// 导出变量
export var firstName = 'Michael';
export var lastName = 'Jackson';

// 导出函数
export function multiply(x, y) {
  return x * y;
};

// 导出类
export class Person {
  // ...
}

// as 重命名
function v1() { ... }
function v2() { ... }
export {
  v1 as streamV1,
  v2 as streamV2,
  v2 as streamLatestVersion
};
```

#### import 命令
```javascript
// 导入变量
import { firstName, lastName, year } from './profile.js';

// as 重命名
import { lastName as surname } from './profile.js';

// 整体加载
import * as circle from './circle.js';
```

#### 模块的整体加载
```javascript
import * as circle from './circle.js';
console.log('圆面积：' + circle.area(4));
console.log('圆周长：' + circle.circumference(14));
```

#### export default 命令
```javascript
// 默认导出
export default function () {
  console.log('foo');
}

// 导入
import customName from './export-default.js';
```

#### export 与 import 的复合写法
```javascript
export { foo, bar } from 'my_module';
// 等同于
import { foo, bar } from 'my_module';
export { foo, bar };
```

#### 模块的继承
```javascript
export * from 'circle';
export var e = 2.71828182846;
export default function(x) {
  return Math.exp(x);
}
```

#### 跨模块常量
```javascript
// constants.js 模块
export const A = 1;
export const B = 3;
export const C = 4;

// test1.js 模块
import * as constants from './constants.js';
console.log(constants.A); // 1
console.log(constants.B); // 3
```

#### import()
- import() 函数支持动态加载模块
- 返回一个 Promise 对象

```javascript
const main = document.querySelector('main');
import(`./section-modules/${someVariable}.js`)
  .then(module => {
    module.loadPageInto(main);
  })
  .catch(err => {
    main.textContent = err.message;
  });
```

---

## 💻 代码示例

### 示例1：使用 let 和 const 重构代码

```javascript
// ES5
var name = 'John';
var age = 30;
var isStudent = false;

if (isStudent) {
  var name = 'Student John';
  console.log(name); // 'Student John'
}
console.log(name); // 'Student John' (var 没有块级作用域)

// ES6
const name = 'John';
let age = 30;
const isStudent = false;

if (isStudent) {
  const name = 'Student John';
  console.log(name); // 'Student John'
}
console.log(name); // 'John' (const 有块级作用域)
```

### 示例2：解构赋值应用

```javascript
// 交换变量
let a = 1, b = 2;
[a, b] = [b, a];
console.log(a, b); // 2 1

// 从函数返回多个值
function example() {
  return [1, 2, 3];
}
let [x, y, z] = example();

// 提取 JSON 数据
let jsonData = {
  id: 42,
  status: "OK",
  data: [867, 5309]
};
let { id, status, data: number } = jsonData;

// 函数参数的默认值
jQuery.ajax = function (url, {
  async = true,
  beforeSend = function () {},
  cache = true,
  complete = function () {},
  crossDomain = false,
  global = true,
  // ... more config
} = {}) {
  // ... do stuff
};
```

### 示例3：箭头函数应用

```javascript
// 简化回调函数
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
console.log(doubled); // [2, 4, 6, 8, 10]

// 保留 this 指向
const obj = {
  name: 'John',
  greet: function() {
    setTimeout(() => {
      console.log(`Hello, ${this.name}!`);
    }, 1000);
  }
};
obj.greet(); // 'Hello, John!' (1秒后)

// 数组方法链式调用
const result = numbers
  .filter(n => n % 2 === 0)
  .map(n => n * 2)
  .reduce((sum, n) => sum + n, 0);
console.log(result); // 12 (2*2 + 4*2 = 12)
```

### 示例4：Promise 应用

```javascript
// 封装 AJAX 请求
function getJSON(url) {
  return new Promise(function(resolve, reject) {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', url);
    xhr.onload = function() {
      if (xhr.status === 200) {
        resolve(xhr.responseText);
      } else {
        reject(new Error(xhr.statusText));
      }
    };
    xhr.onerror = function() {
      reject(new Error('Network Error'));
    };
    xhr.send();
  });
}

// 使用 Promise
getJSON('/api/data')
  .then(data => {
    console.log('Success:', data);
    return getJSON('/api/more-data');
  })
  .then(data => {
    console.log('More data:', data);
  })
  .catch(error => {
    console.error('Error:', error);
  });

// Promise.all 并发请求
Promise.all([
  getJSON('/api/user'),
  getJSON('/api/posts'),
  getJSON('/api/comments')
])
  .then(([user, posts, comments]) => {
    console.log('All data loaded:', { user, posts, comments });
  })
  .catch(error => {
    console.error('One or more requests failed:', error);
  });
```

### 示例5：async/await 应用

```javascript
// 重写上面的 Promise 代码
async function fetchAllData() {
  try {
    const data = await getJSON('/api/data');
    console.log('Success:', data);
    
    const moreData = await getJSON('/api/more-data');
    console.log('More data:', moreData);
    
    // 并发请求
    const [user, posts, comments] = await Promise.all([
      getJSON('/api/user'),
      getJSON('/api/posts'),
      getJSON('/api/comments')
    ]);
    
    console.log('All data loaded:', { user, posts, comments });
  } catch (error) {
    console.error('Error:', error);
  }
}

fetchAllData();
```

### 示例6：Class 应用

```javascript
// 定义基类
class Animal {
  constructor(name) {
    this.name = name;
  }
  
  speak() {
    console.log(`${this.name} makes a sound.`);
  }
  
  static info() {
    return 'Animals are living creatures.';
  }
}

// 定义子类
class Dog extends Animal {
  constructor(name, breed) {
    super(name);
    this.breed = breed;
  }
  
  speak() {
    console.log(`${this.name} barks.`);
  }
  
  fetch() {
    console.log(`${this.name} fetches the ball.`);
  }
}

// 使用类
const dog = new Dog('Buddy', 'Golden Retriever');
dog.speak(); // 'Buddy barks.'
dog.fetch(); // 'Buddy fetches the ball.'
console.log(Dog.info()); // 'Animals are living creatures.'
```

### 示例7：模块化应用

```javascript
// math.js - 导出模块
export const PI = 3.14159;

export function add(a, b) {
  return a + b;
}

export function multiply(a, b) {
  return a * b;
}

export default class Calculator {
  constructor() {
    this.result = 0;
  }
  
  add(num) {
    this.result += num;
    return this;
  }
  
  multiply(num) {
    this.result *= num;
    return this;
  }
  
  getResult() {
    return this.result;
  }
}

// main.js - 导入模块
import Calculator, { add, multiply, PI } from './math.js';

const calc = new Calculator();
const result = calc.add(5).multiply(3).getResult();
console.log(result); // 15

console.log(add(2, 3)); // 5
console.log(multiply(4, 5)); // 20
console.log(PI); // 3.14159
```

### 示例8：Set 和 Map 应用

```javascript
// 使用 Set 去重
const array = [1, 2, 2, 3, 4, 4, 5];
const uniqueArray = [...new Set(array)];
console.log(uniqueArray); // [1, 2, 3, 4, 5]

// 使用 Map 实现缓存
const cache = new Map();

function expensiveCalculation(n) {
  if (cache.has(n)) {
    console.log('Cache hit for', n);
    return cache.get(n);
  }
  
  console.log('Calculating for', n);
  const result = n * n; // 模拟耗时计算
  cache.set(n, result);
  return result;
}

console.log(expensiveCalculation(5)); // Calculating for 5, 25
console.log(expensiveCalculation(5)); // Cache hit for 5, 25
console.log(expensiveCalculation(10)); // Calculating for 10, 100
console.log(expensiveCalculation(10)); // Cache hit for 10, 100
```

### 示例9：Proxy 应用

```javascript
// 数据验证
const validator = {
  set: function(obj, prop, value) {
    if (prop === 'age') {
      if (!Number.isInteger(value)) {
        throw new TypeError('The age is not an integer');
      }
      if (value < 0 || value > 150) {
        throw new RangeError('The age is invalid');
      }
    }
    obj[prop] = value;
    return true;
  }
};

const person = new Proxy({}, validator);
person.age = 25;
console.log(person.age); // 25

try {
  person.age = 'twenty-five'; // TypeError
} catch (e) {
  console.error(e.message);
}

try {
  person.age = 200; // RangeError
} catch (e) {
  console.error(e.message);
}

// 响应式数据
function reactive(obj) {
  return new Proxy(obj, {
    get(target, key) {
      console.log(`Getting ${key}`);
      return target[key];
    },
    set(target, key, value) {
      console.log(`Setting ${key} to ${value}`);
      target[key] = value;
      return true;
    }
  });
}

const state = reactive({
  count: 0,
  name: 'John'
});

state.count; // Getting count
state.count = 1; // Setting count to 1
state.name = 'Jane'; // Setting name to Jane
```

### 示例10：Generator 应用

```javascript
// 异步任务队列
function* taskQueue() {
  yield new Promise(resolve => {
    setTimeout(() => {
      console.log('Task 1 completed');
      resolve();
    }, 1000);
  });
  
  yield new Promise(resolve => {
    setTimeout(() => {
      console.log('Task 2 completed');
      resolve();
    }, 1000);
  });
  
  yield new Promise(resolve => {
    setTimeout(() => {
      console.log('Task 3 completed');
      resolve();
    }, 1000);
  });
}

function run(generator) {
  const iterator = generator();
  
  function next() {
    const { value, done } = iterator.next();
    
    if (done) {
      console.log('All tasks completed');
      return;
    }
    
    value.then(next);
  }
  
  next();
}

run(taskQueue);

// 状态机
function* trafficLight() {
  while (true) {
    console.log('Red');
    yield;
    console.log('Yellow');
    yield;
    console.log('Green');
    yield;
  }
}

const light = trafficLight();
light.next(); // Red
light.next(); // Yellow
light.next(); // Green
light.next(); // Red
```

---

## 🚀 实践项目

### 项目1：待办事项应用（Todo App）

**技术要点**：
- 使用 ES6 类组织代码
- 使用箭头函数处理事件
- 使用解构赋值处理数据
- 使用模板字符串渲染 UI
- 使用 localStorage 持久化数据

**功能要求**：
1. 添加待办事项
2. 删除待办事项
3. 标记完成状态
4. 过滤显示（全部/已完成/未完成）
5. 数据持久化

**代码结构**：
```javascript
// TodoItem.js
class TodoItem {
  constructor(text) {
    this.id = Date.now();
    this.text = text;
    this.completed = false;
  }
  
  toggle() {
    this.completed = !this.completed;
  }
}

// TodoApp.js
class TodoApp {
  constructor() {
    this.todos = this.loadTodos();
    this.filter = 'all';
    this.render();
  }
  
  addTodo(text) {
    const todo = new TodoItem(text);
    this.todos.push(todo);
    this.saveTodos();
    this.render();
  }
  
  deleteTodo(id) {
    this.todos = this.todos.filter(todo => todo.id !== id);
    this.saveTodos();
    this.render();
  }
  
  toggleTodo(id) {
    const todo = this.todos.find(todo => todo.id === id);
    if (todo) {
      todo.toggle();
      this.saveTodos();
      this.render();
    }
  }
  
  setFilter(filter) {
    this.filter = filter;
    this.render();
  }
  
  getFilteredTodos() {
    switch (this.filter) {
      case 'completed':
        return this.todos.filter(todo => todo.completed);
      case 'active':
        return this.todos.filter(todo => !todo.completed);
      default:
        return this.todos;
    }
  }
  
  saveTodos() {
    localStorage.setItem('todos', JSON.stringify(this.todos));
  }
  
  loadTodos() {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  }
  
  render() {
    // 渲染逻辑
  }
}
```

### 项目2：天气查询应用

**技术要点**：
- 使用 async/await 处理异步请求
- 使用 Promise 封装 API 调用
- 使用解构赋值处理响应数据
- 使用模板字符串显示天气信息
- 使用错误处理机制

**功能要求**：
1. 输入城市名称查询天气
2. 显示当前天气信息
3. 显示未来几天预报
4. 错误处理和用户提示
5. 加载状态显示

**代码结构**：
```javascript
// WeatherAPI.js
class WeatherAPI {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseUrl = 'https://api.openweathermap.org/data/2.5';
  }
  
  async getCurrentWeather(city) {
    try {
      const response = await fetch(
        `${this.baseUrl}/weather?q=${city}&appid=${this.apiKey}&units=metric`
      );
      
      if (!response.ok) {
        throw new Error('City not found');
      }
      
      const data = await response.json();
      return this.parseCurrentWeather(data);
    } catch (error) {
      console.error('Error fetching weather:', error);
      throw error;
    }
  }
  
  async getForecast(city) {
    try {
      const response = await fetch(
        `${this.baseUrl}/forecast?q=${city}&appid=${this.apiKey}&units=metric`
      );
      
      if (!response.ok) {
        throw new Error('City not found');
      }
      
      const data = await response.json();
      return this.parseForecast(data);
    } catch (error) {
      console.error('Error fetching forecast:', error);
      throw error;
    }
  }
  
  parseCurrentWeather(data) {
    const { name, main, weather, wind } = data;
    return {
      city: name,
      temperature: main.temp,
      humidity: main.humidity,
      description: weather[0].description,
      windSpeed: wind.speed
    };
  }
  
  parseForecast(data) {
    return data.list.map(item => ({
      date: new Date(item.dt * 1000),
      temperature: item.main.temp,
      description: item.weather[0].description
    }));
  }
}

// WeatherApp.js
class WeatherApp {
  constructor(apiKey) {
    this.api = new WeatherAPI(apiKey);
    this.init();
  }
  
  init() {
    this.searchButton = document.getElementById('search');
    this.cityInput = document.getElementById('city');
    this.resultContainer = document.getElementById('result');
    
    this.searchButton.addEventListener('click', () => this.search());
    this.cityInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.search();
    });
  }
  
  async search() {
    const city = this.cityInput.value.trim();
    if (!city) return;
    
    this.showLoading();
    
    try {
      const [current, forecast] = await Promise.all([
        this.api.getCurrentWeather(city),
        this.api.getForecast(city)
      ]);
      
      this.displayWeather(current, forecast);
    } catch (error) {
      this.showError(error.message);
    }
  }
  
  showLoading() {
    this.resultContainer.innerHTML = '<p>Loading...</p>';
  }
  
  showError(message) {
    this.resultContainer.innerHTML = `<p class="error">${message}</p>`;
  }
  
  displayWeather(current, forecast) {
    const html = `
      <div class="weather-info">
        <h2>${current.city}</h2>
        <p>Temperature: ${current.temperature}°C</p>
        <p>Humidity: ${current.humidity}%</p>
        <p>Description: ${current.description}</p>
        <p>Wind Speed: ${current.windSpeed} m/s</p>
      </div>
      <div class="forecast">
        <h3>5-Day Forecast</h3>
        ${forecast.map(day => `
          <div class="forecast-item">
            <p>${day.date.toLocaleDateString()}</p>
            <p>${day.temperature}°C</p>
            <p>${day.description}</p>
          </div>
        `).join('')}
      </div>
    `;
    
    this.resultContainer.innerHTML = html;
  }
}
```

### 项目3：图片懒加载库

**技术要点**：
- 使用 Intersection Observer API
- 使用 Class 封装功能
- 使用箭头函数和 this 绑定
- 使用解构赋值处理配置
- 使用默认参数

**功能要求**：
1. 自动检测图片进入视口
2. 延迟加载图片
3. 支持占位图
4. 支持错误处理
5. 可配置选项

**代码结构**：
```javascript
class LazyLoad {
  constructor(options = {}) {
    this.defaults = {
      selector: 'img[data-src]',
      rootMargin: '0px',
      threshold: 0.1,
      placeholder: 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
    };
    
    this.options = { ...this.defaults, ...options };
    this.images = document.querySelectorAll(this.options.selector);
    this.observer = null;
    
    this.init();
  }
  
  init() {
    if (!('IntersectionObserver' in window)) {
      this.loadAllImages();
      return;
    }
    
    this.observer = new IntersectionObserver(
      this.onIntersection.bind(this),
      {
        rootMargin: this.options.rootMargin,
        threshold: this.options.threshold
      }
    );
    
    this.images.forEach(img => {
      img.src = this.options.placeholder;
      this.observer.observe(img);
    });
  }
  
  onIntersection(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        this.loadImage(entry.target);
        this.observer.unobserve(entry.target);
      }
    });
  }
  
  loadImage(img) {
    const src = img.dataset.src;
    
    if (!src) return;
    
    const image = new Image();
    
    image.onload = () => {
      img.src = src;
      img.classList.add('loaded');
    };
    
    image.onerror = () => {
      img.classList.add('error');
    };
    
    image.src = src;
  }
  
  loadAllImages() {
    this.images.forEach(img => this.loadImage(img));
  }
  
  destroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}

// 使用示例
const lazyLoad = new LazyLoad({
  selector: 'img[data-src]',
  rootMargin: '50px',
  threshold: 0.1
});
```

### 项目4：简单的状态管理库

**技术要点**：
- 使用 Proxy 实现响应式
- 使用 Set 管理订阅者
- 使用箭头函数和闭包
- 使用解构赋值
- 使用模块化

**功能要求**：
1. 创建响应式状态
2. 订阅状态变化
3. 更新状态
4. 计算属性
5. 支持嵌套对象

**代码结构**：
```javascript
// store.js
class Store {
  constructor(initialState = {}) {
    this.state = this.makeReactive(initialState);
    this.subscribers = new Set();
    this.computed = new Map();
  }
  
  makeReactive(obj) {
    return new Proxy(obj, {
      get: (target, key) => {
        return target[key];
      },
      set: (target, key, value) => {
        const oldValue = target[key];
        target[key] = value;
        
        if (oldValue !== value) {
          this.notify();
        }
        
        return true;
      }
    });
  }
  
  subscribe(callback) {
    this.subscribers.add(callback);
    
    // 返回取消订阅函数
    return () => {
      this.subscribers.delete(callback);
    };
  }
  
  notify() {
    this.subscribers.forEach(callback => callback(this.state));
  }
  
  setState(newState) {
    Object.assign(this.state, newState);
  }
  
  addComputed(name, getter) {
    this.computed.set(name, getter);
  }
  
  getComputed(name) {
    const getter = this.computed.get(name);
    return getter ? getter(this.state) : undefined;
  }
}

// 使用示例
const store = new Store({
  count: 0,
  name: 'John'
});

// 添加计算属性
store.addComputed('doubleCount', state => state.count * 2);
store.addComputed('greeting', state => `Hello, ${state.name}!`);

// 订阅状态变化
const unsubscribe = store.subscribe(state => {
  console.log('State changed:', state);
  console.log('Double count:', store.getComputed('doubleCount'));
  console.log('Greeting:', store.getComputed('greeting'));
});

// 更新状态
store.setState({ count: 5 });
store.setState({ name: 'Jane' });

// 取消订阅
unsubscribe();
```

### 项目5：简单的路由器

**技术要点**：
- 使用 History API
- 使用 Map 管理路由
- 使用解构赋值处理参数
- 使用正则表达式匹配路由
- 使用事件监听

**功能要求**：
1. 注册路由
2. 导航到不同路由
3. 支持路由参数
4. 支持嵌套路由
5. 404 处理

**代码结构**：
```javascript
class Router {
  constructor() {
    this.routes = new Map();
    this.currentRoute = null;
    this.notFoundHandler = null;
    
    window.addEventListener('popstate', () => this.handleRoute());
  }
  
  register(path, handler) {
    this.routes.set(path, handler);
  }
  
  setNotFound(handler) {
    this.notFoundHandler = handler;
  }
  
  navigate(path) {
    window.history.pushState({}, '', path);
    this.handleRoute();
  }
  
  handleRoute() {
    const path = window.location.pathname;
    let matched = false;
    
    for (const [routePath, handler] of this.routes) {
      const match = this.matchRoute(routePath, path);
      
      if (match) {
        matched = true;
        this.currentRoute = { path, params: match.params };
        handler(match.params);
        break;
      }
    }
    
    if (!matched && this.notFoundHandler) {
      this.notFoundHandler();
    }
  }
  
  matchRoute(routePath, path) {
    const routeParts = routePath.split('/');
    const pathParts = path.split('/');
    
    if (routeParts.length !== pathParts.length) {
      return null;
    }
    
    const params = {};
    
    for (let i = 0; i < routeParts.length; i++) {
      const routePart = routeParts[i];
      const pathPart = pathParts[i];
      
      if (routePart.startsWith(':')) {
        const paramName = routePart.slice(1);
        params[paramName] = pathPart;
      } else if (routePart !== pathPart) {
        return null;
      }
    }
    
    return { params };
  }
  
  start() {
    this.handleRoute();
  }
}

// 使用示例
const router = new Router();

// 注册路由
router.register('/', () => {
  console.log('Home page');
  document.getElementById('app').innerHTML = '<h1>Home</h1>';
});

router.register('/about', () => {
  console.log('About page');
  document.getElementById('app').innerHTML = '<h1>About</h1>';
});

router.register('/users/:id', ({ id }) => {
  console.log('User page:', id);
  document.getElementById('app').innerHTML = `<h1>User ${id}</h1>`;
});

// 404 处理
router.setNotFound(() => {
  console.log('404 Not Found');
  document.getElementById('app').innerHTML = '<h1>404 Not Found</h1>';
});

// 启动路由器
router.start();

// 导航
// router.navigate('/users/123');
```

---

## 📖 学习资源

### 官方文档
- [ECMAScript 2015 Language Specification](https://www.ecma-international.org/ecma-262/6.0/)
- [MDN - JavaScript](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript)

### 推荐书籍
- 《ES6 标准入门》（阮一峰）
- 《深入理解 ES6》
- 《JavaScript 高级程序设计》（第4版）

### 在线教程
- [ES6 入门教程 - 阮一峰](https://es6.ruanyifeng.com/)
- [JavaScript.info - Modern JavaScript](https://javascript.info/)
- [Modern JavaScript Tutorial](https://javascript.info/)

### 视频课程
- [ES6+ 全栈教程](https://www.bilibili.com/video/BV1uJ411k7wy)
- [JavaScript ES6 快速入门](https://www.imooc.com/learn/1045)

### 练习平台
- [ES6 Katas](http://es6katas.org/)
- [JavaScript30](https://javascript30.com/)
- [Codewars](https://www.codewars.com/)

### 工具
- [Babel](https://babeljs.io/) - ES6 转译器
- [ESLint](https://eslint.org/) - 代码检查工具
- [Prettier](https://prettier.io/) - 代码格式化工具

---

## 🎓 学习建议

### 1. 循序渐进
- 不要试图一次性掌握所有特性
- 按照学习计划逐步深入
- 每个知识点都要动手实践

### 2. 理解原理
- 不仅要知道怎么用，还要知道为什么
- 理解 ES6 特性背后的设计思想
- 对比 ES5 和 ES6 的差异

### 3. 实践为主
- 多写代码，少看理论
- 将学到的知识应用到实际项目中
- 遇到问题主动查找资料

### 4. 持续学习
- ES6 之后还有 ES7、ES8、ES9...
- 关注 JavaScript 的最新发展
- 保持学习的热情和习惯

### 5. 代码规范
- 遵循 ESLint 规则
- 使用 Prettier 格式化代码
- 养成良好的编码习惯

---

## 📝 总结

ES6 是 JavaScript 发展史上的一个重要里程碑，它引入了许多新特性和语法糖，大大提升了开发效率和代码质量。通过系统学习 ES6，你将能够：

1. 编写更简洁、更易读的代码
2. 提高开发效率
3. 更好地理解现代 JavaScript 框架
4. 为后续学习更高级的 JavaScript 特性打下基础

记住，学习编程最重要的是实践。希望这份学习指南能够帮助你系统地掌握 ES6，并在实际项目中灵活运用！

---

**祝你学习顺利！** 🎉