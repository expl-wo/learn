# JavaScript 对象编程深度解析

## 📋 目录
1. [对象基础概念](#对象基础概念)
2. [对象创建方式](#对象创建方式)
3. [原型与原型链](#原型与原型链)
4. [继承机制](#继承机制)
5. [ES6 类](#es6-类)
6. [对象高级特性](#对象高级特性)
7. [设计模式应用](#设计模式应用)
8. [最佳实践](#最佳实践)
9. [实战案例](#实战案例)

---

## 🎯 对象基础概念

### 什么是对象

```javascript
// JavaScript对象是键值对的集合
// 对象是JavaScript中最重要的数据类型之一

// 对象的本质
const obj = {
  name: 'JavaScript',
  version: 'ES6+',
  features: ['classes', 'modules', 'promises']
};

// 对象的特性
console.log(typeof obj); // "object"
console.log(obj instanceof Object); // true
console.log(Object.prototype.toString.call(obj)); // "[object Object]"
```

### 对象的内部结构

```javascript
// JavaScript对象的内部结构
const person = {
  name: 'John',
  age: 25,
  greet: function() {
    console.log(`Hello, I'm ${this.name}`);
  }
};

// 对象属性的特性
const descriptor = Object.getOwnPropertyDescriptor(person, 'name');
console.log(descriptor);
// {
//   value: 'John',
//   writable: true,
//   enumerable: true,
//   configurable: true
// }

// 属性描述符详解
Object.defineProperty(person, 'id', {
  value: 123,
  writable: false,      // 不可修改
  enumerable: true,    // 可枚举
  configurable: false  // 不可删除或重新配置
});

// 访问器属性
const user = {
  _firstName: 'John',
  _lastName: 'Doe',
  
  get fullName() {
    return `${this._firstName} ${this._lastName}`;
  },
  
  set fullName(name) {
    const parts = name.split(' ');
    this._firstName = parts[0];
    this._lastName = parts[1];
  }
};

console.log(user.fullName); // "John Doe"
user.fullName = 'Jane Smith';
console.log(user._firstName); // "Jane"
```

### 对象的分类

```javascript
// JavaScript对象的分类
const objectTypes = {
  // 1. 普通对象
  plainObject: {},
  
  // 2. 数组对象
  arrayObject: [1, 2, 3],
  
  // 3. 函数对象
  functionObject: function() {},
  
  // 4. 日期对象
  dateObject: new Date(),
  
  // 5. 正则对象
  regexObject: /pattern/,
  
  // 6. 错误对象
  errorObject: new Error('Error'),
  
  // 7. 原型对象
  prototypeObject: Object.prototype,
  
  // 8. 包装对象
  stringObject: new String('hello'),
  numberObject: new Number(42),
  booleanObject: new Boolean(true)
};

// 判断对象类型
function getType(obj) {
  return Object.prototype.toString.call(obj).slice(8, -1);
}

console.log(getType({})); // "Object"
console.log(getType([])); // "Array"
console.log(getType(function() {})); // "Function"
console.log(getType(new Date())); // "Date"
```

---

## 🏗️ 对象创建方式

### 1. 对象字面量

```javascript
// 最简单的对象创建方式
const person = {
  name: 'John',
  age: 25,
  greet: function() {
    console.log(`Hello, I'm ${this.name}`);
  }
};

// ES6简写语法
const name = 'John';
const age = 25;

const person2 = {
  name,           // 等同于 name: name
  age,            // 等同于 age: age
  greet() {       // 等同于 greet: function() {}
    console.log(`Hello, I'm ${this.name}`);
  }
};

// 计算属性名
const propName = 'dynamic';
const dynamicObj = {
  [propName]: 'value',
  ['computed' + 'Property']: 'computed value'
};

console.log(dynamicObj.dynamic); // "value"
console.log(dynamicObj.computedProperty); // "computed value"
```

### 2. Object构造函数

```javascript
// 使用Object构造函数
const obj1 = new Object();
obj1.name = 'John';
obj1.age = 25;

// 等同于
const obj2 = {};
obj2.name = 'John';
obj2.age = 25;

// Object.create() - 创建新对象并指定原型
const proto = {
  greet: function() {
    console.log(`Hello, I'm ${this.name}`);
  }
};

const person = Object.create(proto);
person.name = 'John';
person.age = 25;

person.greet(); // "Hello, I'm John"
console.log(Object.getPrototypeOf(person) === proto); // true
```

### 3. 工厂模式

```javascript
// 工厂函数模式
function createPerson(name, age) {
  return {
    name: name,
    age: age,
    greet: function() {
      console.log(`Hello, I'm ${this.name}`);
    }
  };
}

const person1 = createPerson('John', 25);
const person2 = createPerson('Jane', 30);

// 工厂模式的优点
// 1. 可以创建多个相似对象
// 2. 可以封装创建逻辑
// 3. 可以返回不同类型的对象

// 高级工厂模式
function createShape(type, ...args) {
  switch (type) {
    case 'circle':
      return {
        type: 'circle',
        radius: args[0],
        area: function() {
          return Math.PI * this.radius * this.radius;
        }
      };
    case 'rectangle':
      return {
        type: 'rectangle',
        width: args[0],
        height: args[1],
        area: function() {
          return this.width * this.height;
        }
      };
    default:
      throw new Error('Unknown shape type');
  }
}

const circle = createShape('circle', 5);
const rectangle = createShape('rectangle', 4, 6);

console.log(circle.area()); // 78.53981633974483
console.log(rectangle.area()); // 24
```

### 4. 构造函数模式

```javascript
// 构造函数模式
function Person(name, age) {
  this.name = name;
  this.age = age;
  this.greet = function() {
    console.log(`Hello, I'm ${this.name}`);
  };
}

// 使用new关键字创建对象
const person1 = new Person('John', 25);
const person2 = new Person('Jane', 30);

console.log(person1 instanceof Person); // true
console.log(person1 instanceof Object); // true

// 构造函数的工作原理
// 1. 创建新对象
// 2. 将新对象的原型指向构造函数的prototype
// 3. 将this指向新对象
// 4. 执行构造函数代码
// 5. 返回新对象

// 构造函数的改进 - 将方法放到原型上
function PersonImproved(name, age) {
  this.name = name;
  this.age = age;
}

PersonImproved.prototype.greet = function() {
  console.log(`Hello, I'm ${this.name}`);
};

PersonImproved.prototype.getAge = function() {
  return this.age;
};

const person3 = new PersonImproved('Bob', 35);
person3.greet(); // "Hello, I'm Bob"
```

### 5. 原型模式

```javascript
// 原型模式
function Person() {}

Person.prototype.name = 'John';
Person.prototype.age = 25;
Person.prototype.greet = function() {
  console.log(`Hello, I'm ${this.name}`);
};

const person1 = new Person();
const person2 = new Person();

console.log(person1.name); // "John"
console.log(person2.name); // "John"

// 共享原型的问题
person1.name = 'Jane';
console.log(person1.name); // "Jane"
console.log(person2.name); // "John" (原型上的值)

// 更好的原型模式
function Person(name, age) {
  this.name = name;
  this.age = age;
}

Person.prototype = {
  constructor: Person, // 重置constructor指向
  greet: function() {
    console.log(`Hello, I'm ${this.name}`);
  },
  getAge: function() {
    return this.age;
  }
};

const person3 = new Person('Alice', 28);
person3.greet(); // "Hello, I'm Alice"
```

### 6. 动态原型模式

```javascript
// 动态原型模式
function Person(name, age) {
  this.name = name;
  this.age = age;
  
  // 只在第一次创建时添加方法
  if (typeof this.greet !== 'function') {
    Person.prototype.greet = function() {
      console.log(`Hello, I'm ${this.name}`);
    };
    
    Person.prototype.getAge = function() {
      return this.age;
    };
  }
}

const person1 = new Person('John', 25);
const person2 = new Person('Jane', 30);

person1.greet(); // "Hello, I'm John"
person2.greet(); // "Hello, I'm Jane"
```

---

## 🔗 原型与原型链

### 原型基础

```javascript
// 每个函数都有prototype属性
function Person(name) {
  this.name = name;
}

console.log(Person.prototype); // Person {}

// 每个对象都有__proto__属性（非标准，但广泛支持）
const person = new Person('John');
console.log(person.__proto__ === Person.prototype); // true

// 标准方法获取原型
console.log(Object.getPrototypeOf(person) === Person.prototype); // true

// 原型链
console.log(person.__proto__.__proto__ === Object.prototype); // true
console.log(person.__proto__.__proto__.__proto__ === null); // true

// 原型链示意图
// person -> Person.prototype -> Object.prototype -> null
```

### 原型链详解

```javascript
// 原型链的查找机制
function Person(name) {
  this.name = name;
}

Person.prototype.greet = function() {
  console.log(`Hello, I'm ${this.name}`);
};

const person = new Person('John');

// 属性查找过程
// 1. 检查person对象本身是否有name属性
console.log(person.name); // "John" (在对象本身找到)

// 2. 检查person对象本身是否有greet属性
// 3. 没找到，沿着原型链查找
// 4. 在Person.prototype上找到greet方法
person.greet(); // "Hello, I'm John"

// 检查属性是否在对象本身
console.log(person.hasOwnProperty('name')); // true
console.log(person.hasOwnProperty('greet')); // false

// in操作符检查属性（包括原型链）
console.log('name' in person); // true
console.log('greet' in person); // true
```

### 原型操作

```javascript
// 添加原型属性
function Person(name) {
  this.name = name;
}

Person.prototype.greet = function() {
  console.log(`Hello, I'm ${this.name}`);
};

// 修改原型
Person.prototype.greet = function() {
  console.log(`Hi, I'm ${this.name}`);
};

// 删除原型属性
delete Person.prototype.greet;

// 替换整个原型
Person.prototype = {
  constructor: Person,
  greet: function() {
    console.log(`Hey, I'm ${this.name}`);
  },
  introduce: function() {
    console.log(`My name is ${this.name}`);
  }
};

// 注意：替换原型后，之前创建的对象不会受到影响
const person1 = new Person('John');
Person.prototype = {
  constructor: Person,
  newMethod: function() {
    console.log('New method');
  }
};
const person2 = new Person('Jane');

person1.greet(); // "Hey, I'm John"
// person1.newMethod(); // TypeError
person2.newMethod(); // "New method"
```

### 原型继承

```javascript
// 原型继承的基本实现
function Animal(name) {
  this.name = name;
}

Animal.prototype.eat = function() {
  console.log(`${this.name} is eating`);
};

function Dog(name, breed) {
  Animal.call(this, name); // 继承属性
  this.breed = breed;
}

// 继承方法
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;

Dog.prototype.bark = function() {
  console.log(`${this.name} is barking`);
};

const dog = new Dog('Buddy', 'Golden Retriever');
dog.eat(); // "Buddy is eating"
dog.bark(); // "Buddy is barking"

console.log(dog instanceof Dog); // true
console.log(dog instanceof Animal); // true
```

---

## 🧬 继承机制

### 1. 原型链继承

```javascript
// 原型链继承
function Parent() {
  this.parentProperty = true;
}

Parent.prototype.getParentProperty = function() {
  return this.parentProperty;
};

function Child() {
  this.childProperty = false;
}

// 继承Parent
Child.prototype = new Parent();
Child.prototype.constructor = Child;

Child.prototype.getChildProperty = function() {
  return this.childProperty;
};

const child = new Child();
console.log(child.getParentProperty()); // true
console.log(child.getChildProperty()); // false

// 原型链继承的问题
// 1. 引用类型属性会被所有实例共享
// 2. 无法向父类构造函数传递参数
```

### 2. 借用构造函数继承

```javascript
// 借用构造函数继承
function Parent(name) {
  this.name = name;
  this.colors = ['red', 'blue', 'green'];
}

function Child(name, age) {
  Parent.call(this, name); // 继承属性
  this.age = age;
}

const child1 = new Child('John', 25);
const child2 = new Child('Jane', 30);

child1.colors.push('yellow');
console.log(child1.colors); // ["red", "blue", "green", "yellow"]
console.log(child2.colors); // ["red", "blue", "green"]

// 借用构造函数继承的问题
// 1. 方法都在构造函数中定义，无法复用
// 2. 只能继承父类的实例属性和方法，不能继承原型属性和方法
```

### 3. 组合继承

```javascript
// 组合继承 - 结合原型链继承和借用构造函数继承
function Parent(name) {
  this.name = name;
  this.colors = ['red', 'blue', 'green'];
}

Parent.prototype.sayName = function() {
  console.log(this.name);
};

function Child(name, age) {
  Parent.call(this, name); // 继承属性
  this.age = age;
}

// 继承方法
Child.prototype = new Parent();
Child.prototype.constructor = Child;

Child.prototype.sayAge = function() {
  console.log(this.age);
};

const child1 = new Child('John', 25);
const child2 = new Child('Jane', 30);

child1.colors.push('yellow');
console.log(child1.colors); // ["red", "blue", "green", "yellow"]
console.log(child2.colors); // ["red", "blue", "green"]

child1.sayName(); // "John"
child1.sayAge(); // 25

// 组合继承的问题
// 1. 调用了两次父类构造函数
// 2. 父类的实例属性和方法既存在于子类实例中，又存在于子类原型中
```

### 4. 原型式继承

```javascript
// 原型式继承
function objectCreate(o) {
  function F() {}
  F.prototype = o;
  return new F();
}

const person = {
  name: 'John',
  friends: ['Shelby', 'Court']
};

const anotherPerson = objectCreate(person);
anotherPerson.name = 'Greg';
anotherPerson.friends.push('Rob');

const yetAnotherPerson = objectCreate(person);
yetAnotherPerson.name = 'Linda';
yetAnotherPerson.friends.push('Barbie');

console.log(person.friends); // ["Shelby", "Court", "Rob", "Barbie"]

// ES5的Object.create()方法
const person2 = {
  name: 'John',
  friends: ['Shelby', 'Court']
};

const anotherPerson2 = Object.create(person2);
anotherPerson2.name = 'Greg';
anotherPerson2.friends.push('Rob');
```

### 5. 寄生式继承

```javascript
// 寄生式继承
function createAnother(original) {
  const clone = Object.create(original); // 创建新对象
  clone.sayHi = function() { // 增强对象
    console.log('Hi');
  };
  return clone; // 返回新对象
}

const person = {
  name: 'John',
  friends: ['Shelby', 'Court']
};

const anotherPerson = createAnother(person);
anotherPerson.sayHi(); // "Hi"
```

### 6. 寄生组合式继承

```javascript
// 寄生组合式继承 - 最佳实践
function inheritPrototype(subType, superType) {
  const prototype = Object.create(superType.prototype); // 创建对象
  prototype.constructor = subType; // 增强对象
  subType.prototype = prototype; // 指定对象
}

function Parent(name) {
  this.name = name;
  this.colors = ['red', 'blue', 'green'];
}

Parent.prototype.sayName = function() {
  console.log(this.name);
};

function Child(name, age) {
  Parent.call(this, name); // 继承属性
  this.age = age;
}

// 继承方法
inheritPrototype(Child, Parent);

Child.prototype.sayAge = function() {
  console.log(this.age);
};

const child1 = new Child('John', 25);
const child2 = new Child('Jane', 30);

child1.colors.push('yellow');
console.log(child1.colors); // ["red", "blue", "green", "yellow"]
console.log(child2.colors); // ["red", "blue", "green"]

child1.sayName(); // "John"
child1.sayAge(); // 25

console.log(child1 instanceof Child); // true
console.log(child1 instanceof Parent); // true
```

---

## 🎓 ES6 类

### 类的基本语法

```javascript
// 类声明
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  
  // 实例方法
  greet() {
    console.log(`Hello, I'm ${this.name}`);
  }
  
  // 静态方法
  static createAnonymous() {
    return new Person('Anonymous', 0);
  }
}

const person = new Person('John', 25);
person.greet(); // "Hello, I'm John"

const anonymous = Person.createAnonymous();
console.log(anonymous.name); // "Anonymous"

// 类表达式
const Person2 = class {
  constructor(name) {
    this.name = name;
  }
  
  greet() {
    console.log(`Hello, I'm ${this.name}`);
  }
};
```

### 类的继承

```javascript
// 基类
class Animal {
  constructor(name) {
    this.name = name;
  }
  
  speak() {
    console.log(`${this.name} makes a sound`);
  }
  
  eat() {
    console.log(`${this.name} is eating`);
  }
}

// 子类
class Dog extends Animal {
  constructor(name, breed) {
    super(name); // 调用父类构造函数
    this.breed = breed;
  }
  
  speak() {
    console.log(`${this.name} barks`);
  }
  
  fetch() {
    console.log(`${this.name} fetches the ball`);
  }
}

const dog = new Dog('Buddy', 'Golden Retriever');
dog.speak(); // "Buddy barks"
dog.eat(); // "Buddy is eating"
dog.fetch(); // "Buddy fetches the ball"
```

### 类的访问器

```javascript
class Person {
  constructor(firstName, lastName) {
    this._firstName = firstName;
    this._lastName = lastName;
  }
  
  // getter
  get fullName() {
    return `${this._firstName} ${this._lastName}`;
  }
  
  // setter
  set fullName(name) {
    const parts = name.split(' ');
    this._firstName = parts[0];
    this._lastName = parts[1];
  }
  
  get firstName() {
    return this._firstName;
  }
  
  set firstName(value) {
    this._firstName = value;
  }
}

const person = new Person('John', 'Doe');
console.log(person.fullName); // "John Doe"

person.fullName = 'Jane Smith';
console.log(person.firstName); // "Jane"
console.log(person.lastName); // "Smith"
```

### 静态属性和方法

```javascript
class MathUtils {
  static PI = 3.14159;
  
  static add(a, b) {
    return a + b;
  }
  
  static multiply(a, b) {
    return a * b;
  }
  
  static circleArea(radius) {
    return this.PI * radius * radius;
  }
}

console.log(MathUtils.PI); // 3.14159
console.log(MathUtils.add(2, 3)); // 5
console.log(MathUtils.circleArea(5)); // 78.53975

// 静态方法不能通过实例调用
// const utils = new MathUtils();
// utils.add(2, 3); // TypeError
```

### 私有字段

```javascript
class Person {
  #name; // 私有字段
  #age;
  
  constructor(name, age) {
    this.#name = name;
    this.#age = age;
  }
  
  getName() {
    return this.#name;
  }
  
  getAge() {
    return this.#age;
  }
  
  setName(name) {
    this.#name = name;
  }
  
  setAge(age) {
    if (age >= 0) {
      this.#age = age;
    } else {
      throw new Error('Age cannot be negative');
    }
  }
}

const person = new Person('John', 25);
console.log(person.getName()); // "John"
console.log(person.getAge()); // 25

// console.log(person.#name); // SyntaxError
// person.#age = 30; // SyntaxError
```

### 类的检查

```javascript
class Person {}
class Student extends Person {}

const person = new Person();
const student = new Student();

// instanceof检查
console.log(person instanceof Person); // true
console.log(student instanceof Student); // true
console.log(student instanceof Person); // true

// 检查构造函数
console.log(person.constructor === Person); // true
console.log(student.constructor === Student); // true

// 检查原型
console.log(Object.getPrototypeOf(person) === Person.prototype); // true
console.log(Object.getPrototypeOf(student) === Student.prototype); // true
```

---

## ⚡ 对象高级特性

### 1. 对象的不可变性

```javascript
// 1. Object.preventExtensions() - 防止添加新属性
const obj1 = { name: 'John' };
Object.preventExtensions(obj1);

obj1.age = 25; // 静默失败（严格模式下抛出错误）
console.log(obj1.age); // undefined

obj1.name = 'Jane'; // 可以修改现有属性
console.log(obj1.name); // "Jane"

// 2. Object.seal() - 密封对象
const obj2 = { name: 'John', age: 25 };
Object.seal(obj2);

// 不能添加新属性
obj2.city = 'New York'; // 静默失败
console.log(obj2.city); // undefined

// 不能删除现有属性
delete obj2.age; // 静默失败
console.log(obj2.age); // 25

// 可以修改现有属性的值
obj2.name = 'Jane';
console.log(obj2.name); // "Jane"

// 3. Object.freeze() - 冻结对象
const obj3 = { name: 'John', age: 25 };
Object.freeze(obj3);

// 不能添加新属性
obj3.city = 'New York'; // 静默失败

// 不能删除现有属性
delete obj3.age; // 静默失败

// 不能修改现有属性的值
obj3.name = 'Jane'; // 静默失败
console.log(obj3.name); // "John"

// 检查对象状态
console.log(Object.isExtensible(obj1)); // false
console.log(Object.isSealed(obj2)); // true
console.log(Object.isFrozen(obj3)); // true
```

### 2. 对象的深拷贝

```javascript
// 浅拷贝
const obj1 = { name: 'John', age: 25 };
const obj2 = Object.assign({}, obj1);
const obj3 = { ...obj1 };

// 深拷贝 - JSON方法
const obj4 = {
  name: 'John',
  address: {
    city: 'New York',
    country: 'USA'
  }
};

const obj5 = JSON.parse(JSON.stringify(obj4));
obj5.address.city = 'Boston';
console.log(obj4.address.city); // "New York"
console.log(obj5.address.city); // "Boston"

// 深拷贝 - 递归方法
function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }
  
  if (obj instanceof Date) {
    return new Date(obj.getTime());
  }
  
  if (obj instanceof Array) {
    return obj.map(item => deepClone(item));
  }
  
  if (typeof obj === 'object') {
    const cloned = {};
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        cloned[key] = deepClone(obj[key]);
      }
    }
    return cloned;
  }
}

// 深拷贝 - 处理循环引用
function deepCloneWithCircular(obj, cache = new WeakMap()) {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }
  
  if (cache.has(obj)) {
    return cache.get(obj);
  }
  
  const clone = Array.isArray(obj) ? [] : {};
  cache.set(obj, clone);
  
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      clone[key] = deepCloneWithCircular(obj[key], cache);
    }
  }
  
  return clone;
}

