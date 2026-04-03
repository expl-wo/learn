# 个人博客前端项目

基于 Vue 3 + TypeScript + Vite 构建的现代化个人博客前端项目。

## 技术栈

- **Vue 3** - 渐进式 JavaScript 框架
- **TypeScript** - JavaScript 的超集，提供类型安全
- **Vite** - 下一代前端构建工具
- **Vue Router** - Vue.js 官方路由管理器
- **Pinia** - Vue 3 官方状态管理库
- **Axios** - HTTP 客户端

## 项目结构

```
frontend/
├── public/                 # 静态资源
├── src/
│   ├── api/               # API 接口封装
│   ├── components/        # Vue 组件
│   ├── router/            # 路由配置
│   ├── styles/            # 全局样式
│   ├── types/             # TypeScript 类型定义
│   ├── views/             # 页面组件
│   ├── App.vue            # 根组件
│   └── main.ts            # 入口文件
├── index.html             # HTML 模板
├── package.json           # 项目配置
├── tsconfig.json          # TypeScript 配置
├── vite.config.ts         # Vite 配置
└── README.md              # 项目说明
```

## 开发指南

### 安装依赖

```bash
cd frontend
npm install
```

### 启动开发服务器

```bash
npm run dev
```

开发服务器将在 `http://localhost:3000` 启动。

### 构建生产版本

```bash
npm run build
```

构建产物将输出到 `dist` 目录。

### 预览生产构建

```bash
npm run preview
```

### 代码检查

```bash
npm run lint
```

## 环境变量

创建 `.env` 文件（参考 `.env.example`）：

```env
VITE_API_BASE_URL=http://localhost:3001/api
```

## API 接口

前端通过 Axios 调用后端 API，主要接口包括：

- `GET /api/articles` - 获取文章列表
- `GET /api/articles/:id` - 获取文章详情
- `GET /api/categories` - 获取分类列表
- `GET /api/tags` - 获取标签列表
- `GET /api/comments` - 获取评论列表
- `POST /api/comments` - 添加评论
- `GET /api/author/profile` - 获取作者信息

## 页面路由

- `/` - 首页
- `/blog` - 博客文章列表
- `/article/:id` - 文章详情
- `/categories` - 文章分类
- `/about` - 关于我
- `/contact` - 联系我

## 开发注意事项

1. **TypeScript 严格模式**：项目启用了 TypeScript 严格模式，请确保类型定义正确。
2. **组件命名**：使用 PascalCase 命名组件文件。
3. **代码风格**：遵循 Vue 3 组合式 API 的最佳实践。
4. **响应式设计**：所有页面都支持响应式布局，适配移动端。

## 部署

### 开发环境

前端开发服务器会自动代理 API 请求到后端服务器。

### 生产环境

1. 构建前端项目：
   ```bash
   npm run build
   ```

2. 将 `dist` 目录的内容部署到静态文件服务器或 CDN。

3. 确保后端服务器正确配置 CORS 和静态文件服务。

## 浏览器支持

- Chrome (最新版本)
- Firefox (最新版本)
- Safari (最新版本)
- Edge (最新版本)

## 许可证

MIT