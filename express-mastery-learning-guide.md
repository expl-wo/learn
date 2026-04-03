# Express.js 精通学习指南

## 📚 目录

1. [Express.js 基础概念](#expressjs-基础概念)
2. [核心架构与组件](#核心架构与组件)
3. [路由系统详解](#路由系统详解)
4. [中间件机制](#中间件机制)
5. [模板引擎](#模板引擎)
6. [错误处理](#错误处理)
7. [静态文件服务](#静态文件服务)
8. [请求与响应处理](#请求与响应处理)
9. [数据库集成](#数据库集成)
10. [身份验证与授权](#身份验证与授权)
11. [日志与监控](#日志与监控)
12. [性能优化](#性能优化)
13. [安全最佳实践](#安全最佳实践)
14. [部署与运维](#部署与运维)
15. [测试策略](#测试策略)
16. [项目结构最佳实践](#项目结构最佳实践)

---

## Express.js 基础概念

### 什么是 Express.js

Express.js 是基于 Node.js 平台的极简、灵活的 Web 应用开发框架，提供了一系列强大的特性来帮助创建各种 Web 应用和 API。

### 核心特性

- **极简主义**: 最小化的核心，功能通过中间件扩展
- **中间件架构**: 通过中间件处理请求和响应
- **路由系统**: 灵活的路由定义和处理
- **模板引擎支持**: 支持多种模板引擎
- **HTTP 工具**: 简化 HTTP 请求和响应处理

### 安装与初始化

```bash
# 安装 Express
npm install express

# 使用 Express 生成器创建项目
npx express-generator myapp
cd myapp
npm install
```

---

## 核心架构与组件

### 应用程序结构

```javascript
// app.js - 应用程序入口
const express = require('express');
const app = express();

// 中间件配置
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// 路由配置
app.use('/', indexRouter);
app.use('/users', usersRouter);

// 错误处理
app.use(function(err, req, res, next) {
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
```

### 服务器启动

```javascript
// bin/www - 服务器启动文件
#!/usr/bin/env node

var app = require('../app');
var debug = require('debug')('express:server');
var http = require('http');

var port = normalizePort(process.env.PORT || '3000');
app.set('port', port);

var server = http.createServer(app);

server.listen(port);
server.on('error', onError);
server.on('listening', onListening);
```

### 核心组件

1. **Application (app)**: Express 应用实例
2. **Request (req)**: HTTP 请求对象
3. **Response (res)**: HTTP 响应对象
4. **Router**: 路由处理器
5. **Middleware**: 中间件函数

---

## 路由系统详解

### 基础路由

```javascript
// GET 请求
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// POST 请求
app.post('/users', (req, res) => {
  res.json({ message: 'User created' });
});

// PUT 请求
app.put('/users/:id', (req, res) => {
  const userId = req.params.id;
  res.json({ message: `User ${userId} updated` });
});

// DELETE 请求
app.delete('/users/:id', (req, res) => {
  const userId = req.params.id;
  res.json({ message: `User ${userId} deleted` });
});
```

### 路由参数

```javascript
// 路由参数
app.get('/users/:userId', (req, res) => {
  const userId = req.params.userId;
  res.json({ userId });
});

// 查询参数
app.get('/search', (req, res) => {
  const query = req.query.q;
  const page = req.query.page || 1;
  res.json({ query, page });
});

// 正则表达式路由
app.get(/.*fly$/, (req, res) => {
  res.send('匹配以 fly 结尾的路径');
});
```

### 路由模块化

```javascript
// routes/users.js
const express = require('express');
const router = express.Router();

// 中间件 - 所有用户路由都会执行
router.use((req, res, next) => {
  console.log('Time:', Date.now());
  next();
});

// 用户列表
router.get('/', (req, res) => {
  res.send('User list');
});

// 用户详情
router.get('/:id', (req, res) => {
  const userId = req.params.id;
  res.send(`User ${userId}`);
});

// 创建用户
router.post('/', (req, res) => {
  res.send('Create user');
});

module.exports = router;

// app.js 中使用
const usersRouter = require('./routes/users');
app.use('/users', usersRouter);
```

### 路由链式调用

```javascript
app.route('/book')
  .get((req, res) => {
    res.send('Get a random book');
  })
  .post((req, res) => {
    res.send('Add a book');
  })
  .put((req, res) => {
    res.send('Update the book');
  });
```

---

## 中间件机制

### 中间件类型

1. **应用级中间件**: 绑定到 app 实例
2. **路由级中间件**: 绑定到 router 实例
3. **错误处理中间件**: 处理错误
4. **内置中间件**: Express 内置的中间件
5. **第三方中间件**: 社区提供的中间件

### 自定义中间件

```javascript
// 简单中间件
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date()}`);
  next();
};

app.use(logger);

// 带配置的中间件工厂
const auth = (options = {}) => {
  return (req, res, next) => {
    const token = req.headers.authorization;
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }
    
    // 验证 token
    if (options.validateToken(token)) {
      req.user = { id: 1, name: 'John' };
      next();
    } else {
      res.status(401).json({ error: 'Invalid token' });
    }
  };
};

app.use('/api', auth({ validateToken: (token) => token === 'valid' }));
```

### 常用内置中间件

```javascript
// 解析 JSON 请求体
app.use(express.json());

// 解析 URL 编码的请求体
app.use(express.urlencoded({ extended: false }));

// 静态文件服务
app.use(express.static('public'));

// Cookie 解析
const cookieParser = require('cookie-parser');
app.use(cookieParser());
```

### 第三方中间件

```javascript
// CORS 跨域处理
const cors = require('cors');
app.use(cors({
  origin: ['http://localhost:3000'],
  credentials: true
}));

// 请求限流
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 分钟
  max: 100 // 限制每个 IP 100 次请求
});
app.use(limiter);

// 安全头设置
const helmet = require('helmet');
app.use(helmet());

// 请求压缩
const compression = require('compression');
app.use(compression());
```

---

## 模板引擎

### EJS 模板引擎

```javascript
// 配置 EJS
const ejs = require('ejs');
app.engine('html', ejs.__express);
app.set('view engine', 'html');
app.set('views', path.join(__dirname, 'views'));

// 渲染模板
app.get('/', (req, res) => {
  res.render('index', { 
    title: 'Express',
    user: { name: 'John', age: 30 },
    items: ['Apple', 'Grape', 'Orange']
  });
});
```

### EJS 模板语法

```html
<!-- views/index.html -->
<!DOCTYPE html>
<html>
<head>
  <title><%= title %></title>
</head>
<body>
  <h1>Welcome to <%= title %></h1>
  
  <!-- 条件渲染 -->
  <% if (user) { %>
    <p>Hello, <%= user.name %>!</p>
  <% } else { %>
    <p>Please login</p>
  <% } %>
  
  <!-- 循环渲染 -->
  <ul>
    <% items.forEach(function(item) { %>
      <li><%= item %></li>
    <% }); %>
  </ul>
  
  <!-- 包含其他模板 -->
  <%- include('partials/footer') %>
</body>
</html>
```

---

## 错误处理

### 错误处理中间件

```javascript
// 404 错误处理
app.use((req, res, next) => {
  const error = new Error('Not Found');
  error.status = 404;
  next(error);
});

// 全局错误处理中间件
app.use((err, req, res, next) => {
  // 设置错误信息
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  
  // 渲染错误页面
  res.status(err.status || 500);
  res.render('error');
});
```

### 异步错误处理

```javascript
// 使用 try-catch 处理异步错误
app.get('/async', async (req, res, next) => {
  try {
    const data = await someAsyncOperation();
    res.json(data);
  } catch (error) {
    next(error);
  }
});

// 使用 Promise.catch
app.get('/promise', (req, res, next) => {
  someAsyncOperation()
    .then(data => res.json(data))
    .catch(next);
});

// 自定义异步错误处理中间件
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

app.get('/async-handler', asyncHandler(async (req, res) => {
  const data = await someAsyncOperation();
  res.json(data);
}));
```

### 自定义错误类

```javascript
// 自定义错误类
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;
    
    Error.captureStackTrace(this, this.constructor);
  }
}

// 使用自定义错误
app.get('/error', (req, res, next) => {
  const error = new AppError('This is a custom error', 400);
  next(error);
});
```

---

## 静态文件服务

### 基础静态文件服务

```javascript
// 静态文件服务
app.use(express.static('public'));

// 指定虚拟路径前缀
app.use('/static', express.static('public'));

// 多个静态文件目录
app.use('/assets', express.static('assets'));
app.use('/uploads', express.static('uploads'));
```

### 静态文件配置选项

```javascript
app.use('/static', express.static('public', {
  maxAge: '1d', // 缓存时间
  etag: true,   // 启用 ETag
  lastModified: true, // 启用 Last-Modified
  setHeaders: (res, path) => {
    if (path.endsWith('.html')) {
      res.setHeader('Cache-Control', 'no-cache');
    }
  }
}));
```

---

## 请求与响应处理

### 请求对象 (req)

```javascript
app.post('/data', (req, res) => {
  // 请求头信息
  const userAgent = req.get('User-Agent');
  const contentType = req.get('Content-Type');
  
  // 请求参数
  const queryParams = req.query;     // 查询参数
  const pathParams = req.params;     // 路径参数
  const bodyData = req.body;         // 请求体
  const cookies = req.cookies;       // Cookies
  
  // 请求信息
  const method = req.method;         // HTTP 方法
  const url = req.url;              // 请求 URL
  const protocol = req.protocol;    // 协议
  const secure = req.secure;        // 是否 HTTPS
  const ip = req.ip;                // 客户端 IP
  
  res.json({
    headers: { userAgent, contentType },
    params: { queryParams, pathParams, bodyData },
    info: { method, url, protocol, secure, ip }
  });
});
```

### 响应对象 (res)

```javascript
app.get('/response', (req, res) => {
  // 设置响应头
  res.set('Content-Type', 'application/json');
  res.set('X-Custom-Header', 'value');
  
  // 设置状态码
  res.status(200);
  
  // 发送响应
  res.json({ message: 'Success' });
  
  // 其他响应方法
  // res.send('Hello World');
  // res.redirect('/login');
  // res.download('/path/to/file.pdf');
  // res.render('template', { data });
});
```

### 文件上传处理

```javascript
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

// 单文件上传
app.post('/upload', upload.single('file'), (req, res) => {
  const file = req.file;
  res.json({ 
    filename: file.filename,
    originalname: file.originalname,
    size: file.size
  });
});

// 多文件上传
app.post('/upload-multiple', upload.array('files', 5), (req, res) => {
  const files = req.files;
  res.json({ 
    count: files.length,
    files: files.map(f => ({ filename: f.filename, size: f.size }))
  });
});
```

---

## 数据库集成

### MySQL 集成

```javascript
const mysql = require('mysql2/promise');

// 数据库连接池
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// 查询示例
app.get('/users', async (req, res, next) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM users');
    res.json(rows);
  } catch (error) {
    next(error);
  }
});
```

### Redis 集成

```javascript
const redis = require('redis');
const client = redis.createClient({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT
});

// 缓存中间件
const cache = (duration = 300) => {
  return async (req, res, next) => {
    const key = `cache:${req.originalUrl}`;
    
    try {
      const cached = await client.get(key);
      if (cached) {
        return res.json(JSON.parse(cached));
      }
      
      // 重写 res.json 以缓存响应
      const originalJson = res.json;
      res.json = function(data) {
        client.setex(key, duration, JSON.stringify(data));
        return originalJson.call(this, data);
      };
      
      next();
    } catch (error) {
      next();
    }
  };
};

app.get('/api/data', cache(600), async (req, res) => {
  const data = await fetchDataFromDatabase();
  res.json(data);
});
```

---

## 身份验证与授权

### JWT 身份验证

```javascript
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// 用户注册
app.post('/register', async (req, res, next) => {
  try {
    const { username, password } = req.body;
    
    // 密码加密
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // 保存用户到数据库
    const user = await User.create({ username, password: hashedPassword });
    
    res.status(201).json({ message: 'User created', userId: user.id });
  } catch (error) {
    next(error);
  }
});

// 用户登录
app.post('/login', async (req, res, next) => {
  try {
    const { username, password } = req.body;
    
    // 查找用户
    const user = await User.findOne({ where: { username } });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // 验证密码
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // 生成 JWT
    const token = jwt.sign(
      { userId: user.id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    res.json({ token });
  } catch (error) {
    next(error);
  }
});

// JWT 验证中间件
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }
  
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// 受保护的路由
app.get('/profile', authenticateToken, (req, res) => {
  res.json({ user: req.user });
});
```

---

## 日志与监控

### Winston 日志系统

```javascript
const winston = require('winston');

// 创建 logger
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' })
  ]
});

// 开发环境添加控制台输出
if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple()
  }));
}

// HTTP 请求日志中间件
const httpLogger = (req, res, next) => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.info('HTTP Request', {
      method: req.method,
      url: req.originalUrl,
      status: res.statusCode,
      duration: `${duration}ms`,
      ip: req.ip
    });
  });
  
  next();
};