// 测试循环引用
const obj6 = { name: 'test' };
obj6.self = obj6;
const cloned6 = deepCloneWithCircular(obj6);
console.log(cloned6.self === cloned6); // true
```

### 3. 对象的合并

```javascript
// Object.assign() - 浅拷贝合并
const obj1 = { a: 1, b: 2 };
const obj2 = { b: 3, c: 4 };
const merged = Object.assign({}, obj1, obj2);

console.log(merged); // { a: 1, b: 3, c: 4 }

// 展开运算符合并
const merged2 = { ...obj1, ...obj2 };
console.log(merged2); // { a: 1, b: 3, c: 4 }

// 深度合并
function deepMerge(target, ...sources) {
  if (!sources.length) return target;
  
  const source = sources.shift();
  
  if (isObject(target) && isObject(source)) {
    for (const key in source) {
      if (isObject(source[key])) {
        if (!target[key]) Object.assign(target, { [key]: {} });
        deepMerge(target[key], source[key]);
      } else {
        Object.assign(target, { [key]: source[key] });
      }
    }
  }
  
  return deepMerge(target, ...sources);
}

function isObject(item) {
  return item && typeof item === 'object' && !Array.isArray(item);
}

const obj3 = {
  a: 1,
  b: {
    c: 2,
    d: 3
  }
};

