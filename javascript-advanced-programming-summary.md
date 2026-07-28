# 《JavaScript高级程序设计（第4版）》重要知识点总结

## 📋 目录
1. [JavaScript 简介](#javascript-简介)
2. [HTML中的JavaScript](#html中的javascript)
3. [语言基础](#语言基础)
4. [变量、作用域与内存](#变量作用域与内存)
5. [基本引用类型](#基本引用类型)
6. [集合引用类型](#集合引用类型)
7. [迭代器与生成器](#迭代器与生成器)
8. [对象、类与面向对象编程](#对象类与面向对象编程)
9. [代理与反射](#代理与反射)
10. [函数](#函数)
11. [期约与异步函数](#期约与异步函数)
12. [BOM](#bom)
13. [DOM](#dom)
14. [事件](#事件)
15. [错误处理与调试](#错误处理与调试)
16. [JSON](#json)
17. [Ajax与Fetch](#ajax与fetch)
18. [JavaScript最佳实践](#javascript最佳实践)

---

## 📖 JavaScript 简介

### JavaScript 历史
- **诞生**: 1995年由Brendan Eich在Netscape公司创建
- **标准化**: ECMAScript标准，由ECMA国际组织维护
- **版本演进**: ES1(1997) → ES3(1999) → ES5(2009) → ES6/ES2015 → 现代年度更新

### JavaScript 实现
```
JavaScript = ECMAScript + DOM + BOM
```

- **ECMAScript**: 语言核心语法和类型
- **DOM**: 文档对象模型，操作HTML文档
- **BOM**: 浏览器对象模型，与浏览器交互

### JavaScript 版本
- **ES5**: 严格模式、JSON、数组方法
- **ES6/ES2015**: let/const、箭头函数、类、模块、Promise
- **ES2016+**: 年度更新，async/await、Object.values()等

---

## 🌐 HTML中的JavaScript

### `<script>` 元素
```html
<!-- 外部脚本 -->
<script src="script.js"></script>

<!-- 内联脚本 -->
<script>
  console.log('Hello World');
</script>

<!-- 异步加载 -->
<script src="script.js" async></script>

<!-- 延迟执行 -->
<script src="script.js" defer></script>
```

### 脚本加载策略
- **正常执行**: 阻塞HTML解析，按顺序执行
- **async**: 异步加载，加载完立即执行，不保证顺序
- **defer**: 异步加载，在DOMContentLoaded前执行，保证顺序
- **动态加载**: 通过JavaScript动态创建script元素

### 文档模式
```html
<!-- HTML5文档模式 -->
<!DOCTYPE html>

<!-- 旧版文档模式 -->
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN" 
  "http://www.w3.org/TR/html4/strict.dtd">
```

### `<noscript>` 元素
```html
<noscript>
  <p>您的浏览器不支持JavaScript！</p>
</noscript>
```

---

## 🔤 语言基础

### 语法结构
```javascript
// 严格模式
'use strict';

// 语句结束符
let a = 1; let b = 2; // 分号可选但推荐

// 注释
// 单行注释
/* 多行注释 */
```

### 变量声明
```javascript
// var - 函数作用域，可重复声明，变量提升
var name = 'JavaScript';

// let - 块级作用域，不可重复声明，暂时性死区
let age = 25;

// const - 块级作用域，不可重复声明，必须初始化
const PI = 3.14159;
```

### 数据类型
```javascript
// 原始类型
let str = "Hello";           // String
let num = 42;                // Number
let bool = true;             // Boolean
let nothing = null;          // Null
let notDefined;              // Undefined
let sym = Symbol('id');      // Symbol
let bigInt = 123n;           // BigInt

// 引用类型
let obj = { name: "John" };  // Object
let arr = [1, 2, 3];         // Array
let func = function() {};    // Function
```

### 类型检测
```javascript
// typeof - 检测原始类型
typeof 42;           // "number"
typeof "hello";      // "string"
typeof true;         // "boolean"
typeof undefined;    // "undefined"
typeof null;         // "object" (历史遗留问题)
typeof {};           // "object"
typeof [];           // "object"
typeof function(){}; // "function"

// instanceof - 检测引用类型
[] instanceof Array;     // true
{} instanceof Object;    // true

// Object.prototype.toString.call() - 精确检测
Object.prototype.toString.call([]);    // "[object Array]"
Object.prototype.toString.call({});    // "[object Object]"
```

### 操作符
```javascript
// 算术操作符
let sum = 10 + 5;        // 15
let diff = 10 - 5;       // 5
let product = 10 * 5;    // 50
let quotient = 10 / 5;   // 2
let remainder = 10 % 3;  // 1

// 一元操作符
let num = 5;
num++;                   // 6
num--;                   // 5
++num;                   // 6
--num;                   // 5

// 位操作符
let a = 5;  // 101
let b = 3;  // 011
a & b;      // 001 (1)
a | b;      // 111 (7)
a ^ b;      // 110 (6)
~a;         // 110 (取反)
a << 1;     // 1010 (10)
a >> 1;     // 010 (2)

// 逻辑操作符
let result = true && false;  // false
let result = true || false;  // true
let result = !true;          // false

// 比较操作符
5 == "5";        // true (相等)
5 === "5";       // false (严格相等)
5 != "5";        // true (不等)
5 !== "5";       // false (严格不等)
5 > 3;           // true
5 >= 5;          // true

// 赋值操作符
let x = 10;
x += 5;           // x = x + 5
x -= 3;           // x = x - 3
x *= 2;           // x = x * 2
x /= 4;           // x = x / 4
x %= 3;           // x = x % 3
```

### 语句
```javascript
// 条件语句
if (condition) {
  // 代码块
} else if (anotherCondition) {
  // 代码块
} else {
  // 代码块
}

// switch语句
switch (expression) {
  case value1:
    // 代码块
    break;
  case value2:
    // 代码块
    break;
  default:
    // 代码块
}

// 循环语句
for (let i = 0; i < 10; i++) {
  // 代码块
}

while (condition) {
  // 代码块
}

do {
  // 代码块
} while (condition);

for (let key in object) {
  // 遍历对象属性
}

for (let value of iterable) {
  // 遍历可迭代对象
}

// 控制语句
break;      // 跳出循环
continue;   // 跳过本次迭代
return;     // 返回值
throw;      // 抛出异常
```

---

## 📦 变量、作用域与内存

### 变量声明与提升
```javascript
// var 变量提升
function test() {
  console.log(a);  // undefined (不是错误)
  var a = 10;
  console.log(a);  // 10
}

// let/const 暂时性死区
function test() {
  // console.log(a);  // ReferenceError
  let a = 10;
  console.log(a);    // 10
}
```

### 作用域
```javascript
// 全局作用域
var globalVar = "global";

function outer() {
  // 函数作用域
  var outerVar = "outer";
  
  function inner() {
    // 函数作用域
    var innerVar = "inner";
    console.log(globalVar);  // 可访问
    console.log(outerVar);   // 可访问
    console.log(innerVar);   // 可访问
  }
  
  inner();
  // console.log(innerVar);  // ReferenceError
}

// 块级作用域 (ES6)
if (true) {
  let blockVar = "block";
  const blockConst = "const";
}
// console.log(blockVar);    // ReferenceError
```

### 作用域链
```javascript
var color = "blue";

function changeColor() {
  var anotherColor = "red";
  
  function swapColors() {
    var tempColor = anotherColor;
    anotherColor = color;
    color = tempColor;
    
    // 可以访问所有变量
    console.log(color);        // "red"
    console.log(anotherColor); // "blue"
    console.log(tempColor);    // "red"
  }
  
  swapColors();
  // console.log(tempColor);   // ReferenceError
}

changeColor();
```

### 闭包
```javascript
// 基本闭包
function createCounter() {
  let count = 0;
  
  return function() {
    return ++count;
  };
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2

// 闭包应用 - 私有变量
function Person(name) {
  let _name = name;
  
  return {
    getName: function() {
      return _name;
    },
    setName: function(newName) {
      _name = newName;
    }
  };
}

const person = Person("John");
console.log(person.getName()); // "John"
person.setName("Jane");
console.log(person.getName()); // "Jane"
```

### this 对象
```javascript
// 全局上下文
console.log(this); // window (浏览器) 或 global (Node.js)

// 函数上下文
function func() {
  console.log(this);
}

func();           // window (非严格模式) 或 undefined (严格模式)

// 对象方法
const obj = {
  name: "John",
  sayName: function() {
    console.log(this.name); // "John"
  }
};
obj.sayName();

// 构造函数
function Person(name) {
  this.name = name;
}
const person = new Person("John");
console.log(person.name); // "John"

// 箭头函数
const arrowFunc = () => {
  console.log(this); // 继承外层this
};

// call/apply/bind
function greet(greeting) {
  console.log(`${greeting}, ${this.name}`);
}

const person1 = { name: "John" };
const person2 = { name: "Jane" };

greet.call(person1, "Hello");  // "Hello, John"
greet.apply(person2, ["Hi"]);  // "Hi, Jane"

const boundGreet = greet.bind(person1);
boundGreet("Hey");             // "Hey, John"
```

### 内存管理
```javascript
// 内存回收机制
// 1. 标记清除 (常用)
// 2. 引用计数 (已废弃)

// 内存泄漏示例
function createLeak() {
  const largeObject = new Array(1000000);
  
  // 闭包导致内存泄漏
  return function() {
    // 引用了largeObject，无法被回收
    console.log(largeObject.length);
  };
}

// 避免内存泄漏
function createNoLeak() {
  const largeObject = new Array(1000000);
  const length = largeObject.length; // 只保存需要的值
  
  return function() {
    console.log(length); // 不引用largeObject
  };
}

// 手动清理
let data = { /* 大量数据 */ };
data = null; // 解除引用
```

---

## 🏷️ 基本引用类型

### Object 类型
```javascript
// 对象创建
const obj1 = new Object();
const obj2 = {};
const obj3 = Object.create(null);

// 属性访问
obj.name = "John";
obj["age"] = 25;

// 属性描述符
Object.defineProperty(obj, "property", {
  value: "value",
  writable: true,      // 可写
  enumerable: true,    // 可枚举
  configurable: true   // 可配置
});

// 属性方法
Object.keys(obj);           // 返回可枚举属性数组
Object.values(obj);         // 返回属性值数组
Object.entries(obj);        // 返回键值对数组
Object.hasOwnProperty(obj, "key"); // 检查自有属性
```

### Array 类型
```javascript
// 数组创建
const arr1 = new Array();
const arr2 = [];
const arr3 = new Array(10);
const arr4 = [1, 2, 3];

// 数组方法
// 栈方法
arr.push(4);        // 末尾添加
arr.pop();          // 末尾删除

// 队列方法
arr.shift();        // 开头删除
arr.unshift(0);     // 开头添加

// 排序方法
arr.sort();         // 排序
arr.reverse();      // 反转

// 操作方法
arr.concat([5, 6]); // 连接数组
arr.slice(1, 3);    // 截取数组
arr.splice(1, 2, 7, 8); // 删除并插入

// 查找方法
arr.indexOf(2);     // 查找索引
arr.includes(2);    // 是否包含
arr.find(item => item > 2); // 查找元素
arr.findIndex(item => item > 2); // 查找索引

// 迭代方法
arr.forEach(item => console.log(item));
arr.map(item => item * 2);
arr.filter(item => item > 2);
arr.reduce((sum, item) => sum + item, 0);
arr.every(item => item > 0);
arr.some(item => item > 2);

// ES6+ 新方法
Array.from(arrayLike); // 类数组转数组
Array.of(1, 2, 3);     // 创建数组
arr.fill(0);           // 填充数组
arr.copyWithin(1, 0);  // 复制数组内部元素

// 会修改原数组的方法


```

### Date 类型
```javascript
// 创建日期
const now = new Date();
const date1 = new Date("2023-01-01");
const date2 = new Date(2023, 0, 1, 0, 0, 0);
const date3 = Date.now();

// 获取方法
date.getFullYear();    // 年
date.getMonth();       // 月 (0-11)
date.getDate();        // 日
date.getDay();         // 星期 (0-6)
date.getHours();       // 时
date.getMinutes();     // 分
date.getSeconds();     // 秒
date.getMilliseconds(); // 毫秒
date.getTime();        // 时间戳

// 设置方法
date.setFullYear(2024);
date.setMonth(11);
date.setDate(31);

// 格式化方法
date.toString();       // 完整字符串
date.toDateString();   // 日期部分
date.toTimeString();   // 时间部分
date.toLocaleString(); // 本地格式
date.toISOString();    // ISO格式
```

### RegExp 类型
```javascript
// 创建正则表达式
const reg1 = /pattern/flags;
const reg2 = new RegExp("pattern", "flags");

// 标志
// g - 全局匹配
// i - 忽略大小写
// m - 多行模式
// y - 粘性模式
// u - Unicode模式
// s - dotAll模式

// 方法
reg.test(str);         // 测试匹配
reg.exec(str);         // 执行匹配
str.match(reg);        // 字符串匹配
str.search(reg);       // 搜索匹配
str.replace(reg, replacement); // 替换匹配
str.split(reg);        // 分割字符串

// 示例
const emailReg = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
emailReg.test("test@example.com"); // true
```

### Function 类型
```javascript
// 函数声明
function func1() {
  return "Hello";
}

// 函数表达式
const func2 = function() {
  return "World";
};

// 箭头函数
const func3 = () => "Arrow";

// 函数作为参数
function higherOrder(callback) {
  return callback();
}

higherOrder(() => "Callback");

// 函数作为返回值
function createMultiplier(factor) {
  return function(number) {
    return number * factor;
  };
}

const double = createMultiplier(2);
console.log(double(5)); // 10

// 函数属性
func1.name;             // 函数名
func1.length;           // 参数个数
func1.prototype;        // 原型对象

// 函数方法
func1.call(thisArg, ...args);   // 调用函数
func1.apply(thisArg, argsArray); // 应用函数
func1.bind(thisArg, ...args);   // 绑定this
```

### 基本包装类型
```javascript
// Boolean
const boolObj = new Boolean(true);
boolObj.valueOf(); // true

// Number
const numObj = new Number(42);
numObj.toFixed(2);     // "42.00"
numObj.toExponential(2); // "4.20e+1"
numObj.toPrecision(3);   // "42.0"

// String
const strObj = new String("Hello");
strObj.length;           // 5
strObj.charAt(0);        // "H"
strObj.charCodeAt(0);    // 72
strObj.concat(" World"); // "Hello World"
strObj.slice(0, 2);      // "He"
strObj.substring(0, 2);  // "He"
strObj.substr(0, 2);     // "He"
strObj.indexOf("l");     // 2
strObj.lastIndexOf("l"); // 3
strObj.trim();           // 去除首尾空格
strObj.toUpperCase();    // 转大写
strObj.toLowerCase();    // 转小写
strObj.split("");        // 分割成数组
strObj.replace("l", "L"); // 替换
```

---

## 📚 集合引用类型

### Map 类型
```javascript
// 创建Map
const map = new Map();

// 添加元素
map.set("name", "John");
map.set(1, "number");
map.set({}, "object");

// 获取元素
map.get("name");     // "John"
map.get(1);          // "number"

// 检查元素
map.has("name");     // true
map.has("age");      // false

// 删除元素
map.delete("name");  // true
map.clear();         // 清空所有

// 属性
map.size;            // 元素个数

// 遍历
map.forEach((value, key) => {
  console.log(`${key}: ${value}`);
});

for (const [key, value] of map) {
  console.log(`${key}: ${value}`);
}

// 转换
const arr = Array.from(map); // 转为数组
const obj = Object.fromEntries(map); // 转为对象
```

### Set 类型
```javascript
// 创建Set
const set = new Set();

// 添加元素
set.add(1);
set.add(2);
set.add(2); // 重复元素被忽略

// 检查元素
set.has(1);  // true
set.has(3);  // false

// 删除元素
set.delete(1); // true
set.clear();   // 清空所有

// 属性
set.size;      // 元素个数

// 遍历
set.forEach(value => {
  console.log(value);
});

for (const value of set) {
  console.log(value);
}

// 数组去重
const arr = [1, 2, 2, 3, 3, 4];
const uniqueArr = [...new Set(arr)]; // [1, 2, 3, 4]

// 集合操作
const setA = new Set([1, 2, 3]);
const setB = new Set([3, 4, 5]);

// 并集
const union = new Set([...setA, ...setB]);

// 交集
const intersection = new Set([...setA].filter(x => setB.has(x)));

// 差集
const difference = new Set([...setA].filter(x => !setB.has(x)));
```

### WeakMap 和 WeakSet
```javascript
// WeakMap - 键必须是对象，弱引用
const weakMap = new WeakMap();
const obj = {};

weakMap.set(obj, "value");
weakMap.get(obj); // "value"

// WeakSet - 值必须是对象，弱引用
const weakSet = new WeakSet();
weakSet.add(obj);
weakSet.has(obj); // true

// 特点：
// 1. 键/值必须是对象
// 2. 弱引用，不影响内存回收
// 3. 不可遍历
// 4. 没有 size 属性
```

### 迭代器与生成器
```javascript
// 迭代器接口
const iterable = {
  [Symbol.iterator]() {
    let step = 0;
    return {
      next() {
        if (step < 3) {
          return { value: step++, done: false };
        } else {
          return { value: undefined, done: true };
        }
      }
    };
  }
};

for (const value of iterable) {
  console.log(value); // 0, 1, 2
}

// 生成器函数
function* generator() {
  yield 1;
  yield 2;
  yield 3;
}

const gen = generator();
console.log(gen.next()); // { value: 1, done: false }
console.log(gen.next()); // { value: 2, done: false }
console.log(gen.next()); // { value: 3, done: false }
console.log(gen.next()); // { value: undefined, done: true }

// 生成器应用
function* range(start, end) {
  for (let i = start; i <= end; i++) {
    yield i;
  }
}

for (const num of range(1, 5)) {
  console.log(num); // 1, 2, 3, 4, 5
}

// 异步生成器
async function* asyncGenerator() {
  const data1 = await fetch('/api/data1');
  yield await data1.json();
  
  const data2 = await fetch('/api/data2');
  yield await data2.json();
}
```

---

## 🏗️ 对象、类与面向对象编程

### 对象创建模式
```javascript
// 工厂模式
function createPerson(name, age) {
  return {
    name: name,
    age: age,
    sayName: function() {
      console.log(this.name);
    }
  };
}

// 构造函数模式
function Person(name, age) {
  this.name = name;
  this.age = age;
  this.sayName = function() {
    console.log(this.name);
  };
}

// 原型模式
function Person() {}
Person.prototype.name = "John";
Person.prototype.age = 25;
Person.prototype.sayName = function() {
  console.log(this.name);
};

// 组合模式 (推荐)
function Person(name, age) {
  this.name = name;
  this.age = age;
}
Person.prototype.sayName = function() {
  console.log(this.name);
};

// 动态原型模式
function Person(name, age) {
  this.name = name;
  this.age = age;
  
  if (typeof this.sayName !== "function") {
    Person.prototype.sayName = function() {
      console.log(this.name);
    };
  }
}
```

### 继承
```javascript
// 原型链继承
function SuperType() {
  this.property = true;
}
SuperType.prototype.getSuperValue = function() {
  return this.property;
};

function SubType() {
  this.subProperty = false;
}
SubType.prototype = new SuperType();

// 构造函数继承
function SuperType(name) {
  this.name = name;
}
function SubType(name, age) {
  SuperType.call(this, name);
  this.age = age;
}

// 组合继承 (推荐)
function SuperType(name) {
  this.name = name;
}
SuperType.prototype.sayName = function() {
  console.log(this.name);
};

function SubType(name, age) {
  SuperType.call(this, name); // 继承属性
  this.age = age;
}
SubType.prototype = new SuperType(); // 继承方法
SubType.prototype.constructor = SubType;
SubType.prototype.sayAge = function() {
  console.log(this.age);
};

// 原型式继承
function objectCreate(o) {
  function F() {}
  F.prototype = o;
  return new F();
}

// 寄生式继承
function createAnother(original) {
  const clone = objectCreate(original);
  clone.sayHi = function() {
    console.log("Hi");
  };
  return clone;
}

// 寄生组合式继承 (最佳)
function inheritPrototype(subType, superType) {
  const prototype = objectCreate(superType.prototype);
  prototype.constructor = subType;
  subType.prototype = prototype;
}
```

### ES6 类
```javascript
// 类定义
class Person {
  // 构造函数
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  
  // 实例方法
  sayName() {
    console.log(this.name);
  }
  
  // 静态方法
  static createPerson(name, age) {
    return new Person(name, age);
  }
  
  // 访问器
  get info() {
    return `${this.name} is ${this.age} years old`;
  }
  
  set info(value) {
    const parts = value.split(' is ');
    this.name = parts[0];
    this.age = parseInt(parts[1]);
  }
}

// 继承
class Student extends Person {
  constructor(name, age, grade) {
    super(name, age); // 调用父类构造函数
    this.grade = grade;
  }
  
  // 重写方法
  sayName() {
    super.sayName(); // 调用父类方法
    console.log(`Student: ${this.name}`);
  }
  
  // 新方法
  study() {
    console.log(`${this.name} is studying`);
  }
}

// 私有字段 (ES2022)
class PersonWithPrivate {
  #privateField = "private";
  
  getPrivateField() {
    return this.#privateField;
  }
}
```

---

## 🪞 代理与反射

### Proxy 基础
```javascript
// 创建代理
const target = {
  name: "John",
  age: 25
};

const handler = {
  get(target, property, receiver) {
    console.log(`Getting ${property}`);
    return target[property];
  },
  
  set(target, property, value, receiver) {
    console.log(`Setting ${property} to ${value}`);
    target[property] = value;
    return true;
  }
};

const proxy = new Proxy(target, handler);

proxy.name; // "Getting name" -> "John"
proxy.age = 26; // "Setting age to 26"
```

### 代理捕获器
```javascript
const handler = {
  // 属性读取
  get(target, property, receiver) {
    return Reflect.get(target, property, receiver);
  },
  
  // 属性设置
  set(target, property, value, receiver) {
    return Reflect.set(target, property, value, receiver);
  },
  
  // 属性检查
  has(target, property) {
    return Reflect.has(target, property);
  },
  
  // 属性删除
  deleteProperty(target, property) {
    return Reflect.deleteProperty(target, property);
  },
  
  // 属性描述符
  getOwnPropertyDescriptor(target, property) {
    return Reflect.getOwnPropertyDescriptor(target, property);
  },
  
  // 定义属性
  defineProperty(target, property, descriptor) {
    return Reflect.defineProperty(target, property, descriptor);
  },
  
  // 获取原型
  getPrototypeOf(target) {
    return Reflect.getPrototypeOf(target);
  },
  
  // 设置原型
  setPrototypeOf(target, prototype) {
    return Reflect.setPrototypeOf(target, prototype);
  },
  
  // 可扩展性
  isExtensible(target) {
    return Reflect.isExtensible(target);
  },
  
  // 阻止扩展
  preventExtensions(target) {
    return Reflect.preventExtensions(target);
  },
  
  // 获取自有属性键
  ownKeys(target) {
    return Reflect.ownKeys(target);
  },
  
  // 函数调用
  apply(target, thisArg, argumentsList) {
    return Reflect.apply(target, thisArg, argumentsList);
  },
  
  // 构造函数调用
  construct(target, argumentsList, newTarget) {
    return Reflect.construct(target, argumentsList, newTarget);
  }
};
```

### 代理应用
```javascript
// 数据验证
const validator = {
  set(target, property, value) {
    if (property === 'age' && typeof value !== 'number') {
      throw new TypeError('Age must be a number');
    }
    if (property === 'age' && value < 0) {
      throw new RangeError('Age must be positive');
    }
    target[property] = value;
    return true;
  }
};

const person = new Proxy({}, validator);
person.age = 25; // OK
// person.age = -5; // RangeError

// 属性观察
function createObservable(target, callback) {
  return new Proxy(target, {
    set(target, property, value, receiver) {
      const oldValue = target[property];
      const result = Reflect.set(target, property, value, receiver);
      if (oldValue !== value) {
        callback(property, oldValue, value);
      }
      return result;
    }
  });
}

const observed = createObservable({}, (prop, oldVal, newVal) => {
  console.log(`${prop} changed from ${oldVal} to ${newVal}`);
});

observed.name = "John"; // "name changed from undefined to John"

// 私有属性模拟
const privateProps = new WeakMap();

function createPrivateObject() {
  return new Proxy({}, {
    get(target, property) {
      if (property.startsWith('_')) {
        return privateProps.get(target)[property];
      }
      return target[property];
    },
    
    set(target, property, value) {
      if (property.startsWith('_')) {
        if (!privateProps.has(target)) {
          privateProps.set(target, {});
        }
        privateProps.get(target)[property] = value;
        return true;
      }
      target[property] = value;
      return true;
    }
  });
}
```

---

## ⚡ 函数

### 函数表达式
```javascript
// 函数声明
function funcDeclaration() {
  return "Declaration";
}

// 函数表达式
const funcExpression = function() {
  return "Expression";
};

// 命名函数表达式
const namedFunc = function namedFunction() {
  return namedFunction.name;
};

// 立即执行函数表达式 (IIFE)
(function() {
  console.log("IIFE");
})();

// 带参数的IIFE
(function(name) {
  console.log(`Hello ${name}`);
})("World");

// 箭头函数
const arrowFunc = (param1, param2) => {
  return param1 + param2;
};

// 简化箭头函数
const simpleArrow = param => param * 2;
const noParams = () => "No parameters";

// 箭头函数与this
const obj = {
  name: "John",
  regularFunc: function() {
    console.log(this.name); // "John"
  },
  arrowFunc: () => {
    console.log(this.name); // undefined (继承外层this)
  }
};
```

### 函数参数
```javascript
// 默认参数
function func(a = 1, b = 2) {
  return a + b;
}

// 剩余参数
function sum(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}

// 参数解构
function func({name, age = 25}) {
  console.log(`${name} is ${age} years old`);
}

func({name: "John"}); // "John is 25 years old"

// 参数验证
function func(requiredParam) {
  if (requiredParam === undefined) {
    throw new Error('Parameter is required');
  }
}

// 函数重载模拟
function overload() {
  if (arguments.length === 1) {
    return arguments[0] * 2;
  } else if (arguments.length === 2) {
    return arguments[0] + arguments[1];
  }
}
```

### 函数属性和方法
```javascript
function func() {}

// 属性
func.name;        // "func"
func.length;      // 0 (参数个数)
func.prototype;   // 原型对象

// 方法
func.call(thisArg, ...args);   // 调用函数
func.apply(thisArg, argsArray); // 应用函数
func.bind(thisArg, ...args);   // 绑定this

// 示例
const person = {
  name: "John",
  greet: function(greeting) {
    console.log(`${greeting}, ${this.name}`);
  }
};

const anotherPerson = { name: "Jane" };

person.greet.call(anotherPerson, "Hello"); // "Hello, Jane"
person.greet.apply(anotherPerson, ["Hi"]); // "Hi, Jane"

const boundGreet = person.greet.bind(anotherPerson);
boundGreet("Hey"); // "Hey, Jane"
```

### 高阶函数
```javascript
// 函数作为参数
function higherOrder(callback) {
  return callback();
}

// 函数作为返回值
function createMultiplier(factor) {
  return function(number) {
    return number * factor;
  };
}

// 柯里化
function curry(func) {
  return function curried(...args) {
    if (args.length >= func.length) {
      return func.apply(this, args);
    } else {
      return function(...nextArgs) {
        return curried.apply(this, args.concat(nextArgs));
      };
    }
  };
}

const add = (a, b, c) => a + b + c;
const curriedAdd = curry(add);
console.log(curriedAdd(1)(2)(3)); // 6

// 函数组合
function compose(...funcs) {
  return function(value) {
    return funcs.reduceRight((acc, func) => func(acc), value);
  };
}

const addOne = x => x + 1;
const double = x => x * 2;
const composed = compose(double, addOne);
console.log(composed(3)); // 8
```

### 尾调用优化
```javascript
// 尾调用
function factorial(n, accumulator = 1) {
  if (n === 0) {
    return accumulator;
  }
  return factorial(n - 1, n * accumulator); // 尾调用
}

// 非尾调用
function factorialNonTail(n) {
  if (n === 0) {
    return 1;
  }
  return n * factorialNonTail(n - 1); // 非尾调用
}
```

---

## 🔄 期约与异步函数

### Promise 基础
```javascript
// 创建Promise
const promise = new Promise((resolve, reject) => {
  // 异步操作
  setTimeout(() => {
    if (Math.random() > 0.5) {
      resolve("Success");
    } else {
      reject("Error");
    }
  }, 1000);
});

// 使用Promise
promise
  .then(result => console.log(result))
  .catch(error => console.error(error))
  .finally(() => console.log("Finally"));

// Promise状态
// pending: 初始状态
// fulfilled: 成功状态
// rejected: 失败状态
// settled: 已解决 (fulfilled 或 rejected)
```

### Promise 方法
```javascript
// Promise.resolve()
Promise.resolve("Success").then(console.log); // "Success"

// Promise.reject()
Promise.reject("Error").catch(console.error); // "Error"

// Promise.all() - 所有成功才成功
Promise.all([
  Promise.resolve(1),
  Promise.resolve(2),
  Promise.resolve(3)
]).then(console.log); // [1, 2, 3]

// Promise.race() - 第一个完成的结果
Promise.race([
  Promise.resolve(1),
  Promise.resolve(2)
]).then(console.log); // 1

// Promise.allSettled() - 所有都完成
Promise.allSettled([
  Promise.resolve(1),
  Promise.reject("Error")
]).then(console.log); 
// [{status: "fulfilled", value: 1}, {status: "rejected", reason: "Error"}]

// Promise.any() - 第一个成功
Promise.any([
  Promise.reject("Error1"),
  Promise.resolve(1),
  Promise.reject("Error2")
]).then(console.log); // 1
```

### 链式调用
```javascript
function fetchUser(id) {
  return new Promise(resolve => {
    setTimeout(() => resolve({id, name: "John"}), 1000);
  });
}

function fetchPosts(userId) {
  return new Promise(resolve => {
    setTimeout(() => resolve([
      {id: 1, userId, title: "Post 1"},
      {id: 2, userId, title: "Post 2"}
    ]), 1000);
  });
}

fetchUser(1)
  .then(user => {
    console.log(user);
    return fetchPosts(user.id);
  })
  .then(posts => {
    console.log(posts);
    return posts.length;
  })
  .then(count => {
    console.log(`User has ${count} posts`);
  })
  .catch(error => {
    console.error(error);
  });
```

### 错误处理
```javascript
// 多个catch
promise
  .then(result => {
    throw new Error("New Error");
  })
  .catch(error => {
    console.error("First catch:", error);
    return "Recovery";
  })
  .then(result => {
    console.log(result);
  })
  .catch(error => {
    console.error("Second catch:", error);
  });

// 错误传播
function asyncFunction() {
  return new Promise((resolve, reject) => {
    reject("Error occurred");
  });
}

asyncFunction()
  .then(result => {
    console.log(result);
  })
  .catch(error => {
    console.error(error); // "Error occurred"
    return "Default value";
  })
  .then(result => {
    console.log(result); // "Default value"
  });
```

### async/await
```javascript
// 基本语法
async function fetchData() {
  try {
    const response = await fetch('/api/data');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

// 使用
fetchData()
  .then(data => console.log(data))
  .catch(error => console.error(error));

// 并行执行
async function fetchMultiple() {
  const [user, posts, comments] = await Promise.all([
    fetchUser(),
    fetchPosts(),
    fetchComments()
  ]);
  
  return { user, posts, comments };
}

// 顺序执行
async function fetchSequential() {
  const user = await fetchUser();
  const posts = await fetchPosts(user.id);
  const comments = await fetchComments(posts[0].id);
  
  return { user, posts, comments };
}

// 错误处理
async function handleErrors() {
  try {
    const result = await riskyOperation();
    return result;
  } catch (error) {
    if (error instanceof NetworkError) {
      console.log("Network error, retrying...");
      return await retry();
    } else {
      throw error;
    }
  } finally {
    console.log("Cleanup");
  }
}
```

### 生成器与异步
```javascript
// 异步生成器
async function* asyncGenerator() {
  const data1 = await fetch('/api/data1');
  yield await data1.json();
  
  const data2 = await fetch('/api/data2');
  yield await data2.json();
}

// 使用异步生成器
async function processAsyncGenerator() {
  for await (const data of asyncGenerator()) {
    console.log(data);
  }
}

// co库风格 (简化版)
function co(generator) {
  const gen = generator();
  
  function next(value) {
    const result = gen.next(value);
    
    if (result.done) {
      return Promise.resolve(result.value);
    }
    
    return Promise.resolve(result.value)
      .then(next)
      .catch(error => gen.throw(error));
  }
  
  return next();
}

// 使用
co(function* () {
  const user = yield fetchUser();
  const posts = yield fetchPosts(user.id);
  return posts;
}).then(console.log);
```

---

## 🖥️ BOM (浏览器对象模型)

### window 对象
```javascript
// 全局作用域
var globalVar = "global";
console.log(window.globalVar); // "global"

// 窗口关系
window.top;        // 最顶层窗口
window.parent;     // 父窗口
window.self;       // 当前窗口 (等于window)
window.frames;     // 框架集合

// 窗口位置
window.screenX;    // 窗口X坐标
window.screenY;    // 窗口Y坐标
window.moveTo(x, y); // 移动窗口
window.moveBy(x, y);  // 相对移动窗口

// 窗口大小
window.innerWidth;   // 窗口内部宽度
window.innerHeight;  // 窗口内部高度
window.outerWidth;   // 窗口外部宽度
window.outerHeight;  // 窗口外部高度
window.resizeTo(w, h); // 调整窗口大小
window.resizeBy(w, h); // 相对调整窗口大小

// 滚动位置
window.pageXOffset;  // 水平滚动位置
window.pageYOffset;  // 垂直滚动位置
window.scrollTo(x, y); // 滚动到指定位置
window.scrollBy(x, y);  // 相对滚动

// 打开窗口
const newWindow = window.open(
  "https://example.com", 
  "newWindow", 
  "width=400,height=400"
);
newWindow.close(); // 关闭窗口

// 定时器
const timeoutId = setTimeout(() => {
  console.log("Delayed execution");
}, 1000);

clearTimeout(timeoutId);

const intervalId = setInterval(() => {
  console.log("Repeated execution");
}, 1000);

clearInterval(intervalId);

// requestAnimationFrame
let animationId;
function animate() {
  // 动画逻辑
  animationId = requestAnimationFrame(animate);
}
animate();
cancelAnimationFrame(animationId);
```

### location 对象
```javascript
// 属性
location.href;         // 完整URL
location.protocol;     // 协议 (http:, https:)
location.host;         // 主机名和端口
location.hostname;     // 主机名
location.port;         // 端口
location.pathname;     // 路径
location.search;       // 查询字符串
location.hash;         // 哈希值
location.origin;       // 源

// 方法
location.assign("https://example.com"); // 导航到新URL
location.replace("https://example.com"); // 替换当前URL
location.reload(); // 重新加载页面
location.reload(true); // 强制从服务器重新加载

// 解析查询字符串
function getQueryString() {
  const params = new URLSearchParams(location.search);
  const result = {};
  
  for (const [key, value] of params) {
    result[key] = value;
  }
  
  return result;
}
```

### navigator 对象
```javascript
// 浏览器信息
navigator.userAgent;      // 用户代理字符串
navigator.appName;        // 应用名称
navigator.appVersion;     // 应用版本
navigator.platform;       // 操作系统平台

// 能力检测
navigator.cookieEnabled;  // Cookie是否启用
navigator.onLine;         // 是否在线
navigator.javaEnabled();  // Java是否启用

// 地理位置API
navigator.geolocation.getCurrentPosition(
  position => {
    console.log(position.coords.latitude, position.coords.longitude);
  },
  error => {
    console.error(error);
  }
);

// 观察位置
const watchId = navigator.geolocation.watchPosition(
  position => {
    console.log(position);
  },
  error => {
    console.error(error);
  }
);
navigator.geolocation.clearWatch(watchId);

// 媒体设备
navigator.mediaDevices.getUserMedia({ video: true, audio: true })
  .then(stream => {
    // 使用媒体流
  })
  .catch(error => {
    console.error(error);
  });

// 电池API (实验性)
if ('getBattery' in navigator) {
  navigator.getBattery().then(battery => {
    console.log(battery.level); // 电量级别
    console.log(battery.charging); // 是否充电
  });
}
```

### history 对象
```javascript
// 属性
history.length;  // 历史记录数量
history.state;   // 当前状态对象

// 方法
history.go(-1);          // 后退一页
history.go(1);           // 前进一页
history.back();          // 后退
history.forward();       // 前进

// HTML5 History API
history.pushState({page: 1}, "title 1", "?page=1");
history.replaceState({page: 2}, "title 2", "?page=2");

// 监听历史变化
window.addEventListener('popstate', event => {
  console.log(event.state);
});
```

### screen 对象
```javascript
// 属性
screen.width;           // 屏幕宽度
screen.height;          // 屏幕高度
screen.availWidth;      // 可用宽度
screen.availHeight;     // 可用高度
screen.colorDepth;      // 颜色深度
screen.pixelDepth;      // 像素深度
screen.orientation;     // 屏幕方向

// 屏幕方向
screen.orientation.addEventListener('change', () => {
  console.log(screen.orientation.type);
});
```

---

## 🌳 DOM (文档对象模型)

### 节点层次
```javascript
// 节点类型
Node.ELEMENT_NODE;       // 1 - 元素节点
Node.ATTRIBUTE_NODE;     // 2 - 属性节点
Node.TEXT_NODE;          // 3 - 文本节点
Node.CDATA_SECTION_NODE; // 4 - CDATA节点
Node.ENTITY_REFERENCE_NODE; // 5 - 实体引用节点
Node.ENTITY_NODE;        // 6 - 实体节点
Node.PROCESSING_INSTRUCTION_NODE; // 7 - 处理指令节点
Node.COMMENT_NODE;       // 8 - 注释节点
Node.DOCUMENT_NODE;      // 9 - 文档节点
Node.DOCUMENT_TYPE_NODE; // 10 - 文档类型节点
Node.DOCUMENT_FRAGMENT_NODE; // 11 - 文档片段节点
Node.NOTATION_NODE;      // 12 - 符号节点

// 节点关系
element.parentNode;      // 父节点
element.parentElement;   // 父元素
element.childNodes;      // 所有子节点
element.children;        // 所有子元素
element.firstChild;      // 第一个子节点
element.firstElementChild; // 第一个子元素
element.lastChild;       // 最后一个子节点
element.lastElementChild; // 最后一个子元素
element.nextSibling;     // 下一个兄弟节点
element.nextElementSibling; // 下一个兄弟元素
element.previousSibling; // 上一个兄弟节点
element.previousElementSibling; // 上一个兄弟元素
```

### 节点操作
```javascript
// 创建节点
const element = document.createElement('div');
const text = document.createTextNode('Hello');
const comment = document.createComment('Comment');
const fragment = document.createDocumentFragment();

// 添加节点
parent.appendChild(element);
parent.insertBefore(newElement, referenceElement);

// 克隆节点
const clone = element.cloneNode(true); // 深度克隆
const shallowClone = element.cloneNode(false); // 浅克隆

// 移除节点
parent.removeChild(element);
element.remove(); // 直接移除

// 替换节点
parent.replaceChild(newElement, oldElement);

// 检查节点
element.hasChildNodes(); // 是否有子节点
element.contains(childElement); // 是否包含指定元素
element.isEqualNode(otherElement); // 是否相等
element.isSameNode(otherElement); // 是否是同一个节点
```

### 元素选择
```javascript
// 传统方法
document.getElementById('id');
document.getElementsByTagName('div');
document.getElementsByClassName('class');
document.getElementsByName('name');

// 现代方法
document.querySelector('selector');
document.querySelectorAll('selector');

// 元素方法
element.querySelector('selector');
element.querySelectorAll('selector');
element.closest('selector');
element.matches('selector');

// 选择器示例
document.querySelector('#id');           // ID选择器
document.querySelector('.class');        // 类选择器
document.querySelector('div');           // 标签选择器
document.querySelector('[attr]');        // 属性选择器
document.querySelector('[attr=value]');  // 属性值选择器
document.querySelector(':first-child');  // 伪类选择器
document.querySelector('div.class');     // 组合选择器
```

### 属性操作
```javascript
// 标准属性
element.id = 'myId';
element.className = 'myClass';
element.title = 'My Title';

// 自定义属性
element.setAttribute('data-id', '123');
element.getAttribute('data-id');
element.hasAttribute('data-id');
element.removeAttribute('data-id');

// dataset (data-*属性)
element.dataset.userId = '123';
element.dataset.userId; // '123'

// 类名操作
element.classList.add('class1', 'class2');
element.classList.remove('class1');
element.classList.toggle('class2');
element.classList.contains('class1');
element.classList.replace('oldClass', 'newClass');

// 样式操作
element.style.color = 'red';
element.style.backgroundColor = 'blue';
element.style.cssText = 'color: red; background: blue;';
element.style.setProperty('--custom-property', 'value');
element.style.getPropertyValue('--custom-property');
```

### 文本操作
```javascript
// 文本内容
element.textContent = 'Text content';
element.textContent; // 获取文本内容

// HTML内容
element.innerHTML = '<strong>HTML content</strong>';
element.innerHTML; // 获取HTML内容

// 外部HTML
element.outerHTML; // 包含元素本身的HTML

// 插入文本
element.insertAdjacentText('beforebegin', 'text');
element.insertAdjacentText('afterbegin', 'text');
element.insertAdjacentText('beforeend', 'text');
element.insertAdjacentText('afterend', 'text');

// 插入HTML
element.insertAdjacentHTML('beforebegin', '<div>HTML</div>');
element.insertAdjacentHTML('afterbegin', '<div>HTML</div>');
element.insertAdjacentHTML('beforeend', '<div>HTML</div>');
element.insertAdjacentHTML('afterend', '<div>HTML</div>');
```

### DOM遍历
```javascript
// 遍历所有子节点
function traverseNodes(node, callback) {
  callback(node);
  
  for (let i = 0; i < node.childNodes.length; i++) {
    traverseNodes(node.childNodes[i], callback);
  }
}

// 遍历元素节点
function traverseElements(element, callback) {
  callback(element);
  
  for (let i = 0; i < element.children.length; i++) {
    traverseElements(element.children[i], callback);
  }
}

// 查找特定元素
function findElement(element, selector) {
  if (element.matches(selector)) {
    return element;
  }
  
  for (let i = 0; i < element.children.length; i++) {
    const found = findElement(element.children[i], selector);
    if (found) return found;
  }
  
  return null;
}
```

---

## 🎯 事件

### 事件流
```javascript
// 事件流三个阶段：
// 1. 捕获阶段 (从document到目标元素)
// 2. 目标阶段 (在目标元素上)
// 3. 冒泡阶段 (从目标元素到document)

// 捕获阶段
element.addEventListener('click', handler, true);

// 冒泡阶段 (默认)
element.addEventListener('click', handler, false);
element.addEventListener('click', handler);

// 阻止事件流
event.stopPropagation(); // 阻止事件传播
event.stopImmediatePropagation(); // 阻止同一元素的其他监听器
```

### 事件处理
```javascript
// HTML事件处理程序 (不推荐)
<button onclick="alert('Clicked')">Click</button>

// DOM0级事件处理程序
element.onclick = function() {
  alert('Clicked');
};

// DOM2级事件处理程序
element.addEventListener('click', function() {
  alert('Clicked');
}, false);

// 移除事件监听器
function handler() {
  alert('Clicked');
}
element.addEventListener('click', handler);
element.removeEventListener('click', handler);

// IE事件处理程序 (兼容性)
element.attachEvent('onclick', handler);
element.detachEvent('onclick', handler);
```

### 事件对象
```javascript
element.addEventListener('click', function(event) {
  // 事件基本信息
  event.type;        // 事件类型
  event.target;      // 目标元素
  event.currentTarget; // 当前元素
  event.timeStamp;   // 时间戳
  
  // 事件状态
  event.bubbles;     // 是否冒泡
  event.cancelable;  // 是否可取消
  event.defaultPrevented; // 是否已阻止默认行为
  
  // 事件方法
  event.preventDefault(); // 阻止默认行为
  event.stopPropagation(); // 阻止事件传播
  event.stopImmediatePropagation(); // 立即停止传播
  
  // 鼠标事件特有
  event.clientX;     // 客户区X坐标
  event.clientY;     // 客户区Y坐标
  event.pageX;       // 页面X坐标
  event.pageY;       // 页面Y坐标
  event.screenX;     // 屏幕X坐标
  event.screenY;     // 屏幕Y坐标
  event.button;      // 鼠标按钮
  event.buttons;     // 按下的按钮
  event.relatedTarget; // 相关目标
  
  // 键盘事件特有
  event.key;         // 按键值
  event.code;        // 按键代码
  event.keyCode;     // 按键码 (已废弃)
  event.charCode;    // 字符码 (已废弃)
  event.altKey;      // Alt键状态
  event.ctrlKey;     // Ctrl键状态
  event.shiftKey;    // Shift键状态
  event.metaKey;     // Meta键状态
});
```

### 事件类型
```javascript
// 鼠标事件
click;              // 点击
dblclick;           // 双击
mousedown;          // 鼠标按下
mouseup;            // 鼠标释放
mousemove;          // 鼠标移动
mouseover;          // 鼠标进入
mouseout;           // 鼠标离开
mouseenter;         // 鼠标进入 (不冒泡)
mouseleave;         // 鼠标离开 (不冒泡)
contextmenu;        // 右键菜单
wheel;              // 滚轮事件

// 键盘事件
keydown;            // 按键按下
keyup;              // 按键释放
keypress;           // 字符输入 (已废弃)

// 焦点事件
focus;              // 获得焦点
blur;               // 失去焦点
focusin;            // 获得焦点 (冒泡)
focusout;           // 失去焦点 (冒泡)

// 表单事件
submit;             // 提交表单
reset;              // 重置表单
select;             // 选择文本
input;              // 输入事件
change;             // 值改变
beforeinput;        // 输入前
input;              // 输入时

// 滚动事件
scroll;             // 滚动
resize;             // 调整大小

// 加载事件
load;               // 加载完成
unload;             // 卸载
beforeunload;       // 卸载前
DOMContentLoaded;   // DOM加载完成
readystatechange;   // 就绪状态改变

// 触摸事件
touchstart;         // 触摸开始
touchend;           // 触摸结束
touchmove;          // 触摸移动
touchcancel;        // 触摸取消

// 手势事件
gesturestart;       // 手势开始
gesturechange;      // 手势改变
gestureend;         // 手势结束
```

### 事件委托
```javascript
// 事件委托原理
document.addEventListener('click', function(event) {
  if (event.target.matches('.button')) {
    handleButtonClick(event.target);
  }
});

// 实际应用
function setupEventDelegation(container, selector, handler) {
  container.addEventListener('click', function(event) {
    const target = event.target.closest(selector);
    if (target) {
      handler.call(target, event);
    }
  });
}

// 使用示例
const list = document.getElementById('list');
setupEventDelegation(list, 'li', function(event) {
  console.log('Clicked:', this.textContent);
});
```

### 自定义事件
```javascript
// 创建自定义事件
const customEvent = new CustomEvent('myEvent', {
  detail: { message: 'Hello World' },
  bubbles: true,
  cancelable: true
});

// 派发事件
element.dispatchEvent(customEvent);

// 监听自定义事件
element.addEventListener('myEvent', function(event) {
  console.log(event.detail.message);
});

// 旧版方式 (兼容性)
const oldEvent = document.createEvent('CustomEvent');
oldEvent.initCustomEvent('myEvent', true, true, { message: 'Hello' });
element.dispatchEvent(oldEvent);
```

---

## 🐛 错误处理与调试

### 错误类型
```javascript
// Error - 基础错误类型
new Error('Basic error');

// TypeError - 类型错误
new TypeError('Wrong type');

// ReferenceError - 引用错误
new ReferenceError('Not defined');

// SyntaxError - 语法错误
new SyntaxError('Invalid syntax');

// RangeError - 范围错误
new RangeError('Out of range');

// URIError - URI错误
new URIError('Invalid URI');

// EvalError - Eval错误 (已废弃)
new EvalError('Eval error');
```

### 错误处理
```javascript
// try-catch语句
try {
  // 可能出错的代码
  riskyOperation();
} catch (error) {
  // 错误处理
  console.error(error.message);
  console.error(error.stack);
} finally {
  // 总是执行的代码
  cleanup();
}

// 多个catch块
try {
  riskyOperation();
} catch (error) {
  if (error instanceof TypeError) {
    handleTypeError(error);
  } else if (error instanceof ReferenceError) {
    handleReferenceError(error);
  } else {
    handleGenericError(error);
  }
}

// 嵌套try-catch
try {
  try {
    riskyOperation();
  } catch (innerError) {
    throw new Error('Inner error: ' + innerError.message);
  }
} catch (outerError) {
  console.error(outerError.message);
}
```

### 错误对象
```javascript
try {
  throw new Error('Something went wrong');
} catch (error) {
  error.name;        // 错误名称
  error.message;     // 错误消息
  error.stack;       // 堆栈跟踪
  error.fileName;    // 文件名 (非标准)
  error.lineNumber;  // 行号 (非标准)
  error.columnNumber; // 列号 (非标准)
}

// 自定义错误
class CustomError extends Error {
  constructor(message) {
    super(message);
    this.name = 'CustomError';
  }
}

throw new CustomError('Custom error message');
```

### 调试技术
```javascript
// console方法
console.log('Log message');
console.error('Error message');
console.warn('Warning message');
console.info('Info message');
console.debug('Debug message');

// 格式化输出
console.log('Name: %s, Age: %d', 'John', 25);
console.log('Object: %o', {name: 'John', age: 25});

// 分组输出
console.group('Group 1');
console.log('Message 1');
console.log('Message 2');
console.groupEnd();

// 表格输出
console.table([
  {name: 'John', age: 25},
  {name: 'Jane', age: 30}
]);

// 断言
console.assert(condition, 'Assertion failed');

// 计时
console.time('Timer');
// ... 代码
console.timeEnd('Timer');

// 计数
console.count('Counter');
console.count('Counter');
console.countReset('Counter');

// 调试器
debugger; // 设置断点

// 性能分析
console.profile('Profile');
// ... 代码
console.profileEnd('Profile');
```

### 错误日志
```javascript
// 全局错误处理
window.addEventListener('error', function(event) {
  console.error('Global error:', event.error);
  // 发送错误到服务器
  sendErrorToServer(event.error);
});

// Promise错误处理
window.addEventListener('unhandledrejection', function(event) {
  console.error('Unhandled promise rejection:', event.reason);
  event.preventDefault(); // 防止默认行为
});

// 错误日志函数
function logError(error, context = {}) {
  const errorInfo = {
    message: error.message,
    stack: error.stack,
    name: error.name,
    timestamp: new Date().toISOString(),
    context: context,
    userAgent: navigator.userAgent,
    url: window.location.href
  };
  
  // 发送到服务器
  fetch('/api/errors', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(errorInfo)
  }).catch(err => console.error('Failed to log error:', err));
}

// 使用示例
try {
  riskyOperation();
} catch (error) {
  logError(error, {action: 'riskyOperation', userId: 123});
}
```

---

## 📄 JSON

### JSON语法
```javascript
// JSON值类型
// 字符串: "Hello"
// 数字: 123, 123.45, -123, 1.23e-4
// 布尔值: true, false
// 数组: [1, 2, "three"]
// 对象: {"name": "John", "age": 25}
// null: null

// JSON示例
{
  "name": "John Doe",
  "age": 25,
  "isStudent": false,
  "courses": ["Math", "Science", "History"],
  "address": {
    "street": "123 Main St",
    "city": "New York",
    "country": "USA"
  },
  "metadata": null
}
```

### JSON序列化
```javascript
// JSON.stringify()
const obj = {
  name: "John",
  age: 25,
  courses: ["Math", "Science"]
};

const json = JSON.stringify(obj);
// '{"name":"John","age":25,"courses":["Math","Science"]}'

// 格式化输出
const formattedJson = JSON.stringify(obj, null, 2);
// {
//   "name": "John",
//   "age": 25,
//   "courses": [
//     "Math",
//     "Science"
//   ]
// }

// 替换函数
const jsonWithReplacer = JSON.stringify(obj, (key, value) => {
  if (key === 'age') {
    return undefined; // 排除age属性
  }
  return value;
});

// 数组替换属性
const jsonWithArrayReplacer = JSON.stringify(obj, ['name', 'age']);

// toJSON方法
const person = {
  name: "John",
  age: 25,
  toJSON: function() {
    return {
      fullName: this.name,
      yearsOld: this.age
    };
  }
};
```

### JSON解析
```javascript
// JSON.parse()
const json = '{"name":"John","age":25}';
const obj = JSON.parse(json);

// 带reviver函数
const objWithReviver = JSON.parse(json, (key, value) => {
  if (key === 'age') {
    return value + 1; // 年龄加1
  }
  return value;
});

// 解析日期
const jsonWithDate = '{"name":"John","birthDate":"1998-01-01"}';
const objWithDate = JSON.parse(jsonWithDate, (key, value) => {
  if (key === 'birthDate') {
    return new Date(value);
  }
  return value;
});
```

### JSON应用
```javascript
// 深拷贝
function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

// 注意：不能复制函数、undefined、Symbol、循环引用

// 存储数据到localStorage
localStorage.setItem('user', JSON.stringify(user));
const savedUser = JSON.parse(localStorage.getItem('user'));

// AJAX请求
fetch('/api/data')
  .then(response => response.json())
  .then(data => console.log(data));

// 发送JSON数据
fetch('/api/data', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify(data)
});
```

---

## 🌐 Ajax与Fetch

### XMLHttpRequest
```javascript
// 基本用法
const xhr = new XMLHttpRequest();

// 配置请求
xhr.open('GET', '/api/data', true);

// 设置请求头
xhr.setRequestHeader('Content-Type', 'application/json');

// 监听状态变化
xhr.onreadystatechange = function() {
  if (xhr.readyState === 4) {
    if (xhr.status === 200) {
      console.log(xhr.responseText);
    } else {
      console.error('Error:', xhr.status);
    }
  }
};

// 发送请求
xhr.send();

// POST请求
const xhrPost = new XMLHttpRequest();
xhrPost.open('POST', '/api/data', true);
xhrPost.setRequestHeader('Content-Type', 'application/json');
xhrPost.onreadystatechange = function() {
  if (xhrPost.readyState === 4 && xhrPost.status === 200) {
    console.log(xhrPost.responseText);
  }
};
xhrPost.send(JSON.stringify({name: 'John', age: 25}));

// readyState状态
// 0: UNSENT - 请求未初始化
// 1: OPENED - 服务器连接已建立
// 2: HEADERS_RECEIVED - 请求已接收
// 3: LOADING - 请求处理中
// 4: DONE - 请求已完成
```

### Fetch API
```javascript
// 基本GET请求
fetch('/api/data')
  .then(response => {
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return response.json();
  })
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));

// POST请求
fetch('/api/data', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({name: 'John', age: 25})
})
.then(response => response.json())
.then(data => console.log(data));

// 带查询参数
const params = new URLSearchParams({
  page: 1,
  limit: 10,
  search: 'javascript'
});

fetch(`/api/data?${params}`)
  .then(response => response.json())
  .then(data => console.log(data));

// 上传文件
const formData = new FormData();
formData.append('file', fileInput.files[0]);
formData.append('name', 'John');

fetch('/api/upload', {
  method: 'POST',
  body: formData
})
.then(response => response.json())
.then(data => console.log(data));

// 取消请求
const controller = new AbortController();
const signal = controller.signal;

fetch('/api/data', {signal})
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => {
    if (error.name === 'AbortError') {
      console.log('Request was aborted');
    }
  });

// 取消请求
controller.abort();
```

### 响应处理
```javascript
// 处理不同类型的响应
fetch('/api/data')
  .then(response => {
    const contentType = response.headers.get('content-type');
    
    if (contentType.includes('application/json')) {
      return response.json();
    } else if (contentType.includes('text/html')) {
      return response.text();
    } else if (contentType.includes('image/')) {
      return response.blob();
    } else {
      return response.text();
    }
  })
  .then(data => {
    console.log(data);
  });

// 响应头
fetch('/api/data')
  .then(response => {
    console.log(response.status); // 状态码
    console.log(response.statusText); // 状态文本
    console.log(response.headers.get('content-type')); // 响应头
    console.log(response.ok); // 是否成功
    return response.json();
  });

// 请求头
fetch('/api/data', {
  headers: {
    'Authorization': 'Bearer token',
    'Accept': 'application/json',
    'User-Agent': 'MyApp/1.0'
  }
});
```

### 错误处理
```javascript
// 网络错误处理
fetch('/api/data')
  .then(response => {
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  })
  .catch(error => {
    if (error instanceof TypeError) {
      console.error('Network error:', error);
    } else {
      console.error('Error:', error);
    }
  });

// 重试机制
async function fetchWithRetry(url, options = {}, retries = 3) {
  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  } catch (error) {
    if (retries > 0) {
      console.log(`Retrying... (${retries} attempts left)`);
      await new Promise(resolve => setTimeout(resolve, 1000));
      return fetchWithRetry(url, options, retries - 1);
    } else {
      throw error;
    }
  }
}

// 超时处理
async function fetchWithTimeout(url, options = {}, timeout = 5000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);
  
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error.name === 'AbortError') {
      throw new Error('Request timeout');
    }
    throw error;
  }
}
```

---

## 🏆 JavaScript最佳实践

### 代码风格
```javascript
// 使用const和let，避免var
const PI = 3.14159;
let count = 0;

// 使用有意义的变量名
const userAge = 25;
const isLoggedIn = true;

// 函数命名使用动词
function getUserData() {}
function calculateTotal() {}
function validateEmail() {}

// 类名使用帕斯卡命名法
class UserService {}
class HttpClient {}

// 常量使用大写字母和下划线
const API_BASE_URL = 'https://api.example.com';
const MAX_RETRY_ATTEMPTS = 3;

// 使用模板字符串
const message = `Hello ${name}, you have ${count} messages`;

// 解构赋值
const {name, age} = user;
const [first, second] = array;

// 展开运算符
const newArray = [...oldArray, newItem];
const newObject = {...oldObject, newProperty: value};
```

### 性能优化
```javascript
// 避免全局变量
// 不好的做法
globalVar = 'value';

// 好的做法
const module = (function() {
  const privateVar = 'private';
  
  return {
    getPrivateVar: () => privateVar
  };
})();

// 循环优化
// 不好的做法
for (let i = 0; i < array.length; i++) {
  // 每次都计算length
}

// 好的做法
const length = array.length;
for (let i = 0; i < length; i++) {
  // 缓存length
}

// 更好的做法
for (const item of array) {
  // 使用for...of
}

// 避免重复DOM查询
// 不好的做法
document.getElementById('element').style.color = 'red';
document.getElementById('element').style.fontSize = '16px';

// 好的做法
const element = document.getElementById('element');
element.style.color = 'red';
element.style.fontSize = '16px';

// 事件委托
// 不好的做法
document.querySelectorAll('.button').forEach(button => {
  button.addEventListener('click', handleClick);
});

// 好的做法
document.addEventListener('click', function(event) {
  if (event.target.matches('.button')) {
    handleClick(event);
  }
});

// 防抖和节流
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}
```

### 错误处理
```javascript
// 总是处理Promise错误
fetch('/api/data')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));

// 使用try-catch处理同步错误
try {
  riskyOperation();
} catch (error) {
  console.error(error);
  // 优雅降级
  return defaultValue;
}

// 验证输入
function processUser(user) {
  if (!user || typeof user !== 'object') {
    throw new Error('Invalid user object');
  }
  
  if (!user.name || typeof user.name !== 'string') {
    throw new Error('Invalid user name');
  }
  
  // 处理用户
}

// 提供有意义的错误消息
function divide(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('Both arguments must be numbers');
  }
  
  if (b === 0) {
    throw new Error('Division by zero is not allowed');
  }
  
  return a / b;
}
```

### 安全性
```javascript
// 避免eval()
// 不好的做法
eval('console.log("Hello")');

// 好的做法
console.log("Hello");

// 避免innerHTML，使用textContent
// 不好的做法
element.innerHTML = userInput;

// 好的做法
element.textContent = userInput;

// 如果需要HTML，使用DOMPurify等库
element.innerHTML = DOMPurify.sanitize(userInput);

// 使用严格模式
'use strict';

// 验证和清理输入
function sanitizeInput(input) {
  if (typeof input !== 'string') {
    return '';
  }
  
  return input
    .trim()
    .replace(/[<>]/g, '')
    .substring(0, 1000);
}

// 使用HTTPS
const API_URL = 'https://api.example.com';

// 设置安全的Cookie
document.cookie = 'session=abc123; Secure; HttpOnly; SameSite=Strict';
```

### 可维护性
```javascript
// 单一职责原则
function validateEmail(email) {
  // 只负责验证邮箱
}

function saveUser(user) {
  // 只负责保存用户
}

// 模块化
const userService = {
  getUser(id) {
    return fetch(`/api/users/${id}`).then(r => r.json());
  },
  
  saveUser(user) {
    return fetch('/api/users', {
      method: 'POST',
      body: JSON.stringify(user)
    }).then(r => r.json());
  }
};

// 配置分离
const config = {
  apiUrl: 'https://api.example.com',
  timeout: 5000,
  retryAttempts: 3
};

// 注释和文档
/**
 * 计算两个数的和
 * @param {number} a - 第一个数
 * @param {number} b - 第二个数
 * @returns {number} 两数之和
 * @throws {TypeError} 当参数不是数字时
 */
function add(a, b) {
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('Both arguments must be numbers');
  }
  return a + b;
}
```

---

## 📝 总结

《JavaScript高级程序设计（第4版）》涵盖了JavaScript语言的方方面面，从基础语法到高级特性，从浏览器API到最佳实践。掌握这些知识点对于成为一名优秀的前端开发者至关重要。

### 核心要点回顾

1. **语言基础**: 掌握语法、数据类型、操作符、语句等基础知识
2. **变量与作用域**: 理解变量声明、作用域链、闭包、this等概念
3. **引用类型**: 熟练使用Object、Array、Date、RegExp等内置类型
4. **面向对象**: 掌握对象创建、继承、ES6类等面向对象编程
5. **异步编程**: 理解Promise、async/await等异步处理方式
6. **DOM操作**: 熟练操作DOM元素、处理事件
7. **浏览器API**: 掌握BOM、事件、Ajax等浏览器相关API
8. **最佳实践**: 遵循代码规范、性能优化、安全性等最佳实践

### 学习建议

1. **循序渐进**: 从基础开始，逐步深入高级特性
2. **实践为主**: 多写代码，多动手实践
3. **阅读源码**: 学习优秀开源项目的实现
4. **持续学习**: 跟上ECMAScript的最新发展
5. **项目驱动**: 通过实际项目巩固所学知识

通过系统学习和实践这些知识点，你将能够成为一名优秀的JavaScript开发者！🚀