app.use(httpLogger);
```

### Prometheus 监控

```javascript
const promClient = require('prom-client');

// 创建指标
const register = new promClient.Registry();
promClient.collectDefaultMetrics({ register });

const httpRequestsTotal = new promClient.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status_code'],
  registers: [register]
});

const httpRequestDuration = new promClient.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route'],
  buckets: [0.1, 0.5, 1, 2, 5],
  registers: [register]
});

// 监控中间件
const monitoringMiddleware = (req, res, next) => {
  const start = Date.now();
  const route = req.route ? req.route.path : req.path;
  
  res.on('finish', () => {
    const duration = (Date.now() - start) / 1000;
    
    httpRequestsTotal.inc({
      method: req.method,
      route,
      status_code: res.statusCode
    });
    
    httpRequestDuration.observe({
      method: req.method,
      route
    }, duration);
  });
  
  next();
};

app.use(monitoringMiddleware);

// 指标端点
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});
```

---

## 性能优化

### 缓存策略

```javascript
// 内存缓存
const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 600 }); // 10分钟过期

const cacheMiddleware = (duration = 600) => {
  return (req, res, next) => {
    const key = req.originalUrl;
    const cached = cache.get(key);
    
    if (cached) {
      return res.json(cached);
    }
    
    const originalJson = res.json;
    res.json = function(data) {
      cache.set(key, data, duration);
      return originalJson.call(this, data);
    };
    
    next();
  };
};

