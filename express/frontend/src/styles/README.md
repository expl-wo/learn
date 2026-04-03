# Less样式使用指南

## 概述

本项目已配置支持Less预处理器，可以在Vue组件中使用Less语法编写样式。

## 配置说明

### 1. 依赖安装

Less依赖已添加到[`package.json`](../package.json)：

```json
{
  "devDependencies": {
    "less": "^4.2.0"
  }
}
```

### 2. Vite配置

在[`vite.config.ts`](../vite.config.ts)中已配置Less支持：

```typescript
css: {
  preprocessorOptions: {
    less: {
      javascriptEnabled: true,
      modifyVars: {
        // 全局Less变量
        "primary-color": "#667eea",
        "success-color": "#52c41a",
        // ... 更多变量
      },
    },
  },
}
```

## Less文件结构

```
frontend/src/styles/
├── variables.less    # Less变量定义
├── mixins.less       # Less混合宏定义
├── example.less      # 使用示例
└── main.css          # 全局CSS样式
```

## 核心功能

### 1. 变量 (Variables)

在[`variables.less`](variables.less)中定义了全局变量：

```less
// 颜色变量
@primary-color: #667eea;
@success-color: #52c41a;
@text-color: #333333;

// 间距变量
@spacing-xs: 0.25rem;
@spacing-sm: 0.5rem;
@spacing-md: 1rem;

// 字体大小
@font-size-base: 1rem;
@font-size-lg: 1.25rem;
```

### 2. 混合宏 (Mixins)

在[`mixins.less`](mixins.less)中定义了可复用的样式：

```less
// 按钮样式
.button-style(@bg-color: #667eea, @text-color: #ffffff) {
  background-color: @bg-color;
  color: @text-color;
  // ... 更多样式
}

// 卡片样式
.card-style(@padding: 1.5rem, @shadow: 0 2px 8px rgba(0, 0, 0, 0.1)) {
  background: #ffffff;
  border-radius: 8px;
  // ... 更多样式
}
```

### 3. 嵌套 (Nesting)

Less支持CSS规则嵌套：

```less
.container {
  padding: @spacing-lg;
  
  .title {
    font-size: @font-size-lg;
    
    &:hover {
      color: @primary-color;
    }
  }
}
```

### 4. 运算 (Operations)

支持数学运算：

```less
.width {
  width: 100% - @spacing-md;
}

.padding {
  padding: @spacing-sm * 2;
}
```

### 5. 函数 (Functions)

内置函数支持：

```less
.color {
  background: lighten(@primary-color, 10%);
  border: 1px solid darken(@border-color, 5%);
}
```

## 在Vue组件中使用

### 方式一：单文件组件中使用

```vue
<template>
  <div class="my-component">
    <h1 class="title">标题</h1>
    <button class="btn-primary">按钮</button>
  </div>
</template>

<script setup lang="ts">
// 组件逻辑
</script>

<style lang="less" scoped>
@import '@/styles/variables.less';
@import '@/styles/mixins.less';

.my-component {
  padding: @spacing-lg;
  background: @bg-color;
  
  .title {
    font-size: @font-size-xxl;
    color: @text-color;
  }
  
  .btn-primary {
    .button-style(@primary-color, #ffffff);
  }
}
</style>
```

### 方式二：全局导入

在[`main.ts`](../main.ts)中已导入全局变量：

```typescript
import './styles/variables.less'
```

这样所有组件都可以直接使用定义的变量。

## 常用混合宏

### 按钮样式

```less
.my-button {
  .button-style(@primary-color, #ffffff);
}
```

### 卡片样式

```less
.my-card {
  .card-style();
}
```

### 输入框样式

```less
.my-input {
  .input-style();
}
```

### 文本溢出

```less
.text-ellipsis {
  .text-overflow();
}

.text-multiline {
  .text-overflow-multiline(2);
}
```

### 响应式设计

```less
.container {
  padding: @spacing-lg;
  
  // 桌面端
  .responsive(@breakpoint-lg, {
    padding: @spacing-xl;
  });
}
```

## 响应式断点

预定义的断点变量：

```less
@breakpoint-xs: 480px;
@breakpoint-sm: 576px;
@breakpoint-md: 768px;
@breakpoint-lg: 992px;
@breakpoint-xl: 1200px;
@breakpoint-xxl: 1600px;
```

使用示例：

```less
@media (max-width: @breakpoint-md) {
  .container {
    padding: @spacing-md;
  }
}
```

## 动画效果

预定义的动画混合宏：

```less
.fade-in-element {
  .fade-in(0.3s);
}

.slide-up-element {
  .slide-in-up(0.3s);
}

.pulse-element {
  .pulse(1.5s);
}
```

## 最佳实践

### 1. 变量命名

使用有意义的变量名：

```less
// 好的命名
@primary-color: #667eea;
@spacing-large: 2rem;

// 避免的命名
@color1: #667eea;
@space: 2rem;
```

### 2. 混合宏设计

保持混合宏的通用性：

```less
// 好的设计
.button-style(@bg-color, @text-color) {
  background-color: @bg-color;
  color: @text-color;
}

// 避免过于具体
.primary-button() {
  background-color: #667eea;
  color: #ffffff;
}
```

### 3. 嵌套深度

避免过深的嵌套（建议不超过3层）：

```less
// 好的做法
.container {
  .header {
    .title {
      font-size: @font-size-lg;
    }
  }
}

// 避免过深
.container {
  .header {
    .nav {
      .menu {
        .item {
          .link {
            // 太深了
          }
        }
      }
    }
  }
}
```

### 4. 文件组织

- `variables.less` - 只包含变量定义
- `mixins.less` - 只包含混合宏定义
- 组件样式 - 在各自的Vue组件中定义

## 示例参考

查看[`example.less`](example.less)获取更多使用示例。

## 注意事项

1. **作用域**：使用`scoped`属性限制样式作用域
2. **性能**：避免过度使用嵌套和运算
3. **兼容性**：Less会编译为CSS，确保最终CSS兼容目标浏览器
4. **调试**：开发时可以查看编译后的CSS进行调试

## 相关资源

- [Less官方文档](http://lesscss.org/)
- [Vite CSS预处理器](https://vitejs.dev/guide/features.html#css-pre-processors)
- [Vue单文件组件](https://vuejs.org/guide/scoped-css.html)

## 故障排除

### Less变量未生效

确保在组件中导入了变量文件：

```less
<style lang="less" scoped>
@import '@/styles/variables.less';

.my-class {
  color: @primary-color;
}
</style>
```

### 编译错误

检查Less语法是否正确，特别是：
- 混合宏参数
- 变量引用
- 嵌套规则

### 样式不生效

1. 检查是否使用了`scoped`属性
2. 确认选择器优先级
3. 检查浏览器开发者工具中的实际样式