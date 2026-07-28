# TypeScript 重难点知识总结

---

## 目录

1. [类型系统核心概念](#1-类型系统核心概念)
2. [高级类型：交叉、联合、字面量](#2-高级类型交叉联合字面量)
3. [类型守卫与窄化](#3-类型守卫与窄化)
4. [泛型深度解析](#4-泛型深度解析)
5. [条件类型与 infer](#5-条件类型与-infer)
6. [映射类型与键重映射](#6-映射类型与键重映射)
7. [模板字面量类型](#7-模板字面量类型)
8. [装饰器](#8-装饰器)
9. [声明文件与 .d.ts](#9-声明文件与-dts)
10. [TypeScript 中的协变与逆变](#10-typescript-中的协变与逆变)
11. [工具类型源码解析与手写](#11-工具类型源码解析与手写)
12. [类型体操实战](#12-类型体操实战)
13. [配置与编译原理](#13-配置与编译原理)
14. [常见陷阱与避坑](#14-常见陷阱与避坑)

---

## 1. 类型系统核心概念

### 结构化类型系统（Structural Typing）

TypeScript 采用**结构化类型**（鸭式辨型），而非标称类型（Java/C# 的名义类型）。

```typescript
// TypeScript 只看结构，不看名字
interface UserA { name: string; age: number }
interface UserB { name: string; age: number }

const a: UserA = { name: '张三', age: 25 }
const b: UserB = a // ✅ 结构相同，可以赋值

// 即使有额外属性也兼容（多余属性在字面量赋值时才报错）
interface Point2D { x: number; y: number }
interface Point3D { x: number; y: number; z: number }

const p3: Point3D = { x: 1, y: 2, z: 3 }
const p2: Point2D = p3 // ✅ Point3D 可以赋值给 Point2D（子集关系）

// ⚠️ 但字面量直接赋值时有额外属性检查
// const p2: Point2D = { x: 1, y: 2, z: 3 } // ❌ 对象字面量只能指定已知属性
```

### 类型兼容规则

```
核心原则：子集可以赋值给超集（多余属性兼容，缺少属性不兼容）

A → B 可赋值，当 A 的结构是 B 的超集（A 至少拥有 B 的所有属性）

函数兼容性：
  - 参数数量：少参数可以赋值给多参数（反直觉！）
  - 返回值：子类型返回值可以赋值给父类型返回值
  - 参数类型：函数参数是逆变（默认），返回值是协变
```

### any vs unknown vs never

```typescript
// any：放弃所有类型检查，可以赋给任何类型，任何类型也可以赋给它
let a: any = 'hello'
a = 123           // ✅
a.foo()           // ✅ 编译通过，运行时可能报错
const b: string = a // ✅ any 可以赋给任何类型（危险！）

// unknown：安全的 any，可以接收任何值，但使用前必须窄化
let u: unknown = 'hello'
u = 123           // ✅ 可以接收任何值
// u.foo()        // ❌ 不能直接使用
// const c: string = u // ❌ 不能赋给其他类型

if (typeof u === 'string') {
  u.toUpperCase()  // ✅ 窄化后可以使用
}

// never：不可能存在的类型，永远无法到达
type Never = string & number  // never，字符串和数字没有交集
function throwError(msg: string): never { throw new Error(msg) }
function infiniteLoop(): never { while (true) {} }

// never 是所有类型的子类型，可以赋值给任何类型
const x: string = undefined as never // ✅（但不要这样写）
```

---

## 2. 高级类型：交叉、联合、字面量

### 交叉类型（&）

```typescript
// 将多个类型合并为一个——类似继承
interface HasId { id: number }
interface HasName { name: string }
interface HasAge { age: number }

type User = HasId & HasName & HasAge
// User = { id: number; name: string; age: number }

// ⚠️ 交叉冲突：同属性不同类型 → never
type Conflict = { value: string } & { value: number }
// value 的类型是 string & number = never

// 实际应用：合并配置
type DefaultConfig = { host: string; port: number }
type UserConfig = { port?: number; debug?: boolean }
type FinalConfig = DefaultConfig & Required<UserConfig>
```

### 联合类型（|）

```typescript
// 取值可以是多种类型之一
type Status = 'loading' | 'success' | 'error'
type InputValue = string | number | null

// 可辨识联合（Discriminated Union）—— 非常重要的模式
interface LoadingState { status: 'loading' }
interface SuccessState { status: 'success'; data: string[] }
interface ErrorState   { status: 'error'; error: string }

type AppState = LoadingState | SuccessState | ErrorState

function render(state: AppState) {
  switch (state.status) {
    case 'loading': return '加载中...'
    case 'success': return state.data.join(', ')  // TS 知道这里有 data
    case 'error':   return state.error            // TS 知道这里有 error
  }
}
```

### 字面量类型

```typescript
// 字符串字面量
type Direction = 'left' | 'right' | 'up' | 'down'
let dir: Direction = 'left'  // ✅
// dir = 'center'             // ❌

// 数字字面量
type Fibonacci = 1 | 1 | 2 | 3 | 5 | 8
type HTTPStatus = 200 | 301 | 404 | 500

// 布尔字面量
type Truthy = true

// 模板字面量类型（TS 4.1+）
type EventName = 'click' | 'focus' | 'blur'
type EventHandler = `on${Capitalize<EventName>}`
// "onClick" | "onFocus" | "onBlur"

type CSSProperty = `margin-${'top' | 'right' | 'bottom' | 'left'}`
// "margin-top" | "margin-right" | "margin-bottom" | "margin-left"

// as const 断言——将值类型收窄为字面量
const config = { host: 'localhost', port: 3000 } as const
// 类型: { readonly host: "localhost"; readonly port: 3000 }

const roles = ['admin', 'editor', 'viewer'] as const
// 类型: readonly ["admin", "editor", "viewer"]
type Role = typeof roles[number]  // "admin" | "editor" | "viewer"
```

---

## 3. 类型守卫与窄化

### typeof 窄化

```typescript
function pad(value: string | number, length: number): string {
  if (typeof value === 'number') {
    // 这里 value 被窄化为 number
    return value.toFixed(length)
  }
  // 这里 value 被窄化为 string
  return value.padStart(length, '0')
}
```

### instanceof 窄化

```typescript
function formatError(err: Error | string): string {
  if (err instanceof Error) {
    return err.message // Error 类型
  }
  return err.toUpperCase() // string 类型
}
```

### in 操作符窄化

```typescript
interface Fish { swim: () => void }
interface Bird { fly: () => void }

function move(animal: Fish | Bird) {
  if ('swim' in animal) {
    animal.swim() // Fish
  } else {
    animal.fly()  // Bird
  }
}
```

### 可辨识联合窄化

```typescript
interface Circle   { kind: 'circle';   radius: number }
interface Rectangle { kind: 'rectangle'; width: number; height: number }
interface Triangle  { kind: 'triangle';  base: number; height: number }

type Shape = Circle | Rectangle | Triangle

function getArea(shape: Shape): number {
  switch (shape.kind) {
    case 'circle':    return Math.PI * shape.radius ** 2
    case 'rectangle': return shape.width * shape.height
    case 'triangle':  return 0.5 * shape.base * shape.height
  }
  // ✅ TypeScript 知道所有分支都已覆盖，不需要 default
}

// 穷尽性检查——确保所有分支都被处理
function assertNever(x: never): never {
  throw new Error('Unexpected value: ' + x)
}

function processShape(shape: Shape) {
  switch (shape.kind) {
    case 'circle':   return /* ... */
    case 'rectangle': return /* ... */
    // 如果漏掉 triangle，default 分支会报错
    default: return assertNever(shape) // shape 如果不是 never 就报错
  }
}
```

### 自定义类型守卫（is）

```typescript
// 自定义类型谓词
interface ApiSuccess<T> { code: 200; data: T }
interface ApiError { code: number; error: string }
type ApiResponse<T> = ApiSuccess<T> | ApiError

function isSuccess<T>(res: ApiResponse<T>): res is ApiSuccess<T> {
  return res.code === 200
}

function handleResponse(res: ApiResponse<User>) {
  if (isSuccess(res)) {
    console.log(res.data.name)  // ✅ TS 知道 res 是 ApiSuccess
  } else {
    console.log(res.error)     // ✅ TS 知道 res 是 ApiError
  }
}

// 断言函数守卫（asserts）
function assertIsString(value: unknown): asserts value is string {
  if (typeof value !== 'string') {
    throw new TypeError('Expected string')
  }
}

function process(value: unknown) {
  assertIsString(value)
  console.log(value.toUpperCase()) // ✅ value 被窄化为 string
}
```

### satisfies 操作符（TS 4.9+）

```typescript
// satisfies：验证类型是否匹配，但不拓宽类型
const palette = {
  red:   [255, 0, 0],
  green: [0, 255, 0],
  blue:  [0, 0, 255],
} satisfies Record<string, [number, number, number]>

// ✅ 类型仍然是 { red: number[]; green: number[]; blue: number[] }
// 不是 Record<string, [number, number, number]>
palette.red.map(c => c)      // ✅ 可以用数组方法
palette.red.push(100)        // ✅ 可以 push

// 对比：用类型注解会拓宽类型
const palette2: Record<string, [number, number, number]> = {
  red: [255, 0, 0],
  green: [0, 255, 0],
  blue: [0, 0, 255],
}
palette2.red.map(c => c)    // ✅
// palette2.red.push(100)   // ❌ 类型是 readonly tuple，不能 push
```

---

## 4. 泛型深度解析

### 泛型基础

```typescript
// 泛型函数
function identity<T>(value: T): T {
  return value
}

identity<string>('hello')  // 显式指定 T
identity(42)               // T 自动推断为 number

// 泛型接口
interface ApiResponse<T = any> {
  code: number
  data: T
  message: string
}

type UserResponse = ApiResponse<User>     // T = User
type ListResponse = ApiResponse<User[]>  // T = User[]
type DefaultResponse = ApiResponse       // T = any（默认值）

// 泛型类
class DataStore<T> {
  private items: T[] = []

  add(item: T) { this.items.push(item) }
  get(index: number): T | undefined { return this.items[index] }
  getAll(): T[] { return [...this.items] }
}

const store = new DataStore<string>()
store.add('hello')
```

### 泛型约束（extends）

```typescript
// 约束 T 必须有 length 属性
interface HasLength { length: number }

function logLength<T extends HasLength>(value: T): T {
  console.log(value.length) // ✅
  return value
}

logLength('hello')     // ✅ string 有 length
logLength([1, 2, 3])   // ✅ array 有 length
// logLength(123)       // ❌ number 没有 length

// 约束 T 为对象类型
function getProperty<T extends object, K extends keyof T>(obj: T, key: K) {
  return obj[key]
}
const user = { name: '张三', age: 25 }
getProperty(user, 'name')  // ✅
// getProperty(user, 'job') // ❌ 'job' 不在 keyof T 中

// 多重约束
interface HasId { id: number }
interface HasName { name: string }
type Entity = HasId & HasName

function merge<T extends HasId, U extends HasName>(a: T, b: U): T & U {
  return { ...a, ...b }
}
```

### 泛型与 keyof

```typescript
// 安全的对象访问器
function get<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}

const config = { host: 'localhost', port: 3000, debug: false }

get(config, 'host')  // 类型: string
get(config, 'port')  // 类型: number
// get(config, 'xxx') // ❌

// 类型安全的 Object.entries
function typedEntries<T extends object>(obj: T): [keyof T, T[keyof T]][] {
  return Object.entries(obj) as [keyof T, T[keyof T]][]
}
```

### 泛型默认值

```typescript
interface PaginatedResponse<T, Meta = { total: number; page: number }> {
  data: T[]
  meta: Meta
}

type UserList = PaginatedResponse<User>               // Meta 使用默认值
type ArticleList = PaginatedResponse<Article, { total: number; page: number; tag: string }>
```

### 泛型中的条件类型

```typescript
// 根据输入类型决定返回类型
type ReturnTypeOf<T> = T extends (...args: any[]) => infer R ? R : never

// 将数组类型转为元素类型
type Flatten<T> = T extends Array<infer U> ? U : T
type Num = Flatten<number[]>    // number
type Str = Flatten<string>      // string

// 判断是否为 Promise
type UnwrapPromise<T> = T extends Promise<infer U> ? U : T
type A = UnwrapPromise<Promise<string>>  // string
type B = UnwrapPromise<number>            // number

// 将数组类型转为元素类型
type Flatten<T> = T extends Array<infer U> ? U : T
type Num = Flatten<number[]>    // number
type Str = Flatten<string>      // string

// 判断是否为 Promise
type UnwrapPromise<T> = T extends Promise<infer U> ? U : T
type A = UnwrapPromise<Promise<string>>  // string
type B = UnwrapPromise<number>            // number
```

---

## 5. 条件类型与 infer

### 条件类型基础

```typescript
// 语法：T extends U ? X : Y
type IsString<T> = T extends string ? true : false
type A = IsString<'hello'>  // true
type B = IsString<42>        // false

// 分布式条件类型（关键！）
type ToArray<T> = T extends any ? T[] : never
type Result = ToArray<string | number>  // string[] | number[]（分布式展开）

// ⚠️ 分布式条件只对裸类型参数生效
type ToArray2<T> = [T] extends [any] ? T[] : never
type Result2 = ToArray2<string | number> // (string | number)[]（不分布式）
```

### infer 关键字

```typescript
// infer：在条件类型中"推断"一个类型变量

// 1. 提取函数返回值
type MyReturnType<T> = T extends (...args: any[]) => infer R ? R : never
type R1 = MyReturnType<() => string>           // string
type R2 = MyReturnType<(x: number) => boolean>  // boolean

// 2. 提取函数参数
type MyParameters<T> = T extends (...args: infer P) => any ? P : never
type P1 = MyParameters<(a: string, b: number) => void>  // [string, number]

// 3. 提取 Promise 内部类型
type Unpacked<T> = T extends Promise<infer U> ? U : T
type U1 = Unpacked<Promise<string>>  // string
type U2 = Unpacked<number>           // number

// 4. 提取数组元素类型
type ElementOf<T> = T extends (infer E)[] ? E : never
type E1 = ElementOf<string[]>  // string

// 5. 提取构造函数的实例类型
type InstanceOf<T> = T extends new (...args: any[]) => infer I ? I : never
class Person { name = '张三' }
type PersonInstance = InstanceOf<typeof Person>  // Person

// 6. 多个 infer
type FirstAndLast<T extends any[]> = T extends [infer First, ...any[], infer Last]
  ? { first: First; last: Last }
  : never
type FL = FirstAndLast<[1, 2, 3, 4]>  // { first: 1; last: 4 }

// 7. 递归解包 Promise
type DeepUnwrap<T> = T extends Promise<infer U>
  ? DeepUnwrap<U>
  : T

type Deep = DeepUnwrap<Promise<Promise<Promise<number>>>>
// number
```

### infer 约束（TS 4.7+）

```typescript
// 约束 infer 推断的类型
type FirstIfString<T> = T extends [infer S extends string, ...unknown[]]
  ? S
  : never

type A = FirstIfString<['hello', number]>  // "hello"
type B = FirstIfString<[42, string]>       // never（42 不 extends string）
```

---

## 6. 映射类型与键重映射

### 基础映射类型

```typescript
// 将 T 的所有属性变为只读
type MyReadonly<T> = {
  readonly [K in keyof T]: T[K]
}

// 将 T 的所有属性变为可选
type MyPartial<T> = {
  [K in keyof T]?: T[K]
}

// 将 T 的所有属性变为必选
type MyRequired<T> = {
  [K in keyof T]-?: T[K]
}

// 将 T 的所有属性值变为 string
type Stringify<T> = {
  [K in keyof T]: string
}
```

### 键重映射（TS 4.1+）

```typescript
// 语法：[K in keyof T as NewKey]: T[K]

// 1. 移除特定属性（实现 Omit）
type MyOmit<T, K extends keyof T> = {
  [P in keyof T as P extends K ? never : P]: T[P]
}

type User = { id: number; name: string; password: string }
type SafeUser = MyOmit<User, 'password'>  // { id: number; name: string }

// 2. 重命名属性
type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K]
}

interface Person { name: string; age: number }
type PersonGetters = Getters<Person>
// { getName: () => string; getAge: () => number }

// 3. 过滤属性
type OnlyStringKeys<T> = {
  [K in keyof T as K extends string ? K : never]: T[K]
}

// 4. 将属性名变为大写
type UppercaseKeys<T> = {
  [K in keyof T as Uppercase<string & K>]: T[K]
}

type LowerConfig = { host: string; port: number }
type UpperConfig = UppercaseKeys<LowerConfig>
// { HOST: string; PORT: number }
```

### 映射类型修饰符

```typescript
interface Mutable { a: string; b: number }

// +readonly / -readonly
type ReadonlyVersion = { +readonly [K in keyof Mutable]: Mutable[K] }  // 添加 readonly
type MutableAgain   = { -readonly [K in keyof ReadonlyVersion]: ReadonlyVersion[K] }  // 移除 readonly

// +? / -?
type Optional = { [K in keyof Mutable]+?: Mutable[K] }   // 添加可选
type RequiredAgain = { [K in keyof Optional]-?: Optional[K] }  // 移除可选
```

---

## 7. 模板字面量类型

### 基础用法

```typescript
// 字符串拼接
type World = 'world'
type Greeting = `hello ${World}`  // "hello world"

// 与联合类型组合——自动展开
type Color = 'red' | 'blue' | 'green'
type Size = 'sm' | 'md' | 'lg'
type ButtonClass = `btn-${Size}-${Color}`
// "btn-sm-red" | "btn-sm-blue" | "btn-sm-green" | "btn-md-red" | ... (共9种)

// CSS 属性
type CSSDirection = 'top' | 'right' | 'bottom' | 'left'
type CSSMargin = `margin-${CSSDirection}`   // "margin-top" | "margin-right" | ...
type CSSPadding = `padding-${CSSDirection}`
```

### 内置字符串工具类型

```typescript
type A = Uppercase<'hello'>      // "HELLO"
type B = Lowercase<'HELLO'>      // "hello"
type C = Capitalize<'hello'>     // "Hello"
type D = Uncapitalize<'Hello'>   // "hello"
```

### 实际应用

```typescript
// 1. 事件处理器类型
type EventName = 'click' | 'focus' | 'blur' | 'change'
type EventHandler = `on${Capitalize<EventName>}`
// "onClick" | "onFocus" | "onBlur" | "onChange"

// 2. CSS 变量
type CSSVar = `--${string}`
const vars: Record<CSSVar, string> = {
  '--primary-color': '#667eea',
  '--border-radius': '8px',
}

// 3. API 路由类型
type Method = 'GET' | 'POST' | 'PUT' | 'DELETE'
type ApiPath = `/api/${string}`
type Route = `${Method} ${ApiPath}`

// 4. 类型安全的事件系统
type EventMap = {
  login: { userId: string }
  logout: undefined
  changeTheme: { theme: 'light' | 'dark' }
}

type EventKey = keyof EventMap

function on<K extends EventKey>(
  event: K,
  callback: (payload: EventMap[K]) => void
): void

on('login', (payload) => {
  console.log(payload.userId)  // ✅ payload 自动推断为 { userId: string }
})

on('logout', () => {})  // ✅ payload 为 undefined
```

---

## 8. 装饰器

### 类装饰器

```typescript
// TS 5.0+ 标准装饰器（stage 3）
function logged<T extends { new(...args: any[]): any }>(target: T, context: ClassDecoratorContext) {
  const name = context.name as string
  return class extends target {
    constructor(...args: any[]) {
      console.log(`[${name}] 构造参数:`, args)
      super(...args)
      console.log(`[${name}] 实例创建完成`)
    }
  }
}

@logged
class UserService {
  constructor(private name: string) {}
}

new UserService('张三')
// [UserService] 构造参数: ['张三']
// [UserService] 实例创建完成
```

### 方法装饰器

```typescript
// 装饰器工厂
function debounce(delay: number) {
  return <T extends (...args: any[]) => any>(
    target: T,
    context: ClassMethodDecoratorContext
  ) => {
    let timer: ReturnType<typeof setTimeout>
    return function (this: any, ...args: any[]) {
      clearTimeout(timer)
      timer = setTimeout(() => target.apply(this, args), delay)
    } as T
  }
}

class SearchBox {
  @debounce(300)
  handleInput(value: string) {
    console.log('搜索:', value)
  }
}
```

### 属性装饰器

```typescript
function required(target: undefined, context: ClassFieldDecoratorContext) {
  const name = context.name as string
  return function (this: any, value: undefined) {
    if (value === undefined || value === null) {
      throw new Error(`属性 ${name} 是必填的`)
    }
    return value
  }
}

class UserForm {
  @required
  name: string

  constructor(name: string) {
    this.name = name
  }
}
```

### 旧版装饰器（experimentalDecorators）

```typescript
// tsconfig.json: "experimentalDecorators": true

function Log(target: any, key: string, descriptor: PropertyDescriptor) {
  const original = descriptor.value
  descriptor.value = function (...args: any[]) {
    console.log(`调用 ${key}，参数:`, args)
    return original.apply(this, args)
  }
}

class Calculator {
  @Log
  add(a: number, b: number) { return a + b }
}
```

---

## 9. 声明文件与 .d.ts

### 全局声明

```typescript
// env.d.ts
declare const __APP_VERSION__: string
declare const __API_BASE_URL__: string
declare global {
  interface Window {
    myApp: {
      version: string
      init: () => void
    }
  }
}

// 使用
console.log(__APP_VERSION__)       // ✅
console.log(window.myApp.version)   // ✅
```

### 模块声明

```typescript
// 为没有类型的第三方模块写声明
declare module 'some-untyped-lib' {
  interface Options {
    timeout?: number
    retries?: number
  }
  export function init(options: Options): void
  export const version: string
  export default class Client {
    constructor(url: string)
    request(path: string): Promise<Response>
  }
}

// 为 CSS Modules 写声明
declare module '*.module.css' {
  const classes: { readonly [key: string]: string }
  export default classes
}

// 为图片资源写声明
declare module '*.png' {
  const src: string
  export default src
}

// 为 SVG 组件写声明
declare module '*.svg?component' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}
```

### 三斜线指令

```typescript
/// <reference path="./base.d.ts" />      // 引入其他声明文件
/// <reference types="vite/client" />     // 引入 @types 包的类型
/// <reference types="node" />            // 引入 Node.js 类型

// vite-env.d.ts（Vite 项目常用）
/// <reference types="vite/client" />
```

### 命名空间

```typescript
// 旧式模块组织方式（兼容 JS 旧代码）
namespace D3 {
  export interface Scale { /* ... */ }
  export function scaleLinear(): Scale { /* ... */ }
}

// 声明合并
function Router(path: string): void
namespace Router {
  export interface Options { /* ... */ }
  export function create(options: Options): void
}

Router.create  // ✅
Router('/home') // ✅
```

---

## 10. TypeScript 中的协变与逆变

### 核心概念

```
协变（Covariant）：子类型关系与泛型参数方向一致
  Dog extends Animal → Array<Dog> extends Array<Animal> ✅

逆变（Contravariant）：子类型关系与泛型参数方向相反
  Dog extends Animal → (arg: Animal) => void extends (arg: Dog) => void ✅

不变（Invariant）：既不协变也不逆变
```

### 函数参数的逆变

```typescript
// 函数参数在严格模式下是逆变（strictFunctionTypes）
interface Animal { name: string }
interface Dog extends Animal { breed: string }

// ⚠️ 函数参数是逆变的
type AnimalHandler = (animal: Animal) => void
type DogHandler = (dog: Dog) => void

// Dog → Animal 可以赋值给 Dog → Dog 吗？
let handler: DogHandler = (dog: Dog) => console.log(dog.breed)
let animalHandler: AnimalHandler = (animal: Animal) => console.log(animal.name)

// ❌ AnimalHandler 不能赋值给 DogHandler
// handler = animalHandler
// 因为 animalHandler 不知道 Dog 有 breed，可能只用到 name

// ✅ DogHandler 可以赋值给 AnimalHandler
// animalHandler = handler
// 因为 handler 能处理 Dog（Animal 的子类），自然能处理 Animal 的任何子类
```

### 实际意义

```typescript
// 为什么函数参数是逆变？—— 类型安全
interface Cat { meow(): void }
type AnimalFn = (animal: Animal & Cat) => void

// 如果允许协变（不安全）：
const sayName = (animal: Animal) => console.log(animal.name)
// const fn: AnimalFn = sayName  // 如果允许，调用 fn({ meow() {} }) 会缺少 name

// 实际应用：事件处理器
interface EventMap {
  click: MouseEvent
  keydown: KeyboardEvent
}

function on<K extends keyof EventMap>(
  event: K,
  handler: (e: EventMap[K]) => void
) {}

on('click', (e) => {
  // e 是 MouseEvent，有 clientX, clientY
  console.log(e.clientX)
})
```

### 返回值的协变

```typescript
// 返回值是协变的（子类型可以替换父类型）
class Animal { name = 'animal' }
class Dog extends Animal { breed = 'husky' }

type AnimalFactory = () => Animal
type DogFactory = () => Dog

const dogFactory: DogFactory = () => new Dog()
const animalFactory: AnimalFactory = dogFactory  // ✅ Dog 是 Animal 的子类型
```

---

## 11. 工具类型源码解析与手写

### 内置工具类型

```typescript
// ====== 属性修饰 ======

// Partial<T>：所有属性变可选
type MyPartial<T> = { [K in keyof T]?: T[K] }

// Required<T>：所有属性变必选
type MyRequired<T> = { [K in keyof T]-?: T[K] }

// Readonly<T>：所有属性变只读
type MyReadonly<T> = { readonly [K in keyof T]: T[K] }

// Pick<T, K>：选取部分属性
type MyPick<T, K extends keyof T> = { [P in K]: T[P] }

// Omit<T, K>：排除部分属性
type MyOmit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>

// Record<K, V>：构造键值对类型
type MyRecord<K extends keyof any, V> = { [P in K]: V }

// ====== 联合类型操作 ======

// Exclude<U, E>：从联合类型中排除
type MyExclude<U, E> = U extends E ? never : U
type A = Exclude<'a' | 'b' | 'c', 'a'>  // 'b' | 'c'

// Extract<U, E>：从联合类型中提取
type MyExtract<U, E> = U extends E ? U : never
type B = Extract<'a' | 'b' | 'c', 'a' | 'b'>  // 'a' | 'b'

// NonNullable<T>：排除 null/undefined
type MyNonNullable<T> = T & {}
type C = NonNullable<string | null | undefined>  // string

// ====== 函数类型 ======

// ReturnType<T>：获取函数返回值类型
type MyReturnType<T extends (...args: any) => any> =
  T extends (...args: any) => infer R ? R : any

// Parameters<T>：获取函数参数类型（元组）
type MyParameters<T extends (...args: any) => any> =
  T extends (...args: infer P) => any ? P : never

// ConstructorParameters<T>：获取构造函数参数类型
type MyConstructorParameters<T extends new (...args: any) => any> =
  T extends new (...args: infer P) => any ? P : never

// InstanceType<T>：获取构造函数实例类型
type MyInstanceType<T extends new (...args: any) => any> =
  T extends new (...args: any) => infer I ? I : any

// ====== 其他 ======

// Awaited<T>：递归解包 Promise（TS 4.5+）
type MyAwaited<T> = T extends Promise<infer U> ? MyAwaited<U> : T
type D = Awaited<Promise<Promise<string>>>  // string
```

### 实用自定义工具类型

```typescript
// 1. DeepPartial：深层可选
type DeepPartial<T> = T extends object
  ? { [K in keyof T]?: DeepPartial<T[K]> }
  : T

interface Config {
  db: { host: string; port: number }
  cache: { ttl: number }
}
type PartialConfig = DeepPartial<Config>
// { db?: { host?: string; port?: number }; cache?: { ttl?: number } }

// 2. DeepReadonly：深层只读
type DeepReadonly<T> = T extends object
  ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
  : T

// 3. MakeOptional：指定属性变可选
type MakeOptional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>

interface User { id: number; name: string; email: string; avatar: string }
type UserUpdate = MakeOptional<User, 'name' | 'email'>
// { id: number; avatar: string } & { name?: string; email?: string }

// 4. MakeRequired：指定属性变必选
type MakeRequired<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>

// 5. Mutable：移除所有 readonly
type Mutable<T> = { -readonly [K in keyof T]: T[K] }

// 6. ExtractStringKeys：提取字符串键
type StringKeys<T> = Extract<keyof T, string>

// 7. ValueOf：获取值类型联合
type ValueOf<T> = T[keyof T]
type ConfigValues = ValueOf<{ host: string; port: number }>  // string | number

// 8. Head / Tail：元组操作
type Head<T extends any[]> = T extends [infer H, ...any[]] ? H : never
type Tail<T extends any[]> = T extends [any, ...infer Rest] ? Rest : never
type H = Head<[1, 2, 3]>  // 1
type T = Tail<[1, 2, 3]>  // [2, 3]

// 9. Last：获取元组最后一个元素
type Last<T extends any[]> = T extends [...any[], infer L] ? L : never
type L = Last<[1, 2, 3]>  // 3

// 10. 构建精确类型（避免多余属性）
type Exact<T, S extends T> = S & Record<Exclude<keyof S, keyof T>, never>

function createConfig<T extends Config>(config: Exact<Config, T>) { /* ... */ }
// 如果传入多余属性会报错
```

---

## 12. 类型体操实战

### 实现 DeepReadonly

```typescript
type DeepReadonly<T> = T extends Function
  ? T
  : T extends object
    ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
    : T

// 测试
const obj: DeepReadonly<{ a: { b: { c: number } }; d: string[] }> = {
  a: { b: { c: 1 } },
  d: ['hello']
}
// obj.a.b.c = 2  // ❌ readonly
// obj.d.push('x') // ❌ readonly
```

### 实现 Chainable Options（链式调用）

```typescript
type Chainable<T = {}> = {
  option<K extends string, V>(key: K extends keyof T ? never : K, value: V): Chainable<T & { [P in K]: V }>
  get(): T
}

declare const config: Chainable

const result = config
  .option('host', 'localhost')
  .option('port', 3000)
  .option('debug', true)
  .get()

// result 类型: { host: string; port: number; debug: boolean }
```

### 实现 TupleToUnion

```typescript
type TupleToUnion<T extends readonly any[]> = T[number]

type T1 = TupleToUnion<[1, 2, 3]>        // 1 | 2 | 3
type T2 = TupleToUnion<['a', 'b']>       // 'a' | 'b'
type T3 = TupleToUnion<[string, number]>  // string | number
```

### 实现 OmitByType

```typescript
type OmitByType<T, U> = {
  [K in keyof T as T[K] extends U ? never : K]: T[K]
}

interface User {
  name: string
  age: number
  active: boolean
  score: number
}

type StringProps = OmitByType<User, number>
// { name: string; active: boolean }

type NumberProps = OmitByType<User, string | boolean>
// { age: number; score: number }
```

### 实现 DeepMerge

```typescript
type DeepMerge<A, B> = {
  [K in keyof A | keyof B]: K extends keyof B
    ? B[K] extends object
      ? K extends keyof A
        ? A[K] extends object
          ? DeepMerge<A[K], B[K]>
          : B[K]
        : B[K]
      : B[K]
    : K extends keyof A
      ? A[K]
      : never
}

type Merged = DeepMerge<
  { a: { x: number; y: number }; b: string },
  { a: { y: string; z: boolean }; c: number }
>
// { a: { x: number; y: string; z: boolean }; b: string; c: number }
```

### 实现 Flip

```typescript
type Flip<T extends Record<PropertyKey, PropertyKey>> = {
  [K in keyof T as T[K] extends PropertyKey ? T[K] : never]: K
}

type Flipped = Flip<{ a: 'x'; b: 'y'; c: 'z' }>
// { x: 'a'; y: 'b'; z: 'c' }
```

---

## 13. 配置与编译原理

### tsconfig.json 核心配置

```json
{
  "compilerOptions": {
    // 基础
    "target": "ES2022",              // 编译目标 ES 版本
    "module": "ESNext",              // 模块系统
    "moduleResolution": "bundler",   // 模块解析策略
    "lib": ["ES2022", "DOM"],        // 类型库

    // 严格模式（强烈推荐全开）
    "strict": true,                  // 开启所有严格检查
    // 等价于以下全部开启：
    // "noImplicitAny": true,        // 禁止隐式 any
    // "strictNullChecks": true,     // 严格的 null 检查
    // "strictFunctionTypes": true,  // 严格函数类型（逆变）
    // "strictBindCallApply": true,  // 严格 bind/call/apply
    // "strictPropertyInitialization": true, // 类属性必须初始化
    // "noImplicitThis": true,       // 禁止隐式 this
    // "alwaysStrict": true,         // 输出 "use strict"

    // 模块解析
    "esModuleInterop": true,         // 允许 default import 兼容
    "allowSyntheticDefaultImports": true,
    "resolveJsonModule": true,       // 允许导入 JSON
    "isolatedModules": true,         // 每个文件作为独立模块（Vite 需要）

    // 路径
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]              // 路径别名
    },

    // 输出
    "declaration": true,             // 生成 .d.ts
    "declarationMap": true,           // 生成声明映射
    "sourceMap": true,               // 生成 source map
    "outDir": "./dist",
    "rootDir": "./src",

    // JSX
    "jsx": "react-jsx",             // React 17+
    // "jsx": "preserve",            // Vite/Vue 项目

    // 其他
    "skipLibCheck": true,            // 跳过 .d.ts 检查（加速编译）
    "forceConsistentCasingInFileNames": true,
    "noUnusedLocals": true,          // 报告未使用的局部变量
    "noUnusedParameters": true       // 报告未使用的参数
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist"]
}
```

### 编译流程

```
源码 (.ts/.tsx)
    │
    ▼
┌─────────────────────┐
│  Scanner 扫描器      │  → 生成 Token 流
└─────────────────────┘
    │
    ▼
┌─────────────────────┐
│  Parser 解析器       │  → 生成 AST
└─────────────────────┘
    │
    ▼
┌─────────────────────┐
│  Binder 绑定器       │  → 生成 Symbol 表，关联声明
└─────────────────────┘
    │
    ▼
┌─────────────────────┐
│  Checker 检查器      │  → 类型检查（核心！）
└─────────────────────┘
    │
    ▼
┌─────────────────────┐
│  Emitter 发射器      │  → 输出 .js + .d.ts + .map
└─────────────────────┘
```

### 声明文件生成（.d.ts）

```typescript
// 源码：utils.ts
export function greet(name: string): string {
  return `Hello, ${name}!`
}

export interface User {
  id: number
  name: string
}

// 生成的 .d.ts（只包含类型声明，不包含实现）
export declare function greet(name: string): string
export interface User {
  id: number
  name: string
}
```

---

## 14. 常见陷阱与避坑

### 1. enum vs const enum vs union

```typescript
// ❌ enum：运行时代码（会增加 bundle 大小）
enum Direction { Up, Down, Left, Right }
// 编译后：var Direction; (function(Direction) { ... })(Direction || (Direction = {}));

// ✅ const enum：编译时内联（推荐）
const enum Direction2 { Up, Down, Left, Right }
let dir = Direction2.Up  // 编译后：let dir = 0 /* Up */

// ⚠️ const enum 在 isolatedModules 模式下不能用
// 因为每个文件单独编译时无法内联其他文件的 const enum

// ✅ 最佳实践：用字面量联合类型替代 enum
type Direction3 = 'up' | 'down' | 'left' | 'right'
```

### 2. 类型断言 vs 类型守卫

```typescript
// ❌ as 断言：不安全，绕过类型检查
const value: any = 'hello'
const len: number = (value as string).length  // 编译通过

// ✅ 类型守卫：安全
if (typeof value === 'string') {
  const len = value.length  // 安全窄化
}

// ❌ 非空断言 !：运行时可能为 null
const el = document.getElementById('app')!
el.innerHTML = 'hello'  // 编译通过，但 el 可能为 null

// ✅ 可选链 + 空值合并
document.getElementById('app')?.classList.add('active')
const width = el?.offsetWidth ?? 0
```

### 3. any 的传染性

```typescript
// any 会"污染"所有接触到的类型
function parseJSON(str: string): any {  // ❌ 返回 any
  return JSON.parse(str)
}

const data = parseJSON('{"name":"张三"}')
const upper = data.name.toUpperCase()  // ✅ 编译通过（但运行时可能报错）
const len = data.foo.bar.baz         // ✅ 编译通过（链式污染）

// ✅ 使用 unknown
function parseJSONSafe(str: string): unknown {
  return JSON.parse(str)
}

const data2 = parseJSONSafe('{"name":"张三"}')
// data2.name  // ❌ unknown 不能直接访问属性

if (typeof data2 === 'object' && data2 !== null && 'name' in data2) {
  // 还需要更多窄化...
}
```

### 4. 对象字面量的额外属性检查

```typescript
interface User { name: string; age: number }

// ❌ 直接赋值字面量会触发额外属性检查
// const user: User = { name: '张三', age: 25, email: 'a@b.com' }

// ✅ 方式1：先赋值给变量（绕过检查）
const obj = { name: '张三', age: 25, email: 'a@b.com' }
const user: User = obj  // ✅ 通过

// ✅ 方式2：用类型断言（不推荐，失去检查意义）
const user2 = { name: '张三', age: 25, email: 'a@b.com' } as User

// ✅ 方式3：修改接口添加索引签名
interface UserFlexible { name: string; age: number; [key: string]: unknown }
```

### 5. 循环引用类型

```typescript
// ✅ 接口支持循环引用
interface TreeNode {
  value: number
  left: TreeNode | null
  right: TreeNode | null
}

// ✅ 类型别名也支持（TS 3.x+）
type LinkedList<T> = {
  value: T
  next: LinkedList<T> | null
}

// ⚠️ 泛型中的循环引用需要谨慎
type JSONValue =
  | string
  | number
  | boolean
  | null
  | JSONValue[]
  | { [key: string]: JSONValue }
```

### 6. class 中 this 的问题

```typescript
class Timer {
  seconds = 0

  // ❌ 回调中 this 丢失
  start1() {
    setInterval(function () {
      this.seconds++ // this 不是 Timer 实例
    }, 1000)
  }

  // ✅ 箭头函数绑定 this
  start2() {
    setInterval(() => {
      this.seconds++ // ✅ 箭头函数的 this 指向类实例
    }, 1000)
  }

  // ✅ 类字段箭头函数（推荐）
  start3 = () => {
    setInterval(() => {
      this.seconds++
    }, 1000)
  }
}
```

### 7. 函数重载的顺序

```typescript
// ⚠️ 重载签名顺序很重要：从最具体到最宽泛

// ❌ 错误顺序：宽泛的签名在前面会遮盖后面的
function parse(value: string): any      // 太宽泛，会先匹配
function parse(value: 'true'): boolean   // 永远不会匹配
function parse(value: string): any { return JSON.parse(value) }

// ✅ 正确顺序：具体 → 宽泛
function parse(value: 'true'): boolean
function parse(value: 'false'): boolean
function parse(value: string): any
function parse(value: string): any { return JSON.parse(value) }
```

### 8. type vs interface 选择

```
┌─────────────────┬──────────────┬──────────────┐
│   特性          │   type       │   interface   │
├─────────────────┼──────────────┼──────────────┤
│ 基础类型别名    │ ✅           │ ❌            │
│ 联合/交叉类型   │ ✅           │ ❌            │
│ 映射类型       │ ✅           │ ❌            │
│ 条件类型       │ ✅           │ ❌            │
│ 声明合并       │ ❌           │ ✅            │
│ extends 继承   │ 交叉 & 继承  │ extends 继承   │
│ 错误提示可读性 │ 较差         │ 更好          │
│ 计算属性       │ ✅           │ ❌            │
└─────────────────┴──────────────┴──────────────┘

推荐：
- 定义对象形状 → interface（更好的错误提示、声明合并）
- 联合/交叉/映射/条件类型 → type
- React Props → interface
- 工具类型 → type
```

---

> **总结**：TypeScript 的重难点集中在**类型系统核心**（结构化类型、兼容规则）、**泛型与条件类型**（约束、infer、分布式条件）、**映射类型与模板字面量**（键重映射、字符串操作）、**类型守卫与窄化**（可辨识联合、自定义守卫）、**协变逆变**、**类型体操**六大板块。掌握这些后，可以编写类型安全且富有表达力的代码，同时在阅读框架源码（如 Vue、React 的类型定义）时不会有障碍。