// 响应压缩
const compression = require('compression');
app.use(compression());

// 条件请求
app.get('/api/data', (req, res) => {
  const data = fetchData();
  const etag = generateETag(data);
  
  if (req.headers['if-none-match'] === etag) {
    return res.status(304).end();
  }
  
  res.set('ETag', etag);
  res.json(data);
});
```

### 连接池优化

```javascript
// 数据库连接池配置
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: 20,        // 连接池大小
  acquireTimeout: 60000,      // 获取连接超时
  timeout: 60000,             // 查询超时
  reconnect: true,            // 自动重连
  idleTimeout: 300000         // 空闲连接超时
});
```

---

## 安全最佳实践

### 安全中间件配置

```javascript
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

// 安全头设置
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"]
    }
  }
}));

// 请求限流
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,    // 15分钟
  max: 100,                    // 限制每个IP 100次请求
  message: 'Too many requests from this IP',
  standardHeaders: true,
  legacyHeaders: false
});

app.use('/api/', limiter);

// 登录限流
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,                      // 登录限制更严格
  skipSuccessfulRequests: true
});

app.post('/login', loginLimiter, (req, res) => {
  // 登录逻辑
});
```

### 输入验证

```javascript
const { body, validationResult } = require('express-validator');

// 用户注册验证
app.post('/register', [
  body('username')
    .isLength({ min: 3, max: 20 })
    .withMessage('Username must be 3-20 characters')
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage('Username can only contain letters, numbers, and underscores'),
  
  body('email')
    .isEmail()
    .withMessage('Must be a valid email')
    .normalizeEmail(),
  
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain at least one lowercase, one uppercase, and one number')
], (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  
  // 处理注册逻辑
});
```

---

## 部署与运维

### PM2 进程管理

```javascript
// ecosystem.config.js
module.exports = {
  apps: [{
    name: 'express-app',
    script: './bin/www',
    instances: 'max',           // 使用所有CPU核心
    exec_mode: 'cluster',       // 集群模式
    env: {
      NODE_ENV: 'development',
      PORT: 3000
    },
    env_production: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_file: './logs/combined.log',
    time: true,
    max_memory_restart: '1G',   // 内存超过1G重启
    node_args: '--max-old-space-size=1024',
    watch: false,               // 生产环境不监听文件变化
    restart_delay: 4000,
    max_restarts: 10,
    min_uptime: '10s'
  }]
};
```

### Docker 部署

```dockerfile
# Dockerfile
FROM node:16-alpine