const obj4 = {
  b: {
    d: 4,
    e: 5
  },
  f: 6
};

const deepMerged = deepMerge({}, obj3, obj4);
console.log(deepMerged);
// {
//   a: 1,
//   b: {
//     c: 2,
//     d: 4,
//     e: 5
//   },
//   f: 6
// }
```

### 4. 对象的遍历

```javascript
const obj = {
  name: 'John',
  age: 25,
  city: 'New York'
};

// 1. for...in - 遍历可枚举属性（包括原型链）
for (const key in obj) {
  if (obj.hasOwnProperty(key)) {
    console.log(key, obj[key]);
  }
}

// 2. Object.keys() - 返回可枚举属性数组
Object.keys(obj).forEach(key => {
  console.log(key, obj[key]);
});

// 3. Object.values() - 返回属性值数组
Object.values(obj).forEach(value => {
  console.log(value);
});

// 4. Object.entries() - 返回键值对数组
Object.entries(obj).forEach(([key, value]) => {
  console.log(key, value);
});

// 5. Object.getOwnPropertyNames() - 返回所有属性（包括不可枚举）
const obj2 = Object.defineProperty({}, 'hidden', {
  value: 'secret',
  enumerable: false
});

console.log(Object.keys(obj2)); // []
console.log(Object.getOwnPropertyNames(obj2)); // ["hidden"]

