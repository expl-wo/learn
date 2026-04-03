# JavaScript设计模式重难点知识总结

## 📋 目录
1. [设计模式概述](#设计模式概述)
2. [创建型模式](#创建型模式)
3. [结构型模式](#结构型模式)
4. [行为型模式](#行为型模式)
5. [JavaScript特有模式](#javascript特有模式)
6. [模式选择与应用](#模式选择与应用)
7. [重难点解析](#重难点解析)
8. [实战案例](#实战案例)

---

## 🎯 设计模式概述

### 什么是设计模式
```javascript
// 设计模式是在特定场景下，解决特定问题的可复用解决方案
// 它不是具体的代码，而是解决问题的思路和模板

// 设计模式的三个要素
// 1. 模式名称 - 便于交流和文档化
// 2. 问题 - 何时使用该模式
// 3. 解决方案 - 如何解决问题
```

### 设计模式分类
```javascript
// GoF 23种设计模式分类
const designPatterns = {
  // 创建型模式 (5种) - 对象创建机制
  creational: [
    'Singleton',      // 单例模式
    'Factory',        // 工厂模式
    'AbstractFactory', // 抽象工厂模式
    'Builder',        // 建造者模式
    'Prototype'       // 原型模式
  ],
  
  // 结构型模式 (7种) - 对象组合
  structural: [
    'Adapter',        // 适配器模式
    'Bridge',         // 桥接模式
    'Composite',      // 组合模式
    'Decorator',      // 装饰器模式
    'Facade',         // 外观模式
    'Flyweight',      // 享元模式
    'Proxy'           // 代理模式
  ],
  
  // 行为型模式 (11种) - 对象间通信
  behavioral: [
    'Iterator',       // 迭代器模式
    'Observer',       // 观察者模式
    'Command',        // 命令模式
    'State',          // 状态模式
    'Strategy',       // 策略模式
    'TemplateMethod', // 模板方法模式
    'Visitor',        // 访问者模式
    'Mediator',       // 中介者模式
    'Memento',        // 备忘录模式
    'Interpreter',    // 解释器模式
    'ChainOfResponsibility' // 责任链模式
  ]
};
```

### JavaScript中的设计模式特点
```javascript
// JavaScript设计模式的特殊性
// 1. 动态类型 - 运行时类型检查
// 2. 函数是一等公民 - 高阶函数应用
// 3. 原型继承 - 基于原型的对象创建
// 4. 闭包 - 私有变量和方法
// 5. 动态特性 - 动态添加属性和方法

// 示例：JavaScript中的灵活性
const obj = {};
obj.method = function() { console.log('动态添加方法'); };
obj.method(); // 输出: 动态添加方法
```

---

## 🏗️ 创建型模式

### 1. 单例模式 (Singleton)

#### 核心概念
```javascript
// 确保一个类只有一个实例，并提供全局访问点

// 基础实现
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

// 使用
const s1 = new Singleton();
const s2 = new Singleton();
console.log(s1 === s2); // true
```

#### 高级实现
```javascript
// 闭包实现单例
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

// 惰性单例
const LazySingleton = (function() {
  let instance = null;
  
  function createInstance() {
    return {
      data: 'Lazy Singleton',
      init: function() {
        console.log('Initialized');
      }
    };
  }
  
  return {
    getInstance: function() {
      if (!instance) {
        instance = createInstance();
        instance.init();
      }
      return instance;
    }
  };
})();

// 应用场景：全局配置管理
class ConfigManager {
  static instance = null;
  
  constructor() {
    if (ConfigManager.instance) {
      return ConfigManager.instance;
    }
    
    this.config = {
      apiUrl: 'https://api.example.com',
      timeout: 5000,
      retryCount: 3
    };
    
    ConfigManager.instance = this;
  }
  
  get(key) {
    return this.config[key];
  }
  
  set(key, value) {
    this.config[key] = value;
  }
}
```

#### 重难点
```javascript
// 难点1：多线程环境下的单例
// JavaScript是单线程，但在Web Worker环境下需要考虑
class ThreadSafeSingleton {
  static instance = null;
  static lock = false;
  
  constructor() {
    if (ThreadSafeSingleton.instance) {
      return ThreadSafeSingleton.instance;
    }
    
    // 模拟锁机制
    if (!ThreadSafeSingleton.lock) {
      ThreadSafeSingleton.lock = true;
      ThreadSafeSingleton.instance = this;
      ThreadSafeSingleton.lock = false;
    }
    
    return ThreadSafeSingleton.instance;
  }
}

// 难点2：继承与单例的冲突
class ExtendedSingleton extends Singleton {
  constructor() {
    super();
    this.extendedData = 'Extended Data';
  }
}

// 问题：每次new ExtendedSingleton()都会创建新实例
// 解决方案：使用工厂方法
class SingletonFactory {
  static createInstance(ClassConstructor) {
    if (!ClassConstructor.instance) {
      ClassConstructor.instance = new ClassConstructor();
    }
    return ClassConstructor.instance;
  }
}
```

### 2. 工厂模式 (Factory)

#### 简单工厂模式
```javascript
// 根据参数创建不同类型的对象
class Product {
  constructor(name) {
    this.name = name;
  }
  
  operate() {
    console.log(`${this.name} is operating`);
  }
}

class ProductFactory {
  static createProduct(type) {
    switch (type) {
      case 'A':
        return new Product('Product A');
      case 'B':
        return new Product('Product B');
      case 'C':
        return new Product('Product C');
      default:
        throw new Error('Unknown product type');
    }
  }
}

// 使用
const productA = ProductFactory.createProduct('A');
productA.operate(); // "Product A is operating"
```

#### 工厂方法模式
```javascript
// 定义创建对象的接口，让子类决定实例化哪个类
class Animal {
  speak() {
    throw new Error('Must implement speak method');
  }
}

class Dog extends Animal {
  speak() {
    console.log('Woof!');
  }
}

class Cat extends Animal {
  speak() {
    console.log('Meow!');
  }
}

class AnimalFactory {
  createAnimal() {
    throw new Error('Must implement createAnimal method');
  }
}

class DogFactory extends AnimalFactory {
  createAnimal() {
    return new Dog();
  }
}

class CatFactory extends AnimalFactory {
  createAnimal() {
    return new Cat();
  }
}

// 使用
const dogFactory = new DogFactory();
const dog = dogFactory.createAnimal();
dog.speak(); // "Woof!"
```

#### 抽象工厂模式
```javascript
// 提供创建一系列相关对象的接口
class Button {
  render() {
    throw new Error('Must implement render method');
  }
}

class Checkbox {
  render() {
    throw new Error('Must implement render method');
  }
}

// Windows风格组件
class WindowsButton extends Button {
  render() {
    console.log('Windows Button');
  }
}

class WindowsCheckbox extends Checkbox {
  render() {
    console.log('Windows Checkbox');
  }
}

// MacOS风格组件
class MacOSButton extends Button {
  render() {
    console.log('MacOS Button');
  }
}

class MacOSCheckbox extends Checkbox {
  render() {
    console.log('MacOS Checkbox');
  }
}

// 抽象工厂
class GUIFactory {
  createButton() {
    throw new Error('Must implement createButton method');
  }
  
  createCheckbox() {
    throw new Error('Must implement createCheckbox method');
  }
}

class WindowsFactory extends GUIFactory {
  createButton() {
    return new WindowsButton();
  }
  
  createCheckbox() {
    return new WindowsCheckbox();
  }
}

class MacOSFactory extends GUIFactory {
  createButton() {
    return new MacOSButton();
  }
  
  createCheckbox() {
    return new MacOSCheckbox();
  }
}

// 使用
function createUI(factory) {
  const button = factory.createButton();
  const checkbox = factory.createCheckbox();
  
  button.render();
  checkbox.render();
}

createUI(new WindowsFactory());
createUI(new MacOSFactory());
```

#### 重难点
```javascript
// 难点1：工厂模式的扩展性
// 当需要添加新产品时，需要修改工厂代码
// 解决方案：使用注册机制
class ProductRegistry {
  static products = new Map();
  
  static register(type, productClass) {
    this.products.set(type, productClass);
  }
  
  static create(type, ...args) {
    const ProductClass = this.products.get(type);
    if (!ProductClass) {
      throw new Error(`Unknown product type: ${type}`);
    }
    return new ProductClass(...args);
  }
}

// 注册产品
ProductRegistry.register('A', class ProductA {
  constructor() {
    this.name = 'Product A';
  }
});

// 使用
const product = ProductRegistry.create('A');

// 难点2：复杂对象的创建
class ComplexProduct {
  constructor(options) {
    this.part1 = options.part1 || 'default1';
    this.part2 = options.part2 || 'default2';
    this.part3 = options.part3 || 'default3';
  }
}

class ComplexProductFactory {
  static create(type) {
    const configs = {
      'type1': { part1: 'A', part2: 'B', part3: 'C' },
      'type2': { part1: 'X', part2: 'Y', part3: 'Z' }
    };
    
    return new ComplexProduct(configs[type]);
  }
}
```

### 3. 建造者模式 (Builder)

#### 基础实现
```javascript
// 将复杂对象的构建与其表示分离
class Computer {
  constructor() {
    this.cpu = null;
    this.memory = null;
    this.storage = null;
    this.gpu = null;
  }
  
  display() {
    console.log(`Computer: ${this.cpu}, ${this.memory}GB RAM, ${this.storage}GB SSD, ${this.gpu}`);
  }
}

class ComputerBuilder {
  constructor() {
    this.computer = new Computer();
  }
  
  setCPU(cpu) {
    this.computer.cpu = cpu;
    return this;
  }
  
  setMemory(memory) {
    this.computer.memory = memory;
    return this;
  }
  
  setStorage(storage) {
    this.computer.storage = storage;
    return this;
  }
  
  setGPU(gpu) {
    this.computer.gpu = gpu;
    return this;
  }
  
  build() {
    return this.computer;
  }
}

// 使用
const computer = new ComputerBuilder()
  .setCPU('Intel i7')
  .setMemory(16)
  .setStorage(512)
  .setGPU('RTX 3080')
  .build();

computer.display();
```

#### 流畅接口
```javascript
// 链式调用的建造者模式
class QueryBuilder {
  constructor() {
    this.query = {
      select: [],
      from: '',
      where: [],
      orderBy: '',
      limit: null
    };
  }
  
  select(...fields) {
    this.query.select = fields;
    return this;
  }
  
  from(table) {
    this.query.from = table;
    return this;
  }
  
  where(condition) {
    this.query.where.push(condition);
    return this;
  }
  
  orderBy(field, direction = 'ASC') {
    this.query.orderBy = `${field} ${direction}`;
    return this;
  }
  
  limit(count) {
    this.query.limit = count;
    return this;
  }
  
  build() {
    let sql = `SELECT ${this.query.select.join(', ')} FROM ${this.query.from}`;
    
    if (this.query.where.length > 0) {
      sql += ` WHERE ${this.query.where.join(' AND ')}`;
    }
    
    if (this.query.orderBy) {
      sql += ` ORDER BY ${this.query.orderBy}`;
    }
    
    if (this.query.limit) {
      sql += ` LIMIT ${this.query.limit}`;
    }
    
    return sql;
  }
}

// 使用
const sql = new QueryBuilder()
  .select('name', 'email', 'age')
  .from('users')
  .where('age > 18')
  .where('status = "active"')
  .orderBy('name')
  .limit(10)
  .build();

console.log(sql);
// SELECT name, email, age FROM users WHERE age > 18 AND status = "active" ORDER BY name LIMIT 10
```

#### 重难点
```javascript
// 难点1：建造者与工厂的区别
// 工厂模式关注创建对象，建造者模式关注构建过程
class Car {
  constructor(engine, wheels, color) {
    this.engine = engine;
    this.wheels = wheels;
    this.color = color;
  }
}

// 工厂模式
class CarFactory {
  static createSedan() {
    return new Car('V6', 4, 'black');
  }
}

// 建造者模式
class CarBuilder {
  constructor() {
    this.car = new Car();
  }
  
  setEngine(engine) {
    this.car.engine = engine;
    return this;
  }
  
  setWheels(wheels) {
    this.car.wheels = wheels;
    return this;
  }
  
  setColor(color) {
    this.car.color = color;
    return this;
  }
  
  build() {
    return this.car;
  }
}

// 难点2：复杂验证
class ValidatedBuilder {
  constructor() {
    this.product = {};
    this.errors = [];
  }
  
  setField(field, value, validator) {
    if (validator && !validator(value)) {
      this.errors.push(`Invalid ${field}: ${value}`);
      return this;
    }
    
    this.product[field] = value;
    return this;
  }
  
  build() {
    if (this.errors.length > 0) {
      throw new Error(`Validation errors: ${this.errors.join(', ')}`);
    }
    
    return this.product;
  }
}
```

### 4. 原型模式 (Prototype)

#### 基础实现
```javascript
// 通过复制现有对象创建新对象
class Prototype {
  constructor(name) {
    this.name = name;
  }
  
  clone() {
    return Object.create(Object.getPrototypeOf(this));
  }
}

class ConcretePrototype extends Prototype {
  constructor(name, data) {
    super(name);
    this.data = data;
  }
  
  clone() {
    const clone = super.clone();
    clone.data = [...this.data]; // 深拷贝
    return clone;
  }
}

// 使用
const original = new ConcretePrototype('Original', [1, 2, 3]);
const copy = original.clone();

console.log(copy.name); // "Original"
console.log(copy.data); // [1, 2, 3]
console.log(copy !== original); // true
console.log(copy.data !== original.data); // true
```

#### JavaScript原生原型
```javascript
// 利用JavaScript的原型链
const prototype = {
  init: function(name) {
    this.name = name;
    return this;
  },
  
  greet: function() {
    console.log(`Hello, I'm ${this.name}`);
  }
};

// 创建对象
const obj1 = Object.create(prototype).init('Alice');
const obj2 = Object.create(prototype).init('Bob');

obj1.greet(); // "Hello, I'm Alice"
obj2.greet(); // "Hello, I'm Bob"

// 深拷贝实现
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
```

#### 重难点
```javascript
// 难点1：深拷贝vs浅拷贝
class ShallowPrototype {
  constructor(data) {
    this.data = data;
  }
  
  clone() {
    return Object.assign(Object.create(Object.getPrototypeOf(this)), this);
  }
}

class DeepPrototype {
  constructor(data) {
    this.data = data;
  }
  
  clone() {
    const clone = Object.assign(Object.create(Object.getPrototypeOf(this)), this);
    clone.data = JSON.parse(JSON.stringify(this.data));
    return clone;
  }
}

// 难点2：循环引用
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
const obj = { name: 'test' };
obj.self = obj;
const cloned = deepCloneWithCircular(obj);
console.log(cloned.self === cloned); // true
```

---

## 🔧 结构型模式

### 1. 适配器模式 (Adapter)

#### 基础实现
```javascript
// 将一个类的接口转换成客户端希望的另一个接口
class LegacySystem {
  request() {
    return 'Legacy system response';
  }
}

class ModernSystem {
  modernRequest() {
    return 'Modern system response';
  }
}

// 适配器
class LegacyAdapter {
  constructor(legacySystem) {
    this.legacySystem = legacySystem;
  }
  
  modernRequest() {
    return this.legacySystem.request();
  }
}

// 使用
const legacy = new LegacySystem();
const adapter = new LegacyAdapter(legacy);
console.log(adapter.modernRequest()); // "Legacy system response"
```

#### 实际应用
```javascript
// API适配器示例
class WeatherAPI {
  getWeather(city) {
    return {
      temperature: 25,
      humidity: 60,
      description: 'Sunny'
    };
  }
}

class WeatherApp {
  displayWeather(data) {
    console.log(`Temperature: ${data.temp}°C`);
    console.log(`Humidity: ${data.humid}%`);
    console.log(`Conditions: ${data.desc}`);
  }
}

// 适配器
class WeatherAdapter {
  constructor(api) {
    this.api = api;
  }
  
  getFormattedWeather(city) {
    const rawData = this.api.getWeather(city);
    
    return {
      temp: rawData.temperature,
      humid: rawData.humidity,
      desc: rawData.description
    };
  }
}

// 使用
const api = new WeatherAPI();
const adapter = new WeatherAdapter(api);
const app = new WeatherApp();

const weatherData = adapter.getFormattedWeather('Beijing');
app.displayWeather(weatherData);
```

#### 重难点
```javascript
// 难点1：双向适配器
class BidirectionalAdapter {
  constructor(systemA, systemB) {
    this.systemA = systemA;
    this.systemB = systemB;
  }
  
  aToB() {
    const dataA = this.systemA.getData();
    return this.convertAtoB(dataA);
  }
  
  bToA() {
    const dataB = this.systemB.getData();
    return this.convertBtoA(dataB);
  }
  
  convertAtoB(data) {
    // 转换逻辑
    return { /* 转换后的数据 */ };
  }
  
  convertBtoA(data) {
    // 转换逻辑
    return { /* 转换后的数据 */ };
  }
}

// 难点2：适配器链
class ChainedAdapter {
  constructor() {
    this.adapters = [];
  }
  
  addAdapter(adapter) {
    this.adapters.push(adapter);
    return this;
  }
  
  process(data) {
    return this.adapters.reduce((result, adapter) => {
      return adapter.adapt(result);
    }, data);
  }
}
```

### 2. 装饰器模式 (Decorator)

#### 基础实现
```javascript
// 动态地给对象添加新功能
class Coffee {
  cost() {
    return 10;
  }
  
  description() {
    return 'Simple Coffee';
  }
}

// 装饰器基类
class CoffeeDecorator {
  constructor(coffee) {
    this.coffee = coffee;
  }
  
  cost() {
    return this.coffee.cost();
  }
  
  description() {
    return this.coffee.description();
  }
}

// 具体装饰器
class MilkDecorator extends CoffeeDecorator {
  cost() {
    return this.coffee.cost() + 2;
  }
  
  description() {
    return this.coffee.description() + ', Milk';
  }
}

class SugarDecorator extends CoffeeDecorator {
  cost() {
    return this.coffee.cost() + 1;
  }
  
  description() {
    return this.coffee.description() + ', Sugar';
  }
}

// 使用
let coffee = new Coffee();
coffee = new MilkDecorator(coffee);
coffee = new SugarDecorator(coffee);

console.log(coffee.description()); // "Simple Coffee, Milk, Sugar"
console.log(coffee.cost()); // 13
```

#### JavaScript装饰器
```javascript
// ES7装饰器语法
function log(target, propertyKey, descriptor) {
  const originalMethod = descriptor.value;
  
  descriptor.value = function(...args) {
    console.log(`Calling ${propertyKey} with args:`, args);
    const result = originalMethod.apply(this, args);
    console.log(`${propertyKey} returned:`, result);
    return result;
  };
  
  return descriptor;
}

class Calculator {
  @log
  add(a, b) {
    return a + b;
  }
}

// 使用
const calc = new Calculator();
calc.add(2, 3); // 输出日志

// 函数装饰器
function withRetry(fn, maxRetries = 3) {
  return async function(...args) {
    let lastError;
    
    for (let i = 0; i < maxRetries; i++) {
      try {
        return await fn.apply(this, args);
      } catch (error) {
        lastError = error;
        console.log(`Retry ${i + 1}/${maxRetries}`);
      }
    }
    
    throw lastError;
  };
}

// 使用
const fetchWithRetry = withRetry(fetch);
```

#### 重难点
```javascript
// 难点1：装饰器顺序
class Order {
  @decorator1
  @decorator2
  method() {}
}

// 执行顺序：decorator2 -> decorator1 -> method

// 难点2：属性装饰器
function readonly(target, propertyKey) {
  let value = target[propertyKey];
  
  const getter = () => value;
  const setter = (newValue) => {
    throw new Error(`${propertyKey} is readonly`);
  };
  
  Object.defineProperty(target, propertyKey, {
    get: getter,
    set: setter,
    enumerable: true,
    configurable: true
  });
}

class User {
  @readonly
  id = 123;
}

// 难点3：类装饰器
function singleton(target) {
  let instance = null;
  
  return class extends target {
    constructor(...args) {
      if (instance) {
        return instance;
      }
      super(...args);
      instance = this;
    }
  };
}

@singleton
class Database {
  connect() {
    console.log('Connected to database');
  }
}
```

### 3. 代理模式 (Proxy)

#### 基础实现
```javascript
// 为其他对象提供代理以控制对这个对象的访问
class RealImage {
  constructor(filename) {
    this.filename = filename;
    this.loadImage();
  }
  
  loadImage() {
    console.log(`Loading image: ${this.filename}`);
  }
  
  display() {
    console.log(`Displaying image: ${this.filename}`);
  }
}

class ProxyImage {
  constructor(filename) {
    this.filename = filename;
    this.realImage = null;
  }
  
  display() {
    if (!this.realImage) {
      this.realImage = new RealImage(this.filename);
    }
    this.realImage.display();
  }
}

// 使用
const proxyImage = new ProxyImage('photo.jpg');
proxyImage.display(); // 第一次加载
proxyImage.display(); // 直接显示
```

#### JavaScript Proxy
```javascript
// 使用ES6 Proxy
const target = {
  name: 'John',
  age: 25
};

const handler = {
  get(target, property) {
    console.log(`Getting ${property}`);
    return target[property];
  },
  
  set(target, property, value) {
    console.log(`Setting ${property} to ${value}`);
    
    if (property === 'age' && typeof value !== 'number') {
      throw new TypeError('Age must be a number');
    }
    
    target[property] = value;
    return true;
  }
};

const proxy = new Proxy(target, handler);

proxy.name; // "Getting name" -> "John"
proxy.age = 26; // "Setting age to 26"
// proxy.age = 'twenty'; // TypeError
```

#### 实际应用
```javascript
// API请求代理
class APIProxy {
  constructor(apiClient) {
    this.apiClient = apiClient;
    this.cache = new Map();
    this.rateLimiter = new Map();
  }
  
  async request(endpoint, options = {}) {
    // 缓存检查
    const cacheKey = `${endpoint}:${JSON.stringify(options)}`;
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey);
    }
    
    // 限流检查
    const now = Date.now();
    const lastRequest = this.rateLimiter.get(endpoint) || 0;
    if (now - lastRequest < 1000) {
      throw new Error('Rate limit exceeded');
    }
    
    this.rateLimiter.set(endpoint, now);
    
    // 实际请求
    const response = await this.apiClient.request(endpoint, options);
    
    // 缓存结果
    this.cache.set(cacheKey, response);
    
    return response;
  }
}

// 验证代理
function createValidatingProxy(target, schema) {
  return new Proxy(target, {
    set(target, property, value) {
      if (schema[property] && !schema[property](value)) {
        throw new Error(`Invalid value for ${property}`);
      }
      
      target[property] = value;
      return true;
    }
  });
}

const userSchema = {
  name: (value) => typeof value === 'string' && value.length > 0,
  age: (value) => typeof value === 'number' && value >= 0
};

const user = createValidatingProxy({}, userSchema);
user.name = 'John'; // OK
// user.age = -1; // Error
```

#### 重难点
```javascript
// 难点1：多重代理
function createMultiProxy(target, ...handlers) {
  return handlers.reduce((current, handler) => {
    return new Proxy(current, handler);
  }, target);
}

const loggingHandler = {
  get(target, prop) {
    console.log(`Getting ${prop}`);
    return target[prop];
  }
};

const validatingHandler = {
  set(target, prop, value) {
    if (prop === 'age' && value < 0) {
      throw new Error('Age cannot be negative');
    }
    target[prop] = value;
    return true;
  }
};

const multiProxy = createMultiProxy({}, loggingHandler, validatingHandler);

// 难点2：代理与this
const handler = {
  get(target, prop) {
    if (typeof target[prop] === 'function') {
      return function(...args) {
        console.log(`Calling ${prop}`);
        return target[prop].apply(target, args);
      };
    }
    return target[prop];
  }
};

// 难点3：可撤销代理
const { proxy, revoke } = Proxy.revocable(target, {});
// 使用proxy
revoke(); // 撤销代理
// proxy.prop // TypeError
```

### 4. 组合模式 (Composite)

#### 基础实现
```javascript
// 将对象组合成树形结构以表示"部分-整体"的层次结构
class Component {
  constructor(name) {
    this.name = name;
  }
  
  add(component) {
    throw new Error('This method must be overridden');
  }
  
  remove(component) {
    throw new Error('This method must be overridden');
  }
  
  display() {
    throw new Error('This method must be overridden');
  }
}

class Leaf extends Component {
  constructor(name) {
    super(name);
  }
  
  display() {
    console.log(`Leaf: ${this.name}`);
  }
}

class Composite extends Component {
  constructor(name) {
    super(name);
    this.children = [];
  }
  
  add(component) {
    this.children.push(component);
  }
  
  remove(component) {
    const index = this.children.indexOf(component);
    if (index > -1) {
      this.children.splice(index, 1);
    }
  }
  
  display() {
    console.log(`Composite: ${this.name}`);
    this.children.forEach(child => child.display());
  }
}

// 使用
const root = new Composite('Root');
const branch1 = new Composite('Branch 1');
const branch2 = new Composite('Branch 2');
const leaf1 = new Leaf('Leaf 1');
const leaf2 = new Leaf('Leaf 2');
const leaf3 = new Leaf('Leaf 3');

root.add(branch1);
root.add(branch2);
branch1.add(leaf1);
branch1.add(leaf2);
branch2.add(leaf3);

root.display();
```

#### 实际应用
```javascript
// 文件系统示例
class FileComponent {
  constructor(name) {
    this.name = name;
  }
  
  getSize() {
    throw new Error('Must implement getSize');
  }
  
  display(indent = 0) {
    throw new Error('Must implement display');
  }
}

class File extends FileComponent {
  constructor(name, size) {
    super(name);
    this.size = size;
  }
  
  getSize() {
    return this.size;
  }
  
  display(indent = 0) {
    console.log(`${'  '.repeat(indent)}📄 ${this.name} (${this.size}KB)`);
  }
}

class Folder extends FileComponent {
  constructor(name) {
    super(name);
    this.children = [];
  }
  
  add(component) {
    this.children.push(component);
  }
  
  remove(component) {
    const index = this.children.indexOf(component);
    if (index > -1) {
      this.children.splice(index, 1);
    }
  }
  
  getSize() {
    return this.children.reduce((total, child) => {
      return total + child.getSize();
    }, 0);
  }
  
  display(indent = 0) {
    console.log(`${'  '.repeat(indent)}📁 ${this.name}/`);
    this.children.forEach(child => child.display(indent + 1));
  }
}

// 使用
const root = new Folder('Root');
const documents = new Folder('Documents');
const images = new Folder('Images');
const file1 = new File('resume.pdf', 150);
const file2 = new File('photo.jpg', 500);
const file3 = new File('presentation.pptx', 300);

documents.add(file1);
documents.add(file3);
images.add(file2);
root.add(documents);
root.add(images);

root.display();
console.log(`Total size: ${root.getSize()}KB`);
```

#### 重难点
```javascript
// 难点1：遍历组合结构
class CompositeIterator {
  constructor(root) {
    this.stack = [root];
  }
  
  next() {
    if (this.stack.length === 0) {
      return { done: true };
    }
    
    const current = this.stack.pop();
    
    if (current.children) {
      // 反向添加以保持顺序
      for (let i = current.children.length - 1; i >= 0; i--) {
        this.stack.push(current.children[i]);
      }
    }
    
    return { value: current, done: false };
  }
  
  [Symbol.iterator]() {
    return this;
  }
}

// 难点2：组合模式的安全性和透明性
// 透明性：Leaf和Composite有相同的接口
// 安全性：Leaf不应该有add/remove方法

class SafeComponent {
  constructor(name) {
    this.name = name;
  }
  
  isComposite() {
    return false;
  }
}

class SafeLeaf extends SafeComponent {
  display() {
    console.log(`Leaf: ${this.name}`);
  }
}

class SafeComposite extends SafeComponent {
  constructor(name) {
    super(name);
    this.children = [];
  }
  
  isComposite() {
    return true;
  }
  
  add(component) {
    this.children.push(component);
  }
  
  display() {
    console.log(`Composite: ${this.name}`);
    this.children.forEach(child => child.display());
  }
}
```

---

## 🎭 行为型模式

### 1. 观察者模式 (Observer)

#### 基础实现
```javascript
// 定义对象间的一对多依赖关系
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

// 使用
const subject = new Subject();
const observer1 = new Observer('Observer 1');
const observer2 = new Observer('Observer 2');

subject.addObserver(observer1);
subject.addObserver(observer2);

subject.notifyObservers('Hello Observers!');
```

#### 发布订阅模式
```javascript
// 更灵活的观察者模式实现
class EventEmitter {
  constructor() {
    this.events = {};
  }
  
  on(event, callback) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(callback);
  }
  
  off(event, callback) {
    if (!this.events[event]) return;
    
    const index = this.events[event].indexOf(callback);
    if (index > -1) {
      this.events[event].splice(index, 1);
    }
  }
  
  emit(event, ...args) {
    if (!this.events[event]) return;
    
    this.events[event].forEach(callback => {
      callback.apply(this, args);
    });
  }
  
  once(event, callback) {
    const onceCallback = (...args) => {
      callback.apply(this, args);
      this.off(event, onceCallback);
    };
    
    this.on(event, onceCallback);
  }
}

// 使用
const emitter = new EventEmitter();

emitter.on('data', (data) => {
  console.log(`Received data: ${data}`);
});

emitter.once('init', () => {
  console.log('Initialized');
});

emitter.emit('data', 'Hello World');
emitter.emit('init');
emitter.emit('init'); // 不会触发
```

#### 实际应用
```javascript
// MVC模式中的观察者
class Model extends EventEmitter {
  constructor(data) {
    super();
    this.data = data;
  }
  
  setData(newData) {
    this.data = newData;
    this.emit('change', this.data);
  }
  
  getData() {
    return this.data;
  }
}

class View {
  constructor(model) {
    this.model = model;
    this.model.on('change', this.render.bind(this));
  }
  
  render(data) {
    console.log('Rendering view with data:', data);
  }
}

class Controller {
  constructor(model, view) {
    this.model = model;
    this.view = view;
  }
  
  updateData(newData) {
    this.model.setData(newData);
  }
}

// 使用
const model = new Model({ name: 'John', age: 25 });
const view = new View(model);
const controller = new Controller(model, view);

controller.updateData({ name: 'Jane', age: 30 });
```

#### 重难点
```javascript
// 难点1：内存泄漏
class SafeEventEmitter extends EventEmitter {
  constructor() {
    super();
    this.wrappers = new WeakMap();
  }
  
  on(event, callback, context) {
    if (context) {
      const wrappedCallback = callback.bind(context);
      this.wrappers.set(callback, wrappedCallback);
      super.on(event, wrappedCallback);
    } else {
      super.on(event, callback);
    }
  }
  
  off(event, callback) {
    const wrappedCallback = this.wrappers.get(callback);
    if (wrappedCallback) {
      super.off(event, wrappedCallback);
      this.wrappers.delete(callback);
    } else {
      super.off(event, callback);
    }
  }
}

// 难点2：异步通知
class AsyncEventEmitter extends EventEmitter {
  async emit(event, ...args) {
    if (!this.events[event]) return;
    
    const promises = this.events[event].map(async (callback) => {
      try {
        await callback.apply(this, args);
      } catch (error) {
        console.error('Error in async observer:', error);
      }
    });
    
    await Promise.all(promises);
  }
}

// 难点3：优先级
class PriorityEventEmitter extends EventEmitter {
  on(event, callback, priority = 0) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    
    this.events[event].push({ callback, priority });
    this.events[event].sort((a, b) => b.priority - a.priority);
  }
  
  emit(event, ...args) {
    if (!this.events[event]) return;
    
    this.events[event].forEach(({ callback }) => {
      callback.apply(this, args);
    });
  }
}
```

### 2. 策略模式 (Strategy)

#### 基础实现
```javascript
// 定义算法族，分别封装起来，让它们之间可以互相替换
class Strategy {
  execute(data) {
    throw new Error('Must implement execute method');
  }
}

class ConcreteStrategyA extends Strategy {
  execute(data) {
    return data.sort((a, b) => a - b);
  }
}

class ConcreteStrategyB extends Strategy {
  execute(data) {
    return data.sort((a, b) => b - a);
  }
}

class Context {
  constructor(strategy) {
    this.strategy = strategy;
  }
  
  setStrategy(strategy) {
    this.strategy = strategy;
  }
  
  executeStrategy(data) {
    return this.strategy.execute(data);
  }
}

// 使用
const context = new Context(new ConcreteStrategyA());
const data = [3, 1, 4, 1, 5, 9];
console.log(context.executeStrategy([...data])); // [1, 1, 3, 4, 5, 9]

context.setStrategy(new ConcreteStrategyB());
console.log(context.executeStrategy([...data])); // [9, 5, 4, 3, 1, 1]
```

#### 实际应用
```javascript
// 支付策略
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

class BitcoinPayment extends PaymentStrategy {
  constructor(wallet) {
    super();
    this.wallet = wallet;
  }
  
  pay(amount) {
    console.log(`Paid $${amount} with Bitcoin ${this.wallet}`);
    return { success: true, method: 'bitcoin' };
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

// 使用
const cart = new ShoppingCart();
cart.addItem({ name: 'Book', price: 20 });
cart.addItem({ name: 'Pen', price: 5 });

cart.setPaymentStrategy(new CreditCardPayment('1234567890123456', '123'));
cart.checkout();

cart.setPaymentStrategy(new PayPalPayment('user@example.com'));
cart.checkout();
```

#### 重难点
```javascript
// 难点1：策略选择
class StrategySelector {
  constructor() {
    this.strategies = new Map();
  }
  
  registerStrategy(name, strategy, condition) {
    this.strategies.set(name, { strategy, condition });
  }
  
  selectStrategy(context) {
    for (const [name, { strategy, condition }] of this.strategies) {
      if (condition(context)) {
        return strategy;
      }
    }
    throw new Error('No suitable strategy found');
  }
}

// 难点2：策略组合
class CompositeStrategy extends PaymentStrategy {
  constructor(strategies) {
    super();
    this.strategies = strategies;
  }
  
  pay(amount) {
    const results = [];
    
    for (const strategy of this.strategies) {
      try {
        const result = strategy.pay(amount);
        if (result.success) {
          results.push(result);
        }
      } catch (error) {
        console.error(`Strategy ${strategy.constructor.name} failed:`, error);
      }
    }
    
    if (results.length > 0) {
      return results[0]; // 返回第一个成功的策略
    } else {
      throw new Error('All payment strategies failed');
    }
  }
}

// 难点3：动态策略加载
class DynamicStrategyLoader {
  constructor() {
    this.strategies = new Map();
  }
  
  async loadStrategy(name, modulePath) {
    try {
      const module = await import(modulePath);
      const StrategyClass = module.default || module[name];
      this.strategies.set(name, StrategyClass);
      return StrategyClass;
    } catch (error) {
      console.error(`Failed to load strategy ${name}:`, error);
    }
  }
  
  createStrategy(name, ...args) {
    const StrategyClass = this.strategies.get(name);
    if (!StrategyClass) {
      throw new Error(`Strategy ${name} not found`);
    }
    return new StrategyClass(...args);
  }
}
```

### 3. 命令模式 (Command)

#### 基础实现
```javascript
// 将请求封装成对象，以便使用不同的请求、队列或者日志来参数化其他对象
class Command {
  execute() {
    throw new Error('Must implement execute method');
  }
  
  undo() {
    throw new Error('Must implement undo method');
  }
}

class Light {
  turnOn() {
    console.log('Light is on');
  }
  
  turnOff() {
    console.log('Light is off');
  }
}

class LightOnCommand extends Command {
  constructor(light) {
    super();
    this.light = light;
  }
  
  execute() {
    this.light.turnOn();
  }
  
  undo() {
    this.light.turnOff();
  }
}

class LightOffCommand extends Command {
  constructor(light) {
    super();
    this.light = light;
  }
  
  execute() {
    this.light.turnOff();
  }
  
  undo() {
    this.light.turnOn();
  }
}

class RemoteControl {
  constructor() {
    this.command = null;
    this.history = [];
  }
  
  setCommand(command) {
    this.command = command;
  }
  
  pressButton() {
    if (this.command) {
      this.command.execute();
      this.history.push(this.command);
    }
  }
  
  pressUndo() {
    if (this.history.length > 0) {
      const lastCommand = this.history.pop();
      lastCommand.undo();
    }
  }
}

// 使用
const light = new Light();
const lightOn = new LightOnCommand(light);
const lightOff = new LightOffCommand(light);

const remote = new RemoteControl();

remote.setCommand(lightOn);
remote.pressButton(); // "Light is on"

remote.setCommand(lightOff);
remote.pressButton(); // "Light is off"

remote.pressUndo(); // "Light is on"
```

#### 宏命令
```javascript
// 批量执行命令
class MacroCommand extends Command {
  constructor(commands) {
    super();
    this.commands = commands;
  }
  
  execute() {
    this.commands.forEach(command => command.execute());
  }
  
  undo() {
    // 反向撤销
    for (let i = this.commands.length - 1; i >= 0; i--) {
      this.commands[i].undo();
    }
  }
  
  add(command) {
    this.commands.push(command);
  }
  
  remove(command) {
    const index = this.commands.indexOf(command);
    if (index > -1) {
      this.commands.splice(index, 1);
    }
  }
}

// 使用
const light = new Light();
const lightOn = new LightOnCommand(light);
const lightOff = new LightOffCommand(light);

const macro = new MacroCommand([lightOn, lightOff]);
macro.execute(); // "Light is on", "Light is off"
macro.undo(); // "Light is on", "Light is off"
```

#### 重难点
```javascript
// 难点1：命令队列
class CommandQueue {
  constructor() {
    this.queue = [];
    this.running = false;
  }
  
  addCommand(command) {
    this.queue.push(command);
    if (!this.running) {
      this.processQueue();
    }
  }
  
  async processQueue() {
    this.running = true;
    
    while (this.queue.length > 0) {
      const command = this.queue.shift();
      try {
        await command.execute();
      } catch (error) {
        console.error('Command execution failed:', error);
      }
    }
    
    this.running = false;
  }
}

// 难点2：事务命令
class TransactionCommand extends Command {
  constructor(commands) {
    super();
    this.commands = commands;
    this.executedCommands = [];
  }
  
  async execute() {
    try {
      for (const command of this.commands) {
        await command.execute();
        this.executedCommands.push(command);
      }
    } catch (error) {
      // 执行失败，回滚所有已执行的命令
      await this.rollback();
      throw error;
    }
  }
  
  async undo() {
    for (let i = this.executedCommands.length - 1; i >= 0; i--) {
      await this.executedCommands[i].undo();
    }
    this.executedCommands = [];
  }
  
  async rollback() {
    for (let i = this.executedCommands.length - 1; i >= 0; i--) {
      try {
        await this.executedCommands[i].undo();
      } catch (error) {
        console.error('Rollback failed:', error);
      }
    }
  }
}

// 难点3：智能命令
class SmartCommand extends Command {
  constructor(receiver, action, ...args) {
    super();
    this.receiver = receiver;
    this.action = action;
    this.args = args;
  }
  
  execute() {
    return this.receiver[this.action].apply(this.receiver, this.args);
  }
  
  undo() {
    const undoAction = 'undo' + this.action.charAt(0).toUpperCase() + this.action.slice(1);
    if (typeof this.receiver[undoAction] === 'function') {
      return this.receiver[undoAction].apply(this.receiver, this.args);
    }
  }
}

// 使用
const smartCommand = new SmartCommand(light, 'turnOn');
smartCommand.execute();
```

### 4. 状态模式 (State)

#### 基础实现
```javascript
// 允许对象在内部状态改变时改变它的行为
class State {
  handle(context) {
    throw new Error('Must implement handle method');
  }
}

class ConcreteStateA extends State {
  handle(context) {
    console.log('State A handling request');
    context.setState(new ConcreteStateB());
  }
}

class ConcreteStateB extends State {
  handle(context) {
    console.log('State B handling request');
    context.setState(new ConcreteStateA());
  }
}

class Context {
  constructor() {
    this.state = new ConcreteStateA();
  }
  
  setState(state) {
    this.state = state;
  }
  
  request() {
    this.state.handle(this);
  }
}

// 使用
const context = new Context();
context.request(); // "State A handling request"
context.request(); // "State B handling request"
context.request(); // "State A handling request"
```

#### 实际应用
```javascript
// 订单状态管理
class OrderState {
  constructor(name) {
    this.name = name;
  }
  
  processOrder(order) {
    throw new Error('Must implement processOrder method');
  }
  
  cancelOrder(order) {
    throw new Error('Must implement cancelOrder method');
  }
}

class PendingState extends OrderState {
  constructor() {
    super('Pending');
  }
  
  processOrder(order) {
    console.log('Processing pending order');
    order.setState(new ProcessingState());
  }
  
  cancelOrder(order) {
    console.log('Cancelling pending order');
    order.setState(new CancelledState());
  }
}

class ProcessingState extends OrderState {
  constructor() {
    super('Processing');
  }
  
  processOrder(order) {
    console.log('Order already being processed');
  }
  
  cancelOrder(order) {
    console.log('Cannot cancel order while processing');
  }
}

class ShippedState extends OrderState {
  constructor() {
    super('Shipped');
  }
  
  processOrder(order) {
    console.log('Order already shipped');
  }
  
  cancelOrder(order) {
    console.log('Cannot cancel shipped order');
  }
}

class CancelledState extends OrderState {
  constructor() {
    super('Cancelled');
  }
  
  processOrder(order) {
    console.log('Cannot process cancelled order');
  }
  
  cancelOrder(order) {
    console.log('Order already cancelled');
  }
}

class Order {
  constructor() {
    this.state = new PendingState();
  }
  
  setState(state) {
    this.state = state;
    console.log(`Order state changed to: ${this.state.name}`);
  }
  
  processOrder() {
    this.state.processOrder(this);
  }
  
  cancelOrder() {
    this.state.cancelOrder(this);
  }
}

// 使用
const order = new Order();
order.processOrder(); // Processing -> Processing
order.cancelOrder(); // Cannot cancel
order.setState(new ShippedState());
order.cancelOrder(); // Cannot cancel shipped order
```

#### 重难点
```javascript
// 难点1：状态转换表
class StateMachine {
  constructor(initialState, transitions) {
    this.currentState = initialState;
    this.transitions = transitions;
  }
  
  transition(event) {
    const currentStateName = this.currentState.name;
    const transition = this.transitions[currentStateName]?.[event];
    
    if (transition) {
      const newState = transition.target;
      const action = transition.action;
      
      if (action) {
        action(this.currentState, newState);
      }
      
      this.currentState = newState;
      return true;
    }
    
    return false;
  }
}

// 难点2：状态历史
class HistoryStateMachine extends StateMachine {
  constructor(initialState, transitions) {
    super(initialState, transitions);
    this.history = [];
  }
  
  transition(event) {
    const success = super.transition(event);
    if (success) {
      this.history.push({
        from: this.history.length > 0 ? this.history[this.history.length - 1].to : this.currentState,
        to: this.currentState,
        event: event,
        timestamp: Date.now()
      });
    }
    return success;
  }
  
  undo() {
    if (this.history.length > 0) {
      const lastTransition = this.history.pop();
      this.currentState = lastTransition.from;
      return true;
    }
    return false;
  }
}

// 难点3：状态持久化
class PersistentStateMachine extends StateMachine {
  constructor(initialState, transitions, storage) {
    super(initialState, transitions);
    this.storage = storage;
    this.loadState();
  }
  
  transition(event) {
    const success = super.transition(event);
    if (success) {
      this.saveState();
    }
    return success;
  }
  
  saveState() {
    this.storage.setItem('currentState', this.currentState.name);
  }
  
  loadState() {
    const stateName = this.storage.getItem('currentState');
    if (stateName) {
      // 根据状态名恢复状态对象
      this.currentState = this.getStateByName(stateName);
    }
  }
}
```

---

## 🚀 JavaScript特有模式

### 1. 模块模式 (Module)

#### 基础实现
```javascript
// 使用闭包创建私有变量和方法
const Module = (function() {
  let privateVariable = 'I am private';
  
  function privateMethod() {
    console.log('Private method called');
  }
  
  return {
    publicVariable: 'I am public',
    publicMethod: function() {
      console.log('Public method called');
      privateMethod();
    },
    
    getPrivateVariable: function() {
      return privateVariable;
    },
    
    setPrivateVariable: function(value) {
      privateVariable = value;
    }
  };
})();

// 使用
console.log(Module.publicVariable); // "I am public"
Module.publicMethod(); // "Public method called", "Private method called"
console.log(Module.getPrivateVariable()); // "I am private"
// console.log(Module.privateVariable); // undefined
```

#### 揭示模块模式
```javascript
const RevealingModule = (function() {
  let privateVar = 0;
  
  function privateFunc() {
    privateVar++;
    console.log(`Private var: ${privateVar}`);
  }
  
  function publicFunc() {
    privateFunc();
  }
  
  function getVar() {
    return privateVar;
  }
  
  // 返回对象，揭示私有方法
  return {
    publicMethod: publicFunc,
    getValue: getVar
  };
})();

// 使用
RevealingModule.publicMethod(); // "Private var: 1"
console.log(RevealingModule.getValue()); // 1
```

#### ES6模块
```javascript
// module.js
const privateVariable = 'private';

export function publicFunction() {
  console.log('Public function');
}

export class PublicClass {
  constructor() {
    this.value = 'public';
  }
}

// main.js
import { publicFunction, PublicClass } from './module.js';

publicFunction();
const instance = new PublicClass();
```

### 2. 惰性加载模式 (Lazy Loading)

#### 基础实现
```javascript
// 延迟初始化重型对象
class HeavyObject {
  constructor() {
    console.log('Heavy object created');
    this.data = new Array(1000000).fill(0);
  }
  
  processData() {
    return this.data.reduce((sum, val) => sum + val, 0);
  }
}

class LazyLoader {
  constructor() {
    this._heavyObject = null;
  }
  
  get heavyObject() {
    if (!this._heavyObject) {
      this._heavyObject = new HeavyObject();
    }
    return this._heavyObject;
  }
  
  processData() {
    return this.heavyObject.processData();
  }
}

// 使用
const loader = new LazyLoader();
// HeavyObject还未创建
console.log(loader.processData()); // 创建HeavyObject并处理数据
```

#### 函数惰性加载
```javascript
// 惰性函数：只执行一次计算
function createLazyFunction() {
  let result = null;
  let calculated = false;
  
  return function() {
    if (!calculated) {
      console.log('Calculating result...');
      result = Math.random() * 1000;
      calculated = true;
    }
    return result;
  };
}

const lazyFunc = createLazyFunction();
console.log(lazyFunc()); // "Calculating result..." + 随机数
console.log(lazyFunc()); // 相同的随机数
```

### 3. 链式调用模式 (Chaining)

#### 基础实现
```javascript
// 返回this以支持链式调用
class Calculator {
  constructor(value = 0) {
    this.value = value;
  }
  
  add(num) {
    this.value += num;
    return this;
  }
  
  subtract(num) {
    this.value -= num;
    return this;
  }
  
  multiply(num) {
    this.value *= num;
    return this;
  }
  
  divide(num) {
    this.value /= num;
    return this;
  }
  
  getResult() {
    return this.value;
  }
}

// 使用
const result = new Calculator(10)
  .add(5)
  .multiply(2)
  .subtract(3)
  .divide(4)
  .getResult();

console.log(result); // 5.5
```

#### 流畅接口
```javascript
class QueryBuilder {
  constructor() {
    this.query = {
      select: [],
      from: '',
      where: [],
      orderBy: '',
      limit: null
    };
  }
  
  select(...fields) {
    this.query.select.push(...fields);
    return this;
  }
  
  from(table) {
    this.query.from = table;
    return this;
  }
  
  where(condition) {
    this.query.where.push(condition);
    return this;
  }
  
  orderBy(field, direction = 'ASC') {
    this.query.orderBy = `${field} ${direction}`;
    return this;
  }
  
  limit(count) {
    this.query.limit = count;
    return this;
  }
  
  build() {
    let sql = `SELECT ${this.query.select.join(', ')} FROM ${this.query.from}`;
    
    if (this.query.where.length > 0) {
      sql += ` WHERE ${this.query.where.join(' AND ')}`;
    }
    
    if (this.query.orderBy) {
      sql += ` ORDER BY ${this.query.orderBy}`;
    }
    
    if (this.query.limit) {
      sql += ` LIMIT ${this.query.limit}`;
    }
    
    return sql;
  }
}

// 使用
const sql = new QueryBuilder()
  .select('name', 'email', 'age')
  .from('users')
  .where('age > 18')
  .where('status = "active"')
  .orderBy('name')
  .limit(10)
  .build();

console.log(sql);
```

### 4. 中介者模式 (Mediator)

#### 基础实现
```javascript
// 用一个中介对象来封装一系列的对象交互
class Mediator {
  constructor() {
    this.colleagues = [];
  }
  
  addColleague(colleague) {
    this.colleagues.push(colleague);
    colleague.setMediator(this);
  }
  
  send(message, sender) {
    this.colleagues.forEach(colleague => {
      if (colleague !== sender) {
        colleague.receive(message);
      }
    });
  }
}

class Colleague {
  constructor(name) {
    this.name = name;
    this.mediator = null;
  }
  
  setMediator(mediator) {
    this.mediator = mediator;
  }
  
  send(message) {
    this.mediator.send(message, this);
  }
  
  receive(message) {
    console.log(`${this.name} received: ${message}`);
  }
}

// 使用
const mediator = new Mediator();
const colleague1 = new Colleague('Colleague 1');
const colleague2 = new Colleague('Colleague 2');
const colleague3 = new Colleague('Colleague 3');

mediator.addColleague(colleague1);
mediator.addColleague(colleague2);
mediator.addColleague(colleague3);

colleague1.send('Hello everyone!');
// Colleague 2 received: Hello everyone!
// Colleague 3 received: Hello everyone!
```

#### 实际应用
```javascript
// 聊天室中介者
class ChatRoomMediator {
  constructor() {
    this.users = new Map();
  }
  
  register(user) {
    this.users.set(user.name, user);
    user.setMediator(this);
  }
  
  sendMessage(message, from, to = null) {
    if (to) {
      // 私聊
      const targetUser = this.users.get(to);
      if (targetUser) {
        targetUser.receive(message, from);
      }
    } else {
      // 群聊
      this.users.forEach((user, name) => {
        if (name !== from) {
          user.receive(message, from);
        }
      });
    }
  }
}

class User {
  constructor(name) {
    this.name = name;
    this.mediator = null;
  }
  
  setMediator(mediator) {
    this.mediator = mediator;
  }
  
  send(message, to = null) {
    this.mediator.sendMessage(message, this.name, to);
  }
  
  receive(message, from) {
    console.log(`${this.name} received from ${from}: ${message}`);
  }
}

// 使用
const chatRoom = new ChatRoomMediator();
const alice = new User('Alice');
const bob = new User('Bob');
const charlie = new User('Charlie');

chatRoom.register(alice);
chatRoom.register(bob);
chatRoom.register(charlie);

alice.send('Hi everyone!'); // 群聊
bob.send('Hello Alice!', 'Alice'); // 私聊
```

---

## 🎯 模式选择与应用

### 模式选择指南

```javascript
// 创建型模式选择
function chooseCreationalPattern(requirements) {
  if (requirements.singleInstance) {
    return 'Singleton';
  } else if (requirements.objectCreation) {
    if (requirements.complexObject) {
      return 'Builder';
    } else if (requirements.families) {
      return 'AbstractFactory';
    } else {
      return 'Factory';
    }
  } else if (requirements.objectCopying) {
    return 'Prototype';
  }
}

// 结构型模式选择
function chooseStructuralPattern(requirements) {
  if (requirements.interfaceMismatch) {
    return 'Adapter';
  } else if (requirements.dynamicFeatures) {
    return 'Decorator';
  } else if (requirements.objectAccess) {
    return 'Proxy';
  } else if (requirements.treeStructure) {
    return 'Composite';
  } else if (requirements.simplifiedInterface) {
    return 'Facade';
  }
}

// 行为型模式选择
function chooseBehavioralPattern(requirements) {
  if (requirements.objectCommunication) {
    return 'Observer';
  } else if (requirements.algorithmVariation) {
    return 'Strategy';
  } else if (requirements.requestEncapsulation) {
    return 'Command';
  } else if (requirements.stateDependent) {
    return 'State';
  } else if (requirements.objectInteraction) {
    return 'Mediator';
  }
}
```

### 模式组合使用

```javascript
// 组合模式示例：MVC架构
class MVCExample {
  constructor() {
    // 观察者模式：Model和View之间的通信
    this.model = new TodoModel();
    this.view = new TodoView();
    this.controller = new TodoController(this.model, this.view);
    
    // 工厂模式：创建Todo项
    this.todoFactory = new TodoFactory();
    
    // 命令模式：用户操作
    this.commandManager = new CommandManager();
  }
}

class TodoModel extends EventEmitter {
  constructor() {
    super();
    this.todos = [];
  }
  
  addTodo(text) {
    const todo = { id: Date.now(), text, completed: false };
    this.todos.push(todo);
    this.emit('todos-changed', this.todos);
  }
  
  toggleTodo(id) {
    const todo = this.todos.find(t => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
      this.emit('todos-changed', this.todos);
    }
  }
}

class TodoView {
  constructor() {
    this.container = document.getElementById('todo-container');
  }
  
  render(todos) {
    this.container.innerHTML = todos.map(todo => `
      <div class="todo ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
        <span>${todo.text}</span>
        <button class="toggle">Toggle</button>
      </div>
    `).join('');
  }
}

class TodoController {
  constructor(model, view) {
    this.model = model;
    this.view = view;
    
    this.model.on('todos-changed', this.render.bind(this));
    this.setupEventListeners();
  }
  
  setupEventListeners() {
    document.getElementById('add-todo').addEventListener('click', () => {
      const input = document.getElementById('todo-input');
      if (input.value.trim()) {
        this.model.addTodo(input.value.trim());
        input.value = '';
      }
    });
    
    this.view.container.addEventListener('click', (e) => {
      if (e.target.classList.contains('toggle')) {
        const id = parseInt(e.target.closest('.todo').dataset.id);
        this.model.toggleTodo(id);
      }
    });
  }
  
  render(todos) {
    this.view.render(todos);
  }
}
```

### 性能考虑

```javascript
// 性能优化模式
class PerformancePatterns {
  // 对象池模式
  static createObjectPool(createFn, resetFn, maxSize = 10) {
    const pool = [];
    
    return {
      acquire() {
        if (pool.length > 0) {
          return pool.pop();
        } else {
          return createFn();
        }
      },
      
      release(obj) {
        if (pool.length < maxSize) {
          resetFn(obj);
          pool.push(obj);
        }
      },
      
      size() {
        return pool.length;
      }
    };
  }
  
  // 缓存模式
  static createCache(maxSize = 100) {
    const cache = new Map();
    
    return {
      get(key) {
        if (cache.has(key)) {
          // LRU: 移到末尾
          const value = cache.get(key);
          cache.delete(key);
          cache.set(key, value);
          return value;
        }
        return null;
      },
      
      set(key, value) {
        if (cache.size >= maxSize) {
          // 删除最旧的项
          const firstKey = cache.keys().next().value;
          cache.delete(firstKey);
        }
        cache.set(key, value);
      },
      
      has(key) {
        return cache.has(key);
      },
      
      clear() {
        cache.clear();
      }
    };
  }
  
  // 防抖模式
  static debounce(func, wait) {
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
  
  // 节流模式
  static throttle(func, limit) {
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
}
```

---

## 🔍 重难点解析

### 1. 模式识别难点

```javascript
// 难点1：相似模式的区别
// 适配器 vs 装饰器 vs 代理
class PatternComparison {
  static explain() {
    return {
      adapter: {
        purpose: '接口转换',
        focus: '解决接口不兼容问题',
        example: '将旧API适配新接口'
      },
      decorator: {
        purpose: '功能增强',
        focus: '动态添加新功能',
        example: '为对象添加日志功能'
      },
      proxy: {
        purpose: '访问控制',
        focus: '控制对对象的访问',
        example: '延迟加载、权限控制'
      }
    };
  }
}

// 难点2：过度设计
class AntiPatterns {
  static checkOverEngineering(code) {
    const warnings = [];
    
    // 检查是否使用了过多的设计模式
    const patternCount = this.countPatterns(code);
    if (patternCount > 5) {
      warnings.push('Too many patterns used, consider simplification');
    }
    
    // 检查抽象层次是否过深
    const abstractionDepth = this.calculateAbstractionDepth(code);
    if (abstractionDepth > 3) {
      warnings.push('Abstraction too deep, consider flattening');
    }
    
    return warnings;
  }
}
```

### 2. JavaScript特性与模式

```javascript
// 难点3：动态语言的特殊性
class JavaScriptSpecificPatterns {
  // 鸭子类型替代接口
  static duckTyping() {
    function process(obj) {
      if (typeof obj.quack === 'function' && typeof obj.swim === 'function') {
        obj.quack();
        obj.swim();
      } else {
        throw new Error('Object does not behave like a duck');
      }
    }
    
    const duck = {
      quack: () => console.log('Quack!'),
      swim: () => console.log('Swimming!')
    };
    
    process(duck);
  }
  
  // 原型链替代继承
  static prototypeInheritance() {
    function Animal(name) {
      this.name = name;
    }
    
    Animal.prototype.speak = function() {
      console.log(`${this.name} makes a sound`);
    };
    
    function Dog(name, breed) {
      Animal.call(this, name);
      this.breed = breed;
    }
    
    Dog.prototype = Object.create(Animal.prototype);
    Dog.prototype.constructor = Dog;
    
    Dog.prototype.speak = function() {
      console.log(`${this.name} barks`);
    };
    
    const dog = new Dog('Rex', 'Golden Retriever');
    dog.speak();
  }
  
  // 函数式编程模式
  static functionalPatterns() {
    // 高阶函数
    const withLogging = (fn) => {
      return (...args) => {
        console.log(`Calling ${fn.name} with`, args);
        const result = fn(...args);
        console.log(`${fn.name} returned`, result);
        return result;
      };
    };
    
    const add = (a, b) => a + b;
    const loggedAdd = withLogging(add);
    
    // 函数组合
    const compose = (...fns) => (value) => 
      fns.reduceRight((acc, fn) => fn(acc), value);
    
    const addOne = x => x + 1;
    const double = x => x * 2;
    const addOneAndDouble = compose(double, addOne);
    
    console.log(addOneAndDouble(5)); // 12
  }
}
```

### 3. 测试设计模式

```javascript
// 难点4：模式测试
class PatternTesting {
  // 测试单例模式
  static testSingleton(SingletonClass) {
    const instance1 = new SingletonClass();
    const instance2 = new SingletonClass();
    
    console.assert(instance1 === instance2, 'Singleton should return same instance');
    console.log('✓ Singleton pattern test passed');
  }
  
  // 测试观察者模式
  static testObserver(SubjectClass, ObserverClass) {
    const subject = new SubjectClass();
    const observer = new ObserverClass();
    let notified = false;
    
    observer.update = () => { notified = true; };
    subject.addObserver(observer);
    subject.notifyObservers();
    
    console.assert(notified, 'Observer should be notified');
    console.log('✓ Observer pattern test passed');
  }
  
  // 测试策略模式
  static testStrategy(ContextClass, StrategyClass) {
    const context = new ContextClass();
    const strategy = new StrategyClass();
    
    context.setStrategy(strategy);
    const result = context.executeStrategy([3, 1, 4, 1, 5]);
    
    console.assert(Array.isArray(result), 'Strategy should return array');
    console.log('✓ Strategy pattern test passed');
  }
}
```

---

## 🛠️ 实战案例

### 1. 前端框架中的设计模式

```javascript
// React中的模式
class ReactPatterns {
  // 高阶组件模式 (装饰器模式)
  static withLogging(WrappedComponent) {
    return function WithLoggingComponent(props) {
      console.log('Rendering:', WrappedComponent.name);
      return <WrappedComponent {...props} />;
    };
  }
  
  // Render Props模式
  static DataProvider({ render, data }) {
    return render(data);
  }
  
  // 使用
  // <DataProvider data={userData} render={data => <UserList users={data} />} />
  
  // Context模式 (单例模式)
  static ThemeContext = React.createContext({
    theme: 'light',
    toggleTheme: () => {}
  });
}

// Vue中的模式
class VuePatterns {
  // 插件模式 (单例 + 策略)
  static createPlugin(options = {}) {
    return {
      install(Vue, globalOptions = {}) {
        const mergedOptions = { ...options, ...globalOptions };
        
        Vue.prototype.$plugin = {
          method1: () => mergedOptions.option1,
          method2: () => mergedOptions.option2
        };
      }
    };
  }
  
  // Mixin模式 (多重继承)
  static validationMixin = {
    data() {
      return {
        errors: {}
      };
    },
    
    methods: {
      validate() {
        // 验证逻辑
        return Object.keys(this.errors).length === 0;
      }
    }
  };
}
```

### 2. 状态管理中的设计模式

```javascript
// Redux中的模式
class ReduxPatterns {
  // 单例模式：Store
  static createStore(reducer, initialState) {
    let state = initialState;
    let listeners = [];
    
    return {
      getState: () => state,
      dispatch: (action) => {
        state = reducer(state, action);
        listeners.forEach(listener => listener());
      },
      subscribe: (listener) => {
        listeners.push(listener);
        return () => {
          listeners = listeners.filter(l => l !== listener);
        };
      }
    };
  }
  
  // 观察者模式：订阅机制
  static createObservableStore(store) {
    return {
      ...store,
      subscribe: (selector, callback) => {
        let currentState = selector(store.getState());
        
        const listener = () => {
          const newState = selector(store.getState());
          if (newState !== currentState) {
            currentState = newState;
            callback(newState);
          }
        };
        
        return store.subscribe(listener);
      }
    };
  }
}

// Vuex中的模式
class VuexPatterns {
  // 模块模式
  static createModule(namespaced = false) {
    return {
      namespaced,
      state: () => ({}),
      mutations: {},
      actions: {},
      getters: {}
    };
  }
  
  // 工厂模式：Action创建器
  static createAction(type, payloadCreator) {
    return (context, payload) => {
      const actionPayload = payloadCreator ? payloadCreator(payload) : payload;
      context.commit(type, actionPayload);
    };
  }
}
```

### 3. 实际项目应用

```javascript
// 电商系统中的模式组合
class ECommerceSystem {
  constructor() {
    // 单例模式：购物车
    this.cart = ShoppingCart.getInstance();
    
    // 工厂模式：产品创建
    this.productFactory = new ProductFactory();
    
    // 观察者模式：库存通知
    this.inventoryNotifier = new InventoryNotifier();
    
    // 策略模式：支付方式
    this.paymentStrategies = new Map();
    this.setupPaymentStrategies();
    
    // 命令模式：订单处理
    this.orderProcessor = new OrderProcessor();
  }
  
  setupPaymentStrategies() {
    this.paymentStrategies.set('credit', new CreditCardStrategy());
    this.paymentStrategies.set('paypal', new PayPalStrategy());
    this.paymentStrategies.set('bitcoin', new BitcoinStrategy());
  }
  
  processOrder(orderData) {
    // 创建产品
    const products = orderData.items.map(item => 
      this.productFactory.createProduct(item.type, item.options)
    );
    
    // 添加到购物车
    products.forEach(product => this.cart.addItem(product));
    
    // 创建订单命令
    const orderCommand = new CreateOrderCommand(
      this.cart.getItems(),
      this.paymentStrategies.get(orderData.paymentMethod)
    );
    
    // 执行命令
    return this.orderProcessor.execute(orderCommand);
  }
}

// 使用示例
const ecommerce = new ECommerceSystem();
const orderResult = ecommerce.processOrder({
  items: [
    { type: 'book', options: { title: 'JavaScript Patterns', price: 49.99 } },
    { type: 'electronics', options: { name: 'Laptop', price: 999.99 } }
  ],
  paymentMethod: 'credit'
});
```

---

## 📝 总结

JavaScript设计模式是解决特定问题的可复用解决方案，掌握这些模式对于编写高质量、可维护的代码至关重要。

### 🎯 核心要点

1. **理解模式本质**: 每个模式都有特定的适用场景和解决的问题
2. **灵活应用**: 不要生搬硬套，根据实际需求选择合适的模式
3. **JavaScript特性**: 充分利用JavaScript的动态特性实现模式
4. **性能考虑**: 在使用模式时要注意性能影响
5. **测试验证**: 确保模式实现的正确性

### 🚀 学习建议

1. **循序渐进**: 从简单模式开始，逐步学习复杂模式
2. **实践为主**: 通过实际项目加深理解
3. **源码学习**: 研究优秀框架中的模式应用
4. **总结反思**: 定期总结使用模式的经验和教训
5. **持续学习**: 关注JavaScript新特性对模式实现的影响

通过系统学习和实践这些设计模式，你将能够编写更加优雅、可维护、可扩展的JavaScript代码！🎉