WORKDIR /app

# 复制 package.json 和 package-lock.json
COPY package*.json ./

# 安装依赖
RUN npm ci --only=production

# 复制应用代码
COPY . .

# 创建非root用户
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nodejs -u 1001

# 更改文件所有权
RUN chown -R nodejs:nodejs /app
USER nodejs

EXPOSE 3000

CMD ["npm", "start"]
```

```yaml
# docker-compose.yml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DB_HOST=mysql
      - REDIS_HOST=redis
    depends_on:
      - mysql
      - redis
    restart: unless-stopped

  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: password
      MYSQL_DATABASE: myapp
    volumes:
      - mysql_data:/var/lib/mysql
    restart: unless-stopped

  redis:
    image: redis:alpine
    restart: unless-stopped

volumes:
  mysql_data:
```

### Nginx 反向代理

```nginx
# nginx.conf
upstream express_app {
    server app:3000;
}

server {
    listen 80;
    server_name yourdomain.com;

    # 重定向到 HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com;

    ssl_certificate /etc/ssl/certs/yourdomain.crt;
    ssl_certificate_key /etc/ssl/private/yourdomain.key;

    # 安全头
    add_header X-Frame-Options DENY;
    add_header X-Content-Type-Options nosniff;
    add_header X-XSS-Protection "1; mode=block";

    # 静态文件缓存
    location /static/ {
        alias /app/public/;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # API 代理
    location /api/ {
        proxy_pass http://express_app;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # 主应用代理
    location / {
        proxy_pass http://express_app;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## 测试策略

### 单元测试

```javascript
// tests/users.test.js
const request = require('supertest');
const app = require('../app');

describe('Users API', () => {
  test('GET /users should return user list', async () => {
    const response = await request(app)
      .get('/users')
      .expect(200);
    
    expect(Array.isArray(response.body)).toBe(true);
  });

  test('POST /users should create new user', async () => {
    const userData = {
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123'
    };

    const response = await request(app)
      .post('/users')
      .send(userData)
      .expect(201);

    expect(response.body.username).toBe(userData.username);
    expect(response.body.email).toBe(userData.email);
    expect(response.body).not.toHaveProperty('password');
  });
});
```

### 集成测试

```javascript
// tests/integration.test.js
const request = require('supertest');
const app = require('../app');

describe('Integration Tests', () => {
  test('User registration and login flow', async () => {
    // 注册用户
    const userData = {
      username: 'integrationuser',
      email: 'integration@example.com',
      password: 'password123'
    };

    await request(app)
      .post('/register')
      .send(userData)
      .expect(201);

    // 登录用户
    const loginResponse = await request(app)
      .post('/login')
      .send({
        username: userData.username,
        password: userData.password
      })
      .expect(200);

    expect(loginResponse.body.token).toBeDefined();

    // 访问受保护的路由
    const token = loginResponse.body.token;
    await request(app)
      .get('/profile')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
  });
});
```

### 测试配置

```json
// package.json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage"
  },
  "jest": {
    "testEnvironment": "node",
    "collectCoverageFrom": [
      "**/*.js",
      "!node_modules/**",
      "!coverage/**",
      "!bin/**",
      "!public/**",
      "!views/**"
    ],
    "coverageDirectory": "coverage",
    "coverageReporters": ["text", "lcov", "html"]
  }
}
```

---

## 项目结构最佳实践

### 推荐的项目结构

```
express-app/
├── bin/                    # 启动脚本
│   └── www
├── config/                 # 配置文件
│   ├── database.js
│   ├── redis.js
│   ├── logger.js
│   └── monitoring.js
├── controllers/            # 控制器
│   ├── authController.js
│   ├── userController.js
│   └── productController.js
├── middleware/             # 中间件
│   ├── auth.js
│   ├── validation.js
│   └── errorHandler.js
├── models/                 # 数据模型
│   ├── User.js
│   ├── Product.js
│   └── index.js
├── routes/                 # 路由定义
│   ├── index.js
│   ├── auth.js
│   ├── users.js
│   └── products.js
├── services/               # 业务逻辑
│   ├── authService.js
│   ├── userService.js
│   └── emailService.js
├── utils/                  # 工具函数
│   ├── helpers.js
│   ├── constants.js
│   └── validators.js
├── tests/                  # 测试文件
│   ├── unit/
│   ├── integration/
│   └── fixtures/
├── public/                 # 静态文件
│   ├── css/
│   ├── js/
│   └── images/
├── views/                  # 模板文件
│   ├── layouts/
│   ├── partials/
│   └── pages/
├── logs/                   # 日志文件
├── uploads/                # 上传文件
├── .env.example
├── .gitignore
├── app.js
├── package.json
├── ecosystem.config.js
├── Dockerfile
├── docker-compose.yml
└── README.md
```

### 环境配置

```javascript
// config/index.js
require('dotenv').config();

module.exports = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'myapp'
  },
  
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: process.env.REDIS_PORT || 6379,
    password: process.env.REDIS_PASSWORD || ''
  },
  
  jwt: {
    secret: process.env.JWT_SECRET || 'your-secret-key',
    expiresIn: process.env.JWT_EXPIRES_IN || '24h'
  }
};
```

---

## 📝 总结

Express.js 是一个强大而灵活的 Node.js Web 框架，通过掌握以上知识点，你可以构建高性能、安全、可维护的 Web 应用程序。

### 关键要点

1. **中间件架构**: 理解中间件的工作原理是掌握 Express 的关键
2. **路由设计**: 合理的路由设计有助于代码组织和维护
3. **错误处理**: 完善的错误处理机制提高应用稳定性
4. **安全防护**: 始终将安全放在首位，使用各种安全中间件
5. **性能优化**: 通过缓存、压缩、连接池等技术提升性能
6. **监控日志**: 完善的监控和日志系统便于问题排查
7. **测试覆盖**: 充分的测试保证代码质量
8. **部署运维**: 使用容器化和进程管理工具简化部署

### 学习路径建议

1. **基础阶段**: 掌握 Express 基础概念和核心 API
2. **进阶阶段**: 学习中间件、路由、错误处理等高级特性
3. **实战阶段**: 构建完整的应用，集成数据库、缓存等
4. **优化阶段**: 性能优化、安全加固、监控部署
5. **精通阶段**: 源码理解、架构设计、最佳实践

持续学习和实践是掌握 Express.js 的最佳途径。建议结合实际项目来加深理解，并关注社区最新发展和最佳实践。

---

## 📚 参考资源

- [Express.js 官方文档](https://expressjs.com/)
- [Node.js 官方文档](https://nodejs.org/docs/)
- [Express 中间件列表](https://github.com/expressjs/express/wiki#middleware)
- [安全最佳实践](https://expressjs.com/en/advanced/best-practice-security.html)
- [性能优化指南](https://expressjs.com/en/advanced/best-practice-performance.html)