// 6. Object.getOwnPropertySymbols() - 返回Symbol属性
const sym = Symbol('id');
const obj3 = {
  [sym]: 'symbol-value',
  name: 'John'
};

console.log(Object.keys(obj3)); // ["name"]
console.log(Object.getOwnPropertySymbols(obj3)); // [Symbol(id)]

// 7. Reflect.ownKeys() - 返回所有属性（包括Symbol）
console.log(Reflect.ownKeys(obj3)); // ["name", Symbol(id)]
```

### 5. 对象的属性描述符

```javascript
const obj = {};

// 添加属性并设置描述符
Object.defineProperty(obj, 'name', {
  value: 'John',
  writable: true,
  enumerable: true,
  configurable: true
});

// 批量定义属性
Object.defineProperties(obj, {
  age: {
    value: 25,
    writable: true,
    enumerable: true,
    configurable: true
  },
  city: {
    value: 'New York',
    writable: true,
    enumerable: true,
    configurable: true
  }
});

// 获取属性描述符
const descriptor = Object.getOwnPropertyDescriptor(obj, 'name');
console.log(descriptor);
// {
//   value: 'John',
//   writable: true,
//   enumerable: true,
//   configurable: true
// }

// 获取所有属性描述符
const descriptors = Object.getOwnPropertyDescriptors(obj);
console.log(descriptors);

