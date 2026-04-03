# Less 样式学习指南

## 目录
- [什么是 Less](#什么是-less)
- [Less 核心知识点](#less-核心知识点)
- [重点和常用功能](#重点和常用功能)
- [学习资源](#学习资源)
- [学习计划](#学习计划)
- [实战练习](#实战练习)
- [最佳实践](#最佳实践)

---

## 什么是 Less

**Less**（Leaner Style Sheets）是一门向后兼容的 CSS 扩展语言，它为 CSS 增加了编程语言的特性，如变量、函数、混合（mixins）、运算等，使 CSS 更易于维护和扩展。

### Less 的优势

1. **变量管理** - 统一管理颜色、字体、间距等设计系统
2. **混合宏** - 复用样式代码，减少重复
3. **嵌套规则** - 更清晰的代码结构，避免重复选择器
4. **运算功能** - 支持数学运算，动态计算样式值
5. **内置函数** - 丰富的颜色、字符串等操作函数
6. **模块化** - 支持导入和模块化开发

### Less vs 其他预处理器

| 特性 | Less | Sass/SCSS | Stylus |
|------|------|-----------|--------|
| 语法简洁度 | ★★★★ | ★★★ | ★★★★★ |
| 学习曲线 | 低 | 中 | 中 |
| 功能丰富度 | ★★★ | ★★★★★ | ★★★ |
| 社区支持 | ★★★★ | ★★★★★ | ★★★ |
| 编译速度 | 快 | 中 | 快 |
| 浏览器编译 | 支持 | 需转换 | 需转换 |

---

## Less 核心知识点

### 1. 变量 (Variables)

变量是 Less 最基础也是最常用的特性，用于存储可复用的值。

#### 基础语法

```less
@variable-name: value;
```

#### 变量类型

```less
// 颜色变量
@primary-color: #667eea;
@secondary-color: #764ba2;

// 文本颜色
@text-color: #333333;
@text-color-secondary: #666666;

// 背景颜色
@bg-color: #ffffff;
@bg-color-light: #f5f5f5;

// 尺寸变量
@font-size-base: 1rem;
@spacing-md: 1rem;
@border-radius: 4px;

// 路径变量
@images-path: '../images';
@font-path: '../fonts';

// 字符串插值
@selector: .my-class;
@{selector} {
  color: @primary-color;
}

// 编译后：
.my-class {
  color: #667eea;
}
```

#### 变量作用域

```less
@var: red;

.page {
  @var: white;
  .header {
    color: @var; // white - 使用局部变量
  }
}

.footer {
  color: @var; // red - 使用全局变量
}
```

#### 变量延迟加载

```less
@var: 0;

.class {
  @var: 1;
  .brass {
    @var: 2;
    three: @var; // 2
  }
  one: @var; // 1
}
```

---

### 2. 混合宏 (Mixins)

混合宏允许将一组属性从一个规则集包含到另一个规则集中。

#### 基础混合宏

```less
.bordered {
  border-top: dotted 1px black;
  border-bottom: solid 2px black;
}

#menu a {
  color: #111;
  .bordered;
}

.post a {
  color: red;
  .bordered;
}
```

#### 带参数的混合宏

```less
.border-radius(@radius) {
  -webkit-border-radius: @radius;
  -moz-border-radius: @radius;
  border-radius: @radius;
}

.button {
  .border-radius(5px);
}
```

#### 带默认值的混合宏

```less
.border-radius(@radius: 5px) {
  -webkit-border-radius: @radius;
  -moz-border-radius: @radius;
  border-radius: @radius;
}

.button {
  .border-radius(); // 使用默认值 5px
}

.box {
  .border-radius(10px); // 使用自定义值 10px
}
```

#### 多参数混合宏

```less
.box-shadow(@x: 0, @y: 2px, @blur: 8px, @spread: 0, @color: rgba(0,0,0,0.1)) {
  box-shadow: @x @y @blur @spread @color;
}

.card {
  .box-shadow(); // 使用所有默认值
}

.modal {
  .box-shadow(0, 5px, 15px, 0, rgba(0,0,0,0.3));
}
```

#### 参数名

```less
.mixin(@color: black, @margin: 10px) {
  color: @color;
  margin: @margin;
}

.class1 {
  .mixin(@margin: 20px, @color: #33acfe);
}

.class2 {
  .mixin(#efca44, @margin: 30px);
}
```

#### @arguments 变量

```less
.box-shadow(@x, @y, @blur) {
  box-shadow: @arguments;
}

.shadow {
  .box-shadow(2px, 3px, 5px);
}
```

#### 匹配模式

```less
.mixin(dark, @color) {
  color: darken(@color, 10%);
}

.mixin(light, @color) {
  color: lighten(@color, 10%);
}

@switch: light;

.class {
  .mixin(@switch, #888);
}
```

#### 导引表达式

```less
.mixin(@a) when (lightness(@a) >= 50%) {
  background-color: black;
}

.mixin(@a) when (lightness(@a) < 50%) {
  background-color: white;
}

.mixin(@a) {
  color: @a;
}

.class1 { .mixin(#ddd) }
.class2 { .mixin(#555) }
```

#### 条件运算符

```less
// >, >=, =, =<, <
.truth(@a) when (@a > 10) {
  font-weight: bold;
}

// and, or, not
.mixin(@a) when (isnumber(@a)) and (@a > 0) {
  content: 'positive number';
}

.mixin(@a) when not (@a = 0) {
  content: 'not zero';
}
```

---

### 3. 嵌套 (Nesting)

嵌套模仿 HTML 的结构，使 CSS 更易读和维护。

#### 基础嵌套

```less
#header {
  color: black;

  .navigation {
    font-size: 12px;
  }

  .logo {
    width: 300px;
  }
}

// 编译后：
#header { color: black; }
#header .navigation { font-size: 12px; }
#header .logo { width: 300px; }
```

#### 使用 & 符号

```less
.button {
  &-ok {
    background-color: #2ecc71;
  }

  &-cancel {
    background-color: #e74c3c;
  }

  &:hover {
    opacity: 0.8;
  }

  &::before {
    content: "";
    display: inline-block;
  }
}

// 编译后：
.button-ok { background-color: #2ecc71; }
.button-cancel { background-color: #e74c3c; }
.button:hover { opacity: 0.8; }
.button::before { content: ""; display: inline-block; }
```

#### 媒体查询嵌套

```less
.container {
  width: 100%;

  @media (min-width: 768px) {
    width: 750px;
  }

  @media (min-width: 992px) {
    width: 970px;
  }
}
```

---

### 4. 运算 (Operations)

Less 支持加、减、乘、除数学运算。

#### 基础运算

```less
@base: 5%;
@filler: @base * 2;
@other: @base + @filler;

// 颜色运算
@color: #224488 / 2;

@border: (@width * 2); // 括号用于改变运算优先级
@var: 50vh / 2;
```

#### 单位运算

```less
@conversion: 1s + 500ms; // 1.5s
@incompatible-units: 2cm + 10mm; // 3cm (相同单位可以运算)
@base: 2cm + 10mm; // 3cm
```

#### 运算优先级

```less
@var: 1px + 5; // 6px
@var: 1px + 5 * 2; // 11px (乘法优先)
@var: (1px + 5) * 2; // 12px (括号优先)
```

---

### 5. 函数 (Functions)

Less 提供了丰富的内置函数。

#### 颜色函数

```less
// 调整亮度
lighten(@color, 10%);
darken(@color, 10%);

// 调整饱和度
saturate(@color, 10%);
desaturate(@color, 10%);

// 调整色相
spin(@color, 10deg);

// 混合颜色
mix(@color1, @color2, 50%);

// 获取颜色值
hue(@color);
saturation(@color);
lightness(@color);

// 示例
@primary-color: #667eea;
.header {
  background: lighten(@primary-color, 10%);
  border-color: darken(@primary-color, 10%);
}
```

#### 数学函数

```less
// 四舍五入
round(1.5); // 2
ceil(1.4); // 2
floor(1.6); // 1

// 百分比
percentage(0.5); // 50%

// 绝对值
abs(-10px); // 10px

// 最小值/最大值
min(5, 10); // 5
max(5, 10); // 10
```

#### 字符串函数

```less
// 转义
~"ms:alwaysHasItsOwnSyntax.For.Stuff()";

// 替换
replace("Hello, world!", "world", "Less");

// 长度
length("hello"); // 5

// 提取
extract("hello world", 1); // "hello"
```

#### 判断函数

```less
iscolor(@value); // 是否是颜色
isnumber(@value); // 是否是数字
isstring(@value); // 是否是字符串
iskeyword(@value); // 是否是关键字
isurl(@value); // 是否是URL
ispixel(@value); // 是否是像素
ispercentage(@value); // 是否是百分比
```

#### 颜色混合函数

```less
// 软化
soften(@color, 10%);

// 强化
hardlight(@color1, @color2);

// 叠加
overlay(@color1, @color2);

// 差值
difference(@color1, @color2);
```

---

### 6. 命名空间和访问器

命名空间用于组织和封装混合宏。

```less
#bundle() {
  .button {
    display: block;
    border: 1px solid black;
    background-color: grey;
    &:hover {
      background-color: white;
    }
  }

  .tab {
    color: white;
    margin: 2px;
  }
}

// 使用
#header a {
  color: orange;
  #bundle > .button; // 调用
}
```

---

### 7. 作用域

Less 的作用域规则类似其他编程语言。

```less
@var: red;

#page {
  @var: white;
  #header {
    color: @var; // white
  }
}

#footer {
  color: @var; // red
}
```

---

### 8. 注释

Less 支持两种注释方式。

```less
/* CSS 注释 - 会保留在编译后的 CSS 中 */

// Less 注释 - 不会保留在编译后的 CSS 中
```

---

### 9. 导入 (Import)

Less 支持导入其他 Less 文件。

```less
// 导入 Less 文件
@import "library"; // library.less
@import "typo.css"; // 导入 CSS 文件

// 指定导入选项
@import (reference) "library"; // 引用但不输出
@import (inline) "library"; // 直接输出 CSS
@import (less) "library.css"; // 作为 Less 导入
@import (css) "library.less"; // 作为 CSS 导入
@import (multiple) "library"; // 允许多次导入
@import (once) "library"; // 只导入一次（默认）

// 指定路径
@import "source/test.less";
@import (reference) "http://example.com/test.less";
```

---

### 10. 循环

Less 通过递归混合宏实现循环。

```less
.loop(@counter) when (@counter > 0) {
  .loop((@counter - 1)); // 递归调用自身
  width: (10px * @counter);
}

.container {
  .loop(5);
}

// 编译后：
.container {
  width: 10px;
  width: 20px;
  width: 30px;
  width: 40px;
  width: 50px;
}
```

#### 生成多个类

```less
.generate-columns(4);

.generate-columns(@n, @i: 1) when (@i =< @n) {
  .col-@{i} {
    width: (@i * 100% / @n);
  }
  .generate-columns(@n, (@i + 1));
}

// 生成：
.col-1 { width: 25%; }
.col-2 { width: 50%; }
.col-3 { width: 75%; }
.col-4 { width: 100%; }
```

---

### 11. 合并 (Merge)

Less 允许合并多个属性的值。

```less
// 逗号合并
.mixin() {
  box-shadow+: inset 0 0 10px #555;
}
.class {
  .mixin();
  box-shadow+: 0 0 20px black;
}

// 编译后：
.class {
  box-shadow: inset 0 0 10px #555, 0 0 20px black;
}

// 空格合并
.mixin() {
  transform+_: scale(2);
}
.class {
  .mixin();
  transform+_: rotate(15deg);
}

// 编译后：
.class {
  transform: scale(2) rotate(15deg);
}
```

---

## 重点和常用功能

### 1. 设计系统变量

创建统一的设计系统变量是 Less 最重要的应用场景。

```less
// 颜色系统
@primary-color: #667eea;
@primary-hover: #5568d3;
@primary-active: #4455b8;

@success-color: #52c41a;
@warning-color: #faad14;
@error-color: #f5222d;
@info-color: #1890ff;

// 功能色
@text-color: #333333;
@text-color-secondary: #666666;
@text-color-placeholder: #999999;
@text-color-disabled: #cccccc;

@border-color: #d9d9d9;
@border-color-light: #e8e8e8;

// 间距系统
@spacing-xs: 0.25rem;  // 4px
@spacing-sm: 0.5rem;   // 8px
@spacing-md: 1rem;     // 16px
@spacing-lg: 1.5rem;   // 24px
@spacing-xl: 2rem;     // 32px
@spacing-xxl: 3rem;    // 48px

// 字体系统
@font-family-base: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
@font-size-base: 1rem;      // 16px
@font-size-sm: 0.875rem;    // 14px
@font-size-lg: 1.125rem;    // 18px
@font-size-xl: 1.25rem;     // 20px
@font-size-xxl: 1.5rem;    // 24px

@font-weight-normal: 400;
@font-weight-medium: 500;
@font-weight-semibold: 600;
@font-weight-bold: 700;

@line-height-base: 1.5;
@line-height-heading: 1.2;

// 圆角
@border-radius: 4px;
@border-radius-sm: 2px;
@border-radius-lg: 8px;
@border-radius-full: 50px;

// 阴影
@shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
@shadow-base: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
@shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
@shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);

// 过渡
@transition-base: all 0.3s ease;
@transition-fast: all 0.15s ease;
@transition-slow: all 0.5s ease;

// 断点
@breakpoint-xs: 480px;
@breakpoint-sm: 576px;
@breakpoint-md: 768px;
@breakpoint-lg: 992px;
@breakpoint-xl: 1200px;
@breakpoint-xxl: 1600px;

// z-index 层级
@z-index-dropdown: 1000;
@z-index-sticky: 1020;
@z-index-fixed: 1030;
@z-index-modal-backdrop: 1040;
@z-index-modal: 1050;
@z-index-popover: 1060;
@z-index-tooltip: 1070;
```

### 2. 常用混合宏

#### 布局相关

```less
// Flex 布局
.flex-center {
  display: flex;
  justify-content: center;
  align-items: center;
}

.flex-between {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.flex-column {
  display: flex;
  flex-direction: column;
}

// 清除浮动
.clearfix() {
  &::after {
    content: "";
    display: table;
    clear: both;
  }
}

// 绝对定位居中
.absolute-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
```

#### 文本相关

```less
// 单行文本溢出
.text-overflow {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

// 多行文本溢出
.text-overflow-multiline(@lines: 2) {
  display: -webkit-box;
  -webkit-line-clamp: @lines;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

// 文本选中颜色
.text-selection(@color: @primary-color, @bg: mix(@color, #fff, 20%)) {
  &::selection {
    color: @color;
    background: @bg;
  }
}
```

#### UI 组件

```less
// 按钮样式
.button-style(@bg-color: @primary-color, @text-color: #ffffff) {
  display: inline-block;
  padding: 0.5rem 1.5rem;
  background-color: @bg-color;
  color: @text-color;
  border: none;
  border-radius: @border-radius;
  cursor: pointer;
  font-size: @font-size-base;
  font-weight: @font-weight-medium;
  text-align: center;
  transition: @transition-base;

  &:hover {
    background-color: darken(@bg-color, 10%);
    transform: translateY(-2px);
    box-shadow: @shadow-md;
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    background-color: @text-color-disabled;
    cursor: not-allowed;
    transform: none;
  }
}

// 卡片样式
.card-style(@padding: @spacing-lg, @shadow: @shadow-base) {
  background: @bg-color;
  border-radius: @border-radius-lg;
  padding: @padding;
  box-shadow: @shadow;
  transition: @transition-base;

  &:hover {
    box-shadow: @shadow-lg;
    transform: translateY(-4px);
  }
}

// 输入框样式
.input-style {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid @border-color;
  border-radius: @border-radius;
  font-size: @font-size-base;
  font-family: @font-family-base;
  transition: @transition-base;

  &:focus {
    outline: none;
    border-color: @primary-color;
    box-shadow: 0 0 0 3px fade(@primary-color, 10%);
  }

  &:disabled {
    background-color: @bg-color-light;
    cursor: not-allowed;
  }

  &::placeholder {
    color: @text-color-placeholder;
  }
}
```

#### 响应式

```less
// 响应式断点混合宏
.responsive(@breakpoint, @rules) {
  @media (min-width: @breakpoint) {
    @rules();
  }
}

.responsive-max(@breakpoint, @rules) {
  @media (max-width: @breakpoint) {
    @rules();
  }
}

// 使用示例
.container {
  padding: @spacing-sm;

  .responsive(@breakpoint-md, {
    padding: @spacing-md;
  });

  .responsive(@breakpoint-lg, {
    padding: @spacing-lg;
  });
}
```

#### 动画

```less
// 淡入动画
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.fade-in(@duration: 0.3s) {
  animation: fadeIn @duration ease-in-out;
}

// 滑入动画
@keyframes slideInUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

.slide-in-up(@duration: 0.3s) {
  animation: slideInUp @duration ease-out;
}

// 脉冲动画
@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

.pulse(@duration: 1.5s) {
  animation: pulse @duration ease-in-out infinite;
}
```

### 3. 颜色操作

```less
// 创建颜色主题
.create-theme(@primary-color) {
  --primary-color: @primary-color;
  --primary-hover: darken(@primary-color, 10%);
  --primary-active: darken(@primary-color, 20%);
  --primary-light: lighten(@primary-color, 15%);
  --primary-lighter: lighten(@primary-color, 30%);
}

// 生成不同变体
.button-variants(@color, @bg) {
  .btn-@{color} {
    background-color: @@bg;
    border-color: @@bg;

    &:hover {
      background-color: darken(@@bg, 10%);
      border-color: darken(@@bg, 10%);
    }
  }
}
```

### 4. 文件组织结构

```
styles/
├── variables.less          # 全局变量
├── mixins.less             # 全局混合宏
├── functions.less          # 自定义函数
├── reset.less              # 重置样式
├── base.less               # 基础样式
├── layout.less             # 布局样式
├── components/             # 组件样式
│   ├── button.less
│   ├── card.less
│   ├── form.less
│   └── ...
├── pages/                  # 页面样式
│   ├── home.less
│   ├── about.less
│   └── ...
├── themes/                 # 主题样式
│   ├── light.less
│   └── dark.less
└── main.less               # 主入口文件
```

---

## 学习资源

### 官方文档

1. **Less 官方文档**
   - 网址：http://lesscss.org/
   - 特点：权威、全面、最新
   - 语言：英文

2. **Less 中文文档**
   - 网址：https://less.bootcss.com/
   - 特点：中文翻译，易于理解
   - 适合：中文用户入门

### 在线工具

1. **Less 在线编译器**
   - https://lesscss.org/less-preview/
   - 实时预览 Less 编译结果

2. **CodePen**
   - https://codepen.io/
   - 在线编写和测试 Less 代码

3. **JSFiddle**
   - https://jsfiddle.net/
   - 在线代码编辑和分享

### 视频教程

1. **Bilibili - Less 教程**
   - 搜索关键词：Less 预处理器、Less 入门教程
   - 免费、中文讲解

2. **慕课网**
   - https://www.imooc.com/
   - Less 相关视频课程

3. **极客时间**
   - https://time.geekbang.org/
   - CSS 高级课程（包含 Less）

### 书籍推荐

1. **《Less Web Development Essentials》**
   - 作者：Bass Jobsen
   - 适合：想深入学习 Less 的开发者

2. **《精通 CSS》**
   - 包含 CSS 预处理器的章节
   - 适合：全面了解 CSS 生态

### 实践项目

1. **GitHub 优秀项目**
   - Bootstrap（使用 Less）
   - https://github.com/twbs/bootstrap
   - 学习大型项目的 Less 组织

2. **组件库源码**
   - Ant Design（早期版本使用 Less）
   - UI 库的样式组织方式

3. **个人项目实践**
   - 重构现有项目使用 Less
   - 创建设计系统

### 社区资源

1. **Stack Overflow**
   - https://stackoverflow.com/questions/tagged/less
   - 问题解答和最佳实践

2. **GitHub**
   - https://github.com/search?q=less
   - 开源项目和示例代码

3. **掘金、思否**
   - 中文技术社区
   - Less 相关文章和经验分享

---

## 学习计划

### 第一周：入门基础 (5 天)

**第 1 天：认识 Less**
- [ ] 了解 Less 的历史和发展
- [ ] Less vs CSS vs Sass 对比
- [ ] 安装和配置 Less 环境
  - Node.js 安装
  - npm 安装 Less
  - 命令行编译测试
- [ ] 编写第一个 Less 文件

**第 2 天：变量 (Variables)**
- [ ] 变量的基本语法
- [ ] 变量类型（颜色、数字、字符串等）
- [ ] 变量作用域
- [ ] 变量延迟加载
- [ ] 实践：创建设计系统变量

**第 3 天：混合宏 (Mixins) 基础**
- [ ] 基础混合宏
- [ ] 带参数的混合宏
- [ ] 带默认值的混合宏
- [ ] 多参数混合宏
- [ ] 实践：封装常用样式

**第 4 天：嵌套 (Nesting)**
- [ ] 基础嵌套规则
- [ ] 使用 & 符号
- [ ] 媒体查询嵌套
- [ ] 嵌套深度控制
- [ ] 实践：重构现有 CSS

**第 5 天：综合练习**
- [ ] 使用 Less 重写一个简单页面
- [ ] 创建变量和混合宏
- [ ] 练习嵌套规则
- [ ] 命令行编译

### 第二周：进阶功能 (5 天)

**第 6 天：运算 (Operations)**
- [ ] 基础数学运算
- [ ] 颜色运算
- [ ] 单位运算
- [ ] 运算优先级
- [ ] 实践：动态计算尺寸

**第 7 天：函数 (Functions)**
- [ ] 颜色函数（lighten, darken, mix 等）
- [ ] 数学函数（round, ceil, floor 等）
- [ ] 字符串函数
- [ ] 判断函数
- [ ] 实践：创建主题系统

**第 8 天：高级混合宏**
- [ ] @arguments 变量
- [ ] 匹配模式
- [ ] 导引表达式
- [ ] 条件运算符
- [ ] 循环实现
- [ ] 实践：生成组件变体

**第 9 天：模块化和导入**
- [ ] @import 语法
- [ ] 导入选项（reference, inline 等）
- [ ] 文件组织结构
- [ ] 避免循环依赖
- [ ] 实践：拆分样式文件

**第 10 天：项目实战**
- [ ] 选择一个小型项目
- [ ] 设计变量系统
- [ ] 创建混合宏库
- [ ] 组织文件结构
- [ ] 编译和优化

### 第三周：工程化整合 (5 天)

**第 11 天：构建工具集成**
- [ ] Webpack + Less Loader
- [ ] Vite + Less
- [ ] Gulp + Less
- [ ] Grunt + Less
- [ ] 实践：配置项目构建

**第 12 天：Vue + Less**
- [ ] Vue 单文件组件中使用 Less
- [ ] 全局变量注入
- [ ] Scoped 样式
- [ ] 深度选择器
- [ ] 实践：Vue 项目使用 Less

**第 13 天：React + Less**
- [ ] Create React App 配置
- [ ] Webpack 配置 Less
- [ ] CSS Modules
- [ ] 样式组件化
- [ ] 实践：React 项目使用 Less

**第 14 天：优化和调试**
- [ ] 编译优化
- [ ] Source Map 配置
- [ ] 浏览器调试
- [ ] 常见错误处理
- [ ] 性能优化技巧

**第 15 天：综合项目**
- [ ] 完整项目开发
- [ ] 设计系统实现
- [ ] 组件库开发
- [ ] 主题切换功能
- [ ] 响应式设计

### 第四周：高级应用和最佳实践 (5 天)

**第 16 天：设计系统**
- [ ] 设计令牌 (Design Tokens)
- [ ] 颜色系统设计
- [ ] 间距和尺寸系统
- [ ] 字体排版系统
- [ ] 实践：创建完整设计系统

**第 17 天：主题系统**
- [ ] 动态主题切换
- [ ] 深色模式实现
- [ ] 多品牌主题
- [ ] CSS 变量结合
- [ ] 实践：主题系统开发

**第 18 天：组件库开发**
- [ ] Button 组件
- [ ] Form 组件
- [ ] Card 组件
- [ ] Modal 组件
- [ ] 实践：小型组件库

**第 19 天：性能优化**
- [ ] 减少嵌套深度
- [ ] 避免过度计算
- [ ] 合理使用混合宏
- [ ] 按需加载
- [ ] 文件压缩

**第 20 天：最佳实践总结**
- [ ] 命名规范
- [ ] 文件组织
- [ ] 代码复用
- [ ] 团队协作
- [ ] 文档编写

---

## 实战练习

### 练习 1：响应式导航栏

创建一个响应式导航栏，使用 Less 的变量、混合宏和嵌套。

```less
@import 'variables.less';
@import 'mixins.less';

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: @spacing-md @spacing-lg;
  background: @bg-color;
  box-shadow: @shadow-sm;

  .logo {
    font-size: @font-size-xl;
    font-weight: @font-weight-bold;
    color: @primary-color;
  }

  .nav-menu {
    display: flex;
    list-style: none;
    margin: 0;
    padding: 0;

    li {
      margin-left: @spacing-lg;

      a {
        color: @text-color;
        text-decoration: none;
        transition: @transition-base;

        &:hover {
          color: @primary-color;
        }
      }
    }
  }

  @media (max-width: @breakpoint-md) {
    flex-direction: column;

    .nav-menu {
      flex-direction: column;
      margin-top: @spacing-md;

      li {
        margin: @spacing-sm 0;
      }
    }
  }
}
```

### 练习 2：卡片组件

创建一个可配置的卡片组件，支持不同大小和样式。

```less
@import 'variables.less';

.card {
  background: @bg-color;
  border-radius: @border-radius-lg;
  box-shadow: @shadow-base;
  overflow: hidden;
  transition: @transition-base;

  &:hover {
    box-shadow: @shadow-lg;
    transform: translateY(-4px);
  }

  &--small {
    max-width: 300px;
  }

  &--medium {
    max-width: 500px;
  }

  &--large {
    max-width: 700px;
  }

  &__image {
    width: 100%;
    height: 200px;
    object-fit: cover;
  }

  &__content {
    padding: @spacing-lg;
  }

  &__title {
    font-size: @font-size-lg;
    font-weight: @font-weight-semibold;
    margin-bottom: @spacing-sm;
    color: @text-color;
  }

  &__text {
    font-size: @font-size-sm;
    color: @text-color-secondary;
    line-height: @line-height-base;
  }

  &__footer {
    padding: @spacing-md @spacing-lg;
    border-top: 1px solid @border-color-light;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
```

### 练习 3：表单组件

创建一个完整的表单组件，包含各种输入类型。

```less
@import 'variables.less';

.form {
  max-width: 500px;
  margin: 0 auto;
  padding: @spacing-xl;

  &__group {
    margin-bottom: @spacing-lg;

    label {
      display: block;
      font-weight: @font-weight-medium;
      color: @text-color;
      margin-bottom: @spacing-sm;
    }

    input,
    textarea,
    select {
      .input-style();

      &.is-error {
        border-color: @error-color;

        &:focus {
          box-shadow: 0 0 0 3px fade(@error-color, 10%);
        }
      }

      &.is-success {
        border-color: @success-color;

        &:focus {
          box-shadow: 0 0 0 3px fade(@success-color, 10%);
        }
      }
    }

    textarea {
      min-height: 120px;
      resize: vertical;
    }

    .error-message {
      color: @error-color;
      font-size: @font-size-xs;
      margin-top: @spacing-xs;
    }
  }

  &__actions {
    display: flex;
    gap: @spacing-md;
    margin-top: @spacing-xl;
  }

  &__submit {
    .button-style(@primary-color, #ffffff);
  }

  &__reset {
    .button-style(@text-color-secondary, #ffffff);
  }
}
```

### 练习 4：按钮组件系统

创建一个完整的按钮组件系统，包含多种变体。

```less
@import 'variables.less';

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem 1.5rem;
  border: none;
  border-radius: @border-radius;
  font-size: @font-size-base;
  font-weight: @font-weight-medium;
  cursor: pointer;
  transition: @transition-base;
  user-select: none;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  // 尺寸变体
  &--xs {
    padding: 0.25rem 0.75rem;
    font-size: @font-size-xs;
  }

  &--sm {
    padding: 0.375rem 1rem;
    font-size: @font-size-sm;
  }

  &--lg {
    padding: 0.75rem 2rem;
    font-size: @font-size-lg;
  }

  &--xl {
    padding: 1rem 2.5rem;
    font-size: @font-size-xl;
  }

  // 样式变体
  &--primary {
    background-color: @primary-color;
    color: #ffffff;

    &:hover:not(:disabled) {
      background-color: darken(@primary-color, 10%);
    }
  }

  &--success {
    background-color: @success-color;
    color: #ffffff;

    &:hover:not(:disabled) {
      background-color: darken(@success-color, 10%);
    }
  }

  &--warning {
    background-color: @warning-color;
    color: #ffffff;

    &:hover:not(:disabled) {
      background-color: darken(@warning-color, 10%);
    }
  }

  &--danger {
    background-color: @error-color;
    color: #ffffff;

    &:hover:not(:disabled) {
      background-color: darken(@error-color, 10%);
    }
  }

  &--ghost {
    background-color: transparent;
    color: @primary-color;
    border: 1px solid @primary-color;

    &:hover:not(:disabled) {
      background-color: fade(@primary-color, 10%);
    }
  }

  &--link {
    background-color: transparent;
    color: @primary-color;
    border: none;
    padding: 0;

    &:hover:not(:disabled) {
      text-decoration: underline;
    }
  }

  // 圆形按钮
  &--circle {
    border-radius: 50%;
    width: 40px;
    height: 40px;
    padding: 0;
  }

  // 加载状态
  &--loading {
    position: relative;
    color: transparent;

    &::after {
      content: "";
      position: absolute;
      width: 16px;
      height: 16px;
      border: 2px solid currentColor;
      border-right-color: transparent;
      border-radius: 50%;
      animation: spin 0.75s linear infinite;
    }
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
```

### 练习 5：网格系统

创建一个响应式网格系统。

```less
@import 'variables.less';

.row {
  display: flex;
  flex-wrap: wrap;
  margin: 0 -@spacing-sm;

  &--gutter-sm {
    margin: 0 -(@spacing-xs / 2);
  }

  &--gutter-lg {
    margin: 0 -@spacing-md;
  }
}

.col {
  flex: 1;
  padding: 0 @spacing-sm;

  .row--gutter-sm & {
    padding: 0 (@spacing-xs / 2);
  }

  .row--gutter-lg & {
    padding: 0 @spacing-md;
  }
}

// 固定列宽
.generate-columns(@total: 12);

.generate-columns(@n, @i: 1) when (@i =< @n) {
  .col--@{i} {
    flex: 0 0 percentage(@i / @n);
    max-width: percentage(@i / @n);
  }

  .col--offset-@{i} {
    margin-left: percentage(@i / @n);
  }

  .generate-columns(@n, (@i + 1));
}

// 响应式
@media (min-width: @breakpoint-sm) {
  .generate-columns-responsive(@total: 12, @breakpoint-sm);
}

@media (min-width: @breakpoint-md) {
  .generate-columns-responsive(@total: 12, @breakpoint-md);
}

@media (min-width: @breakpoint-lg) {
  .generate-columns-responsive(@total: 12, @breakpoint-lg);
}

.generate-columns-responsive(@n, @bp, @i: 1) when (@i =< @n) {
  .col--@{bp}-@{i} {
    flex: 0 0 percentage(@i / @n);
    max-width: percentage(@i / @n);
  }

  .generate-columns-responsive(@n, @bp, (@i + 1));
}
```

---

## 最佳实践

### 1. 命名规范

#### 变量命名

```less
// 好的命名
@primary-color: #667eea;
@spacing-large: 2rem;
@font-size-base: 1rem;
@border-radius: 4px;

// 避免的命名
@color1: #667eea;
@space: 2rem;
@size: 1rem;
@radius: 4px;
```

#### 混合宏命名

```less
// 好的命名 - 使用动词或形容词
.button-style() { }
.text-overflow() { }
.responsive() { }

// 避免的命名
.btn() { }
.ellipsis() { }
.media() { }
```

#### 选择器命名

```less
// 使用 BEM 命名法
.card { }
.card__title { }
.card__image { }
.card--large { }

// 避免过于嵌套
.container .header .nav .menu .item .link { }
```

### 2. 代码组织

#### 文件组织

```
styles/
├── _variables.less          // 下划线表示部分文件
├── _mixins.less
├── _functions.less
├── _reset.less
├── _base.less
├── _layout.less
├── _components/
│   ├── _button.less
│   ├── _card.less
│   └── _form.less
├── _pages/
│   ├── _home.less
│   └── _about.less
└── main.less                // 入口文件，不使用下划线
```

#### 导入顺序

```less
// 1. 变量
@import 'variables.less';

// 2. 函数
@import 'functions.less';

// 3. 混合宏
@import 'mixins.less';

// 4. 重置和基础
@import 'reset.less';
@import 'base.less';

// 5. 布局
@import 'layout.less';

// 6. 组件
@import 'components/*.less';

// 7. 页面
@import 'pages/*.less';
```

### 3. 性能优化

#### 避免过度嵌套

```less
// 好的做法 - 嵌套不超过 3 层
.card {
  .card__title {
    font-size: @font-size-lg;
  }
}

// 避免的做法
.container {
  .wrapper {
    .content {
      .section {
        .card {
          .card__title {
            font-size: @font-size-lg;
          }
        }
      }
    }
  }
}
```

#### 避免过度计算

```less
// 好的做法 - 预先计算
@base-width: 100px;
@multiplier: 2;
@final-width: @base-width * @multiplier;

.width {
  width: @final-width;
}

// 避免的做法 - 每次都计算
.width {
  width: 100px * 2;
}
```

#### 合理使用混合宏

```less
// 好的做法 - 混合宏用于复用
.button {
  .button-style(@primary-color, #ffffff);
}

// 避免的做法 - 过度使用混合宏
.container {
  .mixin1();
  .mixin2();
  .mixin3();
  .mixin4();
  .mixin5();
}
```

### 4. 可维护性

#### 注释

```less
// ===================================
// 全局变量
// ===================================

// 颜色系统
@primary-color: #667eea;  // 主色调
@success-color: #52c41a; // 成功色
@warning-color: #faad14; // 警告色
@error-color: #f5222d;   // 错误色

// ===================================
// 混合宏
// ===================================

/**
 * 按钮样式混合宏
 * @param {color} @bg-color - 背景颜色
 * @param {color} @text-color - 文字颜色
 */
.button-style(@bg-color, @text-color) {
  background-color: @bg-color;
  color: @text-color;
}
```

#### 模块化

```less
// 每个组件独立文件
// _button.less
.btn {
  // 按钮样式
}

// _card.less
.card {
  // 卡片样式
}

// main.less
@import 'variables.less';
@import 'button.less';
@import 'card.less';
```

#### 版本控制

```less
// 使用语义化版本控制
@version: '2.0.0';

// 记录变更
/*
 * Changelog
 * v2.0.0 - 2024-01-01
 *   - 添加深色模式支持
 *   - 重构变量系统
 *   - 移除废弃的混合宏
 */
```

### 5. 团队协作

#### 代码规范

```less
// 使用 ESLint 或 Stylelint 检查
// 建立团队编码规范
// 代码审查流程
```

#### 文档

```less
// 编写使用文档
// 提供示例代码
// 维护 API 文档
```

#### Git 工作流

```less
// 使用 Git 分支管理
// 提交规范
// 代码审查
```

### 6. 调试技巧

#### Source Map

```javascript
// webpack.config.js
module.exports = {
  module: {
    rules: [
      {
        test: /\.less$/,
        use: [
          {
            loader: 'style-loader',
          },
          {
            loader: 'css-loader',
            options: {
              sourceMap: true,
            },
          },
          {
            loader: 'less-loader',
            options: {
              sourceMap: true,
            },
          },
        ],
      },
    ],
  },
};
```

#### 浏览器开发工具

```less
// 使用浏览器开发工具调试
// 查看编译后的 CSS
// 使用 Source Map 映射回 Less 源码
```

#### 命令行调试

```bash
# 查看编译输出
lessc input.less output.css

# 显示详细错误信息
lessc --verbose input.less output.css

# 生成 Source Map
lessc --source-map input.less output.css
```

---

## 总结

Less 是一个强大且易用的 CSS 预处理器，通过变量、混合宏、嵌套等特性，让 CSS 开发更加高效和可维护。掌握 Less 可以帮助你：

1. **提高开发效率** - 减少重复代码，加快开发速度
2. **增强可维护性** - 通过变量和混合宏统一管理样式
3. **改善代码质量** - 模块化组织，清晰的代码结构
4. **支持团队协作** - 统一的编码规范和设计系统

学习 Less 需要循序渐进，从基础语法开始，逐步掌握高级特性，并通过实践项目巩固知识。建议按照本指南的学习计划，结合实际项目进行学习，效果会更佳。

记住：Less 是工具，目的是更好地解决问题。不要为了使用 Less 而使用 Less，要根据实际需求合理使用其特性。

祝你学习愉快！
