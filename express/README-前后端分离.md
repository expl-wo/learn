# 个人博客 - 前后端分离版本

基于 Express.js 后端和 Vue 3 + TypeScript 前端的现代化个人博客系统，采用前后端分离架构。

## 项目架构

```
express/
├── frontend/              # Vue 3 + TypeScript 前端项目
│   ├── src/
│   │   ├── api/          # API 接口封装
│   │   ├── components/   # Vue 组件
│   │   ├── router/       # 路由配置
│   │   ├── styles/       # 全局样式
│   │   ├── types/        # TypeScript 类型定义
│   │   └── views/        # 页面组件
│   ├── package.json
│   └── vite.config.ts
├── server/               # 后端 API 路由
│   ├── api.js           # 通用 API
│   └── blogApi.js       # 博客专用 API
├── routes/              # Express 路由
├── views/               # 模板视图（保留兼容）
├── public/              # 静态资源
├── scripts/             # 构建和部署脚本
├── app.js              # Express 应用配置
└── package.json        # 后端依赖配置
```

## 技术栈

### 后端
- **Express.js** - Node.js Web 框架
- **CORS** - 跨域资源共享支持
- **EJS** - 模板引擎（保留兼容）

### 前端
- **Vue 3** - 渐进式 JavaScript 框架
- **TypeScript** - 类型安全的 JavaScript 超集
- **Vite** - 下一代前端构建工具
- **Vue Router** - 官方路由管理器
- **Pinia** - 官方状态管理库
- **Axios** - HTTP 客户端

## 快速开始

### 1. 安装后端依赖

```bash
npm install
```

### 2. 安装前端依赖

```bash
cd frontend
npm install
cd ..
```

### 3. 配置环境变量

创建前端环境配置文件：

```bash
cd frontend
cp .env.example .env
```

编辑 `.env` 文件，设置 API 地址：

```env
VITE_API_BASE_URL=http://localhost:3001/api
```

### 4. 启动开发服务器

#### 方式一：分别启动（推荐用于开发）

**启动后端服务器：**
```bash
npm start
# 后端运行在 http://localhost:3001
```

**启动前端开发服务器：**
```bash
cd frontend
npm run dev
# 前端运行在 http://localhost:3000
```

#### 方式二：使用构建脚本（推荐用于生产）

**Windows:**
```bash
scripts\build-frontend.bat
npm start
```

**Linux/Mac:**
```bash
chmod +x scripts/build-frontend.sh
./scripts/build-frontend.sh
npm start
```

## API 接口文档

### 文章相关
- `GET /api/articles` - 获取文章列表
- `GET /api/articles/:id` - 获取文章详情
- `GET /api/articles?category=xxx` - 按分类筛选文章
- `GET /api/articles?tag=xxx` - 按标签筛选文章

### 分类相关
- `GET /api/categories` - 获取所有分类

### 标签相关
- `GET /api/tags` - 获取所有标签

### 评论相关
- `GET /api/comments` - 获取评论列表
- `GET /api/comments?articleId=xxx` - 获取指定文章的评论
- `POST /api/comments` - 添加评论

### 作者相关
- `GET /api/author/profile` - 获取作者信息

## 前端页面路由

- `/` - 首页
- `/blog` - 博客文章列表
- `/article/:id` - 文章详情页
- `/categories` - 文章分类页
- `/about` - 关于我
- `/contact` - 联系我

## 开发指南

### 后端开发

后端 API 路由位于 `server/` 目录：

- `server/api.js` - 通用 API 接口
- `server/blogApi.js` - 博客相关 API 接口

添加新的 API 接口：

1. 在对应的路由文件中添加路由处理函数
2. 在 `app.js` 中注册路由
3. 重启后端服务器

### 前端开发

前端项目位于 `frontend/` 目录：

- `src/api/` - API 接口封装
- `src/components/` - 可复用组件
- `src/views/` - 页面组件
- `src/router/` - 路由配置
- `src/types/` - TypeScript 类型定义

添加新页面：

1. 在 `src/views/` 创建页面组件
2. 在 `src/router/index.ts` 添加路由配置
3. 在导航组件中添加链接

## 构建和部署

### 开发环境

前端开发服务器会自动代理 API 请求到后端服务器。

### 生产环境

1. **构建前端：**
   ```bash
   cd frontend
   npm run build
   ```

2. **启动后端：**
   ```bash
   npm start
   ```

后端服务器会自动提供前端静态文件服务。

### Docker 部署

项目包含 Docker 配置文件：

```bash
# 构建镜像
docker-compose build

# 启动服务
docker-compose up -d

# 查看日志
docker-compose logs -f
```

## 项目特性

### 前端特性
- ✅ Vue 3 组合式 API
- ✅ TypeScript 类型安全
- ✅ 响应式设计
- ✅ 路由懒加载
- ✅ API 请求封装
- ✅ 错误处理和加载状态
- ✅ 代码分割优化

### 后端特性
- ✅ RESTful API 设计
- ✅ CORS 跨域支持
- ✅ 统一错误处理
- ✅ 静态文件服务
- ✅ SPA 路由支持

## 浏览器支持

- Chrome (最新版本)
- Firefox (最新版本)
- Safari (最新版本)
- Edge (最新版本)

## 故障排除

### 前端无法连接后端 API

1. 检查后端服务器是否正常运行
2. 检查 `.env` 文件中的 `VITE_API_BASE_URL` 配置
3. 检查 CORS 配置是否正确

### 构建失败

1. 清除 node_modules 并重新安装：
   ```bash
   cd frontend
   rm -rf node_modules package-lock.json
   npm install
   ```

2. 检查 Node.js 版本是否符合要求（>= 14.0.0）

### 路由 404 错误

确保后端正确配置了 SPA 路由支持，检查 `app.js` 中的路由配置。

## 贡献指南

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License

## 联系方式

如有问题，请通过以下方式联系：

- Email: example@email.com
- GitHub: https://github.com/yourusername/blog