// 使用描述符复制对象
const obj2 = Object.defineProperties({}, descriptors);
console.log(obj2); // { name: 'John', age: 25, city: 'New York' }
```

---

## 🎨 设计模式应用

### 1. 单例模式

```javascript
// 使用类实现单例
class Singleton {
  static instance = null;
  
  constructor() {
    if (Singleton.instance) {
      return Singleton.instance;
    }
    this.data = 'Singleton Data';
    Singleton.instance = this;
  }
  
  getData() {
    return this.data;
  }
}

const s1 = new Singleton();
const s2 = new Singleton();
console.log(s1 === s2); // true

// 使用闭包实现单例
const createSingleton = (function() {
  let instance = null;
  
  return function() {
    if (!instance) {
      instance = {
        data: 'Singleton Data',
        getData: function() {
          return this.data;
        }
      };
    }
    return instance;
  };
})();

const s3 = createSingleton();
const s4 = createSingleton();
console.log(s3 === s4); // true
```

### 2. 工厂模式

```javascript
// 简单工厂
class ShapeFactory {
  static createShape(type, ...args) {
    switch (type) {
      case 'circle':
        return new Circle(...args);
      case 'rectangle':
        return new Rectangle(...args);
      case 'triangle':
        return new Triangle(...args);
      default:
        throw new Error('Unknown shape type');
    }
  }
}

class Circle {
  constructor(radius) {
    this.radius = radius;
  }
  
  area() {
    return Math.PI * this.radius * this.radius;
  }
}

class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }
  
  area() {
    return this.width * this.height;
  }
}

const circle = ShapeFactory.createShape('circle', 5);
const rectangle = ShapeFactory.createShape('rectangle', 4, 6);

console.log(circle.area()); // 78.53981633974483
console.log(rectangle.area()); // 24
```

### 3. 观察者模式

```javascript
// 观察者模式
class Subject {
  constructor() {
    this.observers = [];
  }
  
  addObserver(observer) {
    this.observers.push(observer);
  }
  
  removeObserver(observer) {
    const index = this.observers.indexOf(observer);
    if (index > -1) {
      this.observers.splice(index, 1);
    }
  }
  
  notifyObservers(data) {
    this.observers.forEach(observer => {
      observer.update(data);
    });
  }
}

class Observer {
  constructor(name) {
    this.name = name;
  }
  
  update(data) {
    console.log(`${this.name} received: ${data}`);
  }
}

const subject = new Subject();
const observer1 = new Observer('Observer 1');
const observer2 = new Observer('Observer 2');

subject.addObserver(observer1);
subject.addObserver(observer2);

subject.notifyObservers('Hello Observers!');
// Observer 1 received: Hello Observers!
// Observer 2 received: Hello Observers!
```

### 4. 策略模式

```javascript
// 策略模式
class PaymentStrategy {
  pay(amount) {
    throw new Error('Must implement pay method');
  }
}

class CreditCardPayment extends PaymentStrategy {
  constructor(cardNumber, cvv) {
    super();
    this.cardNumber = cardNumber;
    this.cvv = cvv;
  }
  
  pay(amount) {
    console.log(`Paid $${amount} with credit card ${this.cardNumber}`);
    return { success: true, method: 'credit_card' };
  }
}

class PayPalPayment extends PaymentStrategy {
  constructor(email) {
    super();
    this.email = email;
  }
  
  pay(amount) {
    console.log(`Paid $${amount} with PayPal ${this.email}`);
    return { success: true, method: 'paypal' };
  }
}

class ShoppingCart {
  constructor() {
    this.items = [];
    this.paymentStrategy = null;
  }
  
  addItem(item) {
    this.items.push(item);
  }
  
  setPaymentStrategy(strategy) {
    this.paymentStrategy = strategy;
  }
  
  checkout() {
    const total = this.items.reduce((sum, item) => sum + item.price, 0);
    return this.paymentStrategy.pay(total);
  }
}

const cart = new ShoppingCart();
cart.addItem({ name: 'Book', price: 20 });
cart.addItem({ name: 'Pen', price: 5 });

cart.setPaymentStrategy(new CreditCardPayment('1234567890123456', '123'));
cart.checkout(); // Paid $25 with credit card 1234567890123456
```

---

## 📋 最佳实践

### 1. 对象创建的最佳实践

```javascript
// ✅ 推荐：使用类或工厂函数
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  
  greet() {
    console.log(`Hello, I'm ${this.name}`);
  }
}

// ✅ 推荐：使用Object.create()
const personProto = {
  greet() {
    console.log(`Hello, I'm ${this.name}`);
  }
};

const person = Object.create(personProto);
person.name = 'John';

// ❌ 避免：直接使用Object构造函数
const obj = new Object();
obj.name = 'John';
```

### 2. 原型使用的最佳实践

```javascript
// ✅ 推荐：将方法放在原型上
function Person(name) {
  this.name = name;
}

Person.prototype.greet = function() {
  console.log(`Hello, I'm ${this.name}`);
};

// ✅ 推荐：使用类
class Person {
  constructor(name) {
    this.name = name;
  }
  
  greet() {
    console.log(`Hello, I'm ${this.name}`);
  }
}

// ❌ 避免：在构造函数中定义方法
function Person(name) {
  this.name = name;
  this.greet = function() {
    console.log(`Hello, I'm ${this.name}`);
  };
}
```

### 3. 继承的最佳实践

```javascript
// ✅ 推荐：使用ES6类继承
class Animal {
  constructor(name) {
    this.name = name;
  }
  
  speak() {
    console.log(`${this.name} makes a sound`);
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name);
    this.breed = breed;
  }
  
  speak() {
    console.log(`${this.name} barks`);
  }
}

// ✅ 推荐：使用寄生组合式继承
function inheritPrototype(subType, superType) {
  const prototype = Object.create(superType.prototype);
  prototype.constructor = subType;
  subType.prototype = prototype;
}

// ❌ 避免：使用原型链继承（引用类型共享问题）
function Parent() {
  this.colors = ['red', 'blue'];
}

function Child() {}
Child.prototype = new Parent();
```

### 4. 对象封装的最佳实践

```javascript
// ✅ 推荐：使用私有字段
class Person {
  #name;
  #age;
  
  constructor(name, age) {
    this.#name = name;
    this.#age = age;
  }
  
  getName() {
    return this.#name;
  }
  
  getAge() {
    return this.#age;
  }
}

// ✅ 推荐：使用闭包
function createPerson(name, age) {
  let _name = name;
  let _age = age;
  
  return {
    getName() {
      return _name;
    },
    
    getAge() {
      return _age;
    },
    
    setName(newName) {
      _name = newName;
    }
  };
}

// ❌ 避免：使用下划线约定（不是真正的私有）
class Person {
  constructor(name) {
    this._name = name; // 只是约定，不是真正的私有
  }
}
```

### 5. 对象不可变性的最佳实践

```javascript
// ✅ 推荐：使用const声明
const person = { name: 'John' };
// person = {}; // TypeError

// ✅ 推荐：使用Object.freeze()
const config = Object.freeze({
  apiUrl: 'https://api.example.com',
  timeout: 5000
});

// ✅ 推荐：使用不可变数据结构
const state = {
  users: [
    { id: 1, name: 'John' },
    { id: 2, name: 'Jane' }
  ]
};

// 添加新用户（不修改原对象）
const newState = {
  ...state,
  users: [
    ...state.users,
    { id: 3, name: 'Bob' }
  ]
};

// ❌ 避免：直接修改对象
state.users.push({ id: 3, name: 'Bob' });
```

---

## 🚀 实战案例

### 1. 实现一个简单的MVC框架

```javascript
// Model
class Model extends EventEmitter {
  constructor(data) {
    super();
    this.data = data;
  }
  
  get(key) {
    return this.data[key];
  }
  
  set(key, value) {
    this.data[key] = value;
    this.emit('change', { key, value });
  }
  
  getAll() {
    return { ...this.data };
  }
}

// View
class View {
  constructor(model, template) {
    this.model = model;
    this.template = template;
    this.element = null;
  }
  
  render() {
    const data = this.model.getAll();
    this.element.innerHTML = this.template(data);
    return this.element;
  }
  
  bindEvents(events) {
    for (const event in events) {
      const [eventType, selector] = event.split(' ');
      this.element.querySelectorAll(selector).forEach(el => {
        el.addEventListener(eventType, events[event]);
      });
    }
  }
}

// Controller
class Controller {
  constructor(model, view) {
    this.model = model;
    this.view = view;
    
    this.model.on('change', this.updateView.bind(this));
  }
  
  updateView() {
    this.view.render();
  }
  
  handleEvent(event, handler) {
    this.view.bindEvents({
      [event]: handler
    });
  }
}

// 使用示例
const model = new Model({
  title: 'Todo App',
  todos: [
    { id: 1, text: 'Learn JavaScript', completed: false },
    { id: 2, text: 'Build an app', completed: false }
  ]
});

const view = new View(model, (data) => `
  <h1>${data.title}</h1>
  <ul>
    ${data.todos.map(todo => `
      <li class="todo" data-id="${todo.id}">
        ${todo.text}
        <button class="delete">Delete</button>
      </li>
    `).join('')}
  </ul>
`);

const controller = new Controller(model, view);

controller.handleEvent('click .delete', (e) => {
  const id = parseInt(e.target.closest('.todo').dataset.id);
  const todos = model.get('todos').filter(t => t.id !== id);
  model.set('todos', todos);
});

document.body.appendChild(view.render());
```

### 2. 实现一个简单的状态管理库

```javascript
class Store {
  constructor(initialState, reducer) {
    this.state = initialState;
    this.reducer = reducer;
    this.listeners = [];
  }
  
  getState() {
    return this.state;
  }
  
  dispatch(action) {
    this.state = this.reducer(this.state, action);
    this.listeners.forEach(listener => listener());
  }
  
  subscribe(listener) {
    this.listeners.push(listener);
    
    // 返回取消订阅函数
    return () => {
      const index = this.listeners.indexOf(listener);
      if (index > -1) {
        this.listeners.splice(index, 1);
      }
    };
  }
}

// Reducer
function reducer(state = { count: 0 }, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    case 'SET':
      return { count: action.payload };
    default:
      return state;
  }
}

// 使用示例
const store = new Store({ count: 0 }, reducer);

// 订阅状态变化
const unsubscribe = store.subscribe(() => {
  console.log('State changed:', store.getState());
});

// 分发action
store.dispatch({ type: 'INCREMENT' }); // State changed: { count: 1 }
store.dispatch({ type: 'INCREMENT' }); // State changed: { count: 2 }
store.dispatch({ type: 'DECREMENT' }); // State changed: { count: 1 }
store.dispatch({ type: 'SET', payload: 10 }); // State changed: { count: 10 }

// 取消订阅
unsubscribe();
```

### 3. 实现一个简单的ORM

```javascript
class Model {
  static tableName = '';
  static fields = [];
  
  constructor(data = {}) {
    this.data = {};
    this.fields.forEach(field => {
      this.data[field] = data[field] || null;
    });
  }
  
  get(field) {
    return this.data[field];
  }
  
  set(field, value) {
    this.data[field] = value;
  }
  
  toJSON() {
    return { ...this.data };
  }
  
  static async find(id) {
    // 模拟数据库查询
    const data = await this.dbQuery(`SELECT * FROM ${this.tableName} WHERE id = ?`, [id]);
    return new this(data);
  }
  
  static async all() {
    // 模拟数据库查询
    const data = await this.dbQuery(`SELECT * FROM ${this.tableName}`);
    return data.map(item => new this(item));
  }
  
  async save() {
    if (this.data.id) {
      // 更新
      await this.dbQuery(`UPDATE ${this.tableName} SET ? WHERE id = ?`, [this.data, this.data.id]);
    } else {
      // 插入
      const result = await this.dbQuery(`INSERT INTO ${this.tableName} SET ?`, [this.data]);
      this.data.id = result.insertId;
    }
    return this;
  }
  
  async delete() {
    if (this.data.id) {
      await this.dbQuery(`DELETE FROM ${this.tableName} WHERE id = ?`, [this.data.id]);
    }
  }
  
  static async dbQuery(sql, params) {
    // 模拟数据库查询
    console.log('Executing SQL:', sql, 'with params:', params);
    return { insertId: 1 };
  }
}

// User模型
class User extends Model {
  static tableName = 'users';
  static fields = ['id', 'name', 'email', 'age'];
  
  constructor(data) {
    super(data);
  }
  
  // 自定义方法
  getFullName() {
    return this.get('name');
  }
  
  isAdult() {
    return this.get('age') >= 18;
  }
}

// 使用示例
async function example() {
  // 创建用户
  const user = new User({
    name: 'John Doe',
    email: 'john@example.com',
    age: 25
  });
  
  await user.save();
  console.log('User saved:', user.toJSON());
  
  // 查找用户
  const foundUser = await User.find(1);
  console.log('Found user:', foundUser.toJSON());
  console.log('Full name:', foundUser.getFullName());
  console.log('Is adult:', foundUser.isAdult());
  
  // 查询所有用户
  const allUsers = await User.all();
  console.log('All users:', allUsers.map(u => u.toJSON()));
  
  // 更新用户
  foundUser.set('age', 26);
  await foundUser.save();
  
  // 删除用户
  await foundUser.delete();
}

example();
```

---

## 📝 总结

JavaScript对象编程是JavaScript的核心特性之一，掌握对象编程对于成为一名优秀的JavaScript开发者至关重要。

### 🎯 核心要点

1. **对象基础**: 理解对象的本质、内部结构和分类
2. **对象创建**: 掌握多种对象创建方式及其适用场景
3. **原型机制**: 深入理解原型链和原型继承
4. **继承方式**: 掌握各种继承方式及其优缺点
5. **ES6类**: 熟练使用类语法和面向对象编程
6. **高级特性**: 掌握对象不可变性、深拷贝、合并等高级特性
7. **设计模式**: 理解并应用常见的设计模式
8. **最佳实践**: 遵循对象编程的最佳实践

### 🚀 学习建议

1. **循序渐进**: 从基础概念开始，逐步深入高级特性
2. **实践为主**: 多写代码，通过实践加深理解
3. **源码学习**: 研究优秀框架中的对象编程实现
4. **总结反思**: 定期总结使用对象编程的经验和教训
5. **持续学习**: 关注JavaScript新特性对对象编程的影响

通过系统学习和实践这些对象编程知识，你将能够编写更加优雅、可维护、可扩展的JavaScript代码！🎉