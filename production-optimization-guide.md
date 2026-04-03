# 生产环境优化指南

## 目录
1. [性能优化](#性能优化)
2. [安全加固](#安全加固)
3. [资源管理](#资源管理)
4. [数据库优化](#数据库优化)
5. [缓存策略](#缓存策略)
6. [监控与告警](#监控与告警)

## 性能优化

### 1. Node.js 性能优化

#### 内存管理
```javascript
// 在启动脚本中设置内存限制
// package.json
{
  "scripts": {
    "start": "node --max-old-space-size=2048 --max-new-space-size=512 ./bin/www"
  }
}

// PM2配置
module.exports = {
  apps: [{
    name: 'express-app',
    script: './bin/www',
    node_args: '--max-old-space-size=2048',
    max_memory_restart: '2G'
  }]
};
```

#### 集群模式
```javascript
// 使用PM2集群模式
module.exports = {
  apps: [{
    name: 'express-app',
    script: './bin/www',
    instances: 'max',  // 使用所有CPU核心
    exec_mode: 'cluster'
  }]
};
```

#### 异步优化
```javascript
// 使用异步操作避免阻塞
const fs = require('fs').promises;

// 好的做法
async function readFile() {
  try {
    const data = await fs.readFile('file.txt', 'utf8');
    return data;
  } catch (error) {
    console.error('Error reading file:', error);
    throw error;
  }
}

// 避免同步操作
// ❌ 不好
const data = fs.readFileSync('file.txt', 'utf8');

// ✅ 好
const data = await fs.readFile('file.txt', 'utf8');
```

### 2. Express 中间件优化

#### 压缩响应
```javascript
const compression = require('compression');

app.use(compression({
  filter: (req, res) => {
    if (req.headers['x-no-compression']) {
      return false;
    }
    return compression.filter(req, res);
  },
  level: 6,
  threshold: 1024
}));
```

#### 静态文件缓存
```javascript
const express = require('express');
const path = require('path');

app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: '1y',
  etag: true,
  lastModified: true,
  setHeaders: (res, path) => {
    if (path.endsWith('.html')) {
      res.setHeader('Cache-Control', 'no-cache');
    }
  }
}));
```

#### 请求体大小限制
```javascript
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
```

### 3. Nginx 性能优化

#### 工作进程配置
```nginx
# /etc/nginx/nginx.conf
worker_processes auto;
worker_rlimit_nofile 65535;

events {
    worker_connections 4096;
    use epoll;
    multi_accept on;
}

http {
    # 启用Gzip压缩
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_comp_level 6;
    gzip_types
        text/plain
        text/css
        text/xml
        text/javascript
        application/javascript
        application/json
        application/xml+rss
        image/svg+xml;
    
    # 启用缓存
    proxy_cache_path /var/cache/nginx levels=1:2 keys_zone=app_cache:100m max_size=1g inactive=60m;
    
    # 连接优化
    keepalive_timeout 65;
    keepalive_requests 100;
    
    # 缓冲区优化
    client_body_buffer_size 128k;
    client_max_body_size 10m;
    client_header_buffer_size 1k;
    large_client_header_buffers 4 4k;
    output_buffers 1 32k;
    postpone_output 1460;
}
```

#### 反向代理优化
```nginx
location / {
    proxy_pass http://localhost:3000;
    proxy_http_version 1.1;
    proxy_set_header Connection "";
    
    # 缓存配置
    proxy_cache app_cache;
    proxy_cache_valid 200 5m;
    proxy_cache_key $scheme$proxy_host$request_uri;
    proxy_cache_bypass $http_cache_control;
    
    # 超时设置
    proxy_connect_timeout 60s;
    proxy_send_timeout 60s;
    proxy_read_timeout 60s;
    
    # 缓冲设置
    proxy_buffering on;
    proxy_buffer_size 4k;
    proxy_buffers 8 4k;
    proxy_busy_buffers_size 8k;
}
```

## 安全加固

### 1. HTTP安全头
```javascript
const helmet = require('helmet');

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'"],
      fontSrc: ["'self'"],
      objectSrc: ["'none'"],
      mediaSrc: ["'self'"],
      frameSrc: ["'none'"]
    }
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  },
  noSniff: true,
  frameguard: { action: 'deny' },
  xssFilter: true
}));
```

### 2. 速率限制
```javascript
const rateLimit = require('express-rate-limit');

// 通用速率限制
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15分钟
  max: 100, // 限制每个IP 100个请求
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    res.status(429).json({
      error: 'Too many requests',
      message: 'Please try again later'
    });
  }
});

app.use(limiter);

// API特定速率限制
const apiLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1分钟
  max: 30,
  message: 'Too many API requests'
});

app.use('/api/', apiLimiter);
```

### 3. 输入验证
```javascript
const { body, validationResult } = require('express-validator');

// 用户注册验证
app.post('/api/users/register', [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 8 }).matches(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])/),
  body('name').trim().isLength({ min: 2, max: 50 })
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // 处理注册逻辑
});
```

### 4. SQL注入防护
```javascript
const mysql = require('mysql2/promise');

// 使用参数化查询
async function getUserById(userId) {
  const connection = await pool.getConnection();
  try {
    const [rows] = await connection.execute(
      'SELECT * FROM users WHERE id = ?',
      [userId]
    );
    return rows[0];
  } finally {
    connection.release();
  }
}

// 使用ORM（如Sequelize）
const { User } = require('./models');

async function getUserById(userId) {
  return await User.findByPk(userId);
}
```

### 5. XSS防护
```javascript
const xss = require('xss');

// 清理用户输入
function sanitizeInput(input) {
  return xss(input, {
    whiteList: {},
    stripIgnoreTag: true,
    stripIgnoreTagBody: ['script']
  });
}

app.post('/api/comments', (req, res) => {
  const { content } = req.body;
  const sanitizedContent = sanitizeInput(content);
  // 保存清理后的内容
});
```

## 资源管理

### 1. 连接池配置
```javascript
// MySQL连接池
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 20,  // 根据服务器配置调整
  queueLimit: 0,
  acquireTimeout: 60000,
  timeout: 60000,
  reconnect: true,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0
});

// Redis连接池
const redis = require('redis');

const redisClient = redis.createClient({
  socket: {
    host: process.env.REDIS_HOST,
    port: process.env.REDIS_PORT,
    reconnectStrategy: (retries) => {
      if (retries > 10) {
        return new Error('Too many retries');
      }
      return retries * 100;
    }
  },
  password: process.env.REDIS_PASSWORD,
  maxRetriesPerRequest: 3,
  lazyConnect: true
});
```

### 2. 文件上传优化
```javascript
const multer = require('multer');
const path = require('path');

// 配置存储
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

// 文件过滤器
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|pdf|doc|docx/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb(new Error('Invalid file type'));
  }
};

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB
  },
  fileFilter: fileFilter
});

app.post('/api/upload', upload.single('file'), (req, res) => {
  res.json({ file: req.file });
});
```

### 3. 日志管理
```javascript
const winston = require('winston');
const path = require('path');

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  defaultMeta: { service: 'express-app' },
  transports: [
    // 错误日志
    new winston.transports.File({ 
      filename: path.join(__dirname, 'logs/error.log'), 
      level: 'error',
      maxsize: 5242880, // 5MB
      maxFiles: 5
    }),
    // 组合日志
    new winston.transports.File({ 
      filename: path.join(__dirname, 'logs/combined.log'),
      maxsize: 5242880,
      maxFiles: 5
    })
  ]
});

// 开发环境输出到控制台
if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple()
  }));
}

module.exports = logger;
```

## 数据库优化

### 1. 索引优化
```sql
-- 创建索引
CREATE INDEX idx_user_email ON users(email);
CREATE INDEX idx_product_category ON products(category_id);
CREATE INDEX idx_order_user ON orders(user_id);
CREATE INDEX idx_order_date ON orders(created_at);

-- 复合索引
CREATE INDEX idx_order_user_date ON orders(user_id, created_at);

-- 分析查询
EXPLAIN SELECT * FROM products WHERE category_id = 1 AND price > 100;
```

### 2. 查询优化
```javascript
// 使用分页
async function getProducts(page = 1, limit = 10) {
  const offset = (page - 1) * limit;
  const [rows] = await pool.execute(
    'SELECT * FROM products LIMIT ? OFFSET ?',
    [limit, offset]
  );
  return rows;
}

// 只选择需要的字段
async function getUserBasicInfo(userId) {
  const [rows] = await pool.execute(
    'SELECT id, name, email FROM users WHERE id = ?',
    [userId]
  );
  return rows[0];
}

// 使用JOIN代替多次查询
async function getUserWithOrders(userId) {
  const [rows] = await pool.execute(`
    SELECT u.*, o.id as order_id, o.total, o.created_at
    FROM users u
    LEFT JOIN orders o ON u.id = o.user_id
    WHERE u.id = ?
  `, [userId]);
  return rows;
}
```

### 3. 数据库配置优化
```ini
# MySQL配置优化 (my.cnf)
[mysqld]
# 连接设置
max_connections = 200
max_connect_errors = 100000

# 缓冲区设置
innodb_buffer_pool_size = 2G
innodb_log_file_size = 256M
innodb_flush_log_at_trx_commit = 2
innodb_flush_method = O_DIRECT

# 查询缓存
query_cache_size = 64M
query_cache_type = 1

# 慢查询日志
slow_query_log = 1
slow_query_log_file = /var/log/mysql/slow-query.log
long_query_time = 2

# 二进制日志
log_bin = /var/log/mysql/mysql-bin.log
expire_logs_days = 7
max_binlog_size = 100M
```

## 缓存策略

### 1. Redis缓存
```javascript
const redis = require('redis');
const client = redis.createClient();

// 缓存中间件
const cacheMiddleware = (duration = 3600) => {
  return async (req, res, next) => {
    const key = `cache:${req.originalUrl}`;
    
    try {
      const cached = await client.get(key);
      if (cached) {
        return res.json(JSON.parse(cached));
      }
      
      // 劫持res.json方法
      const originalJson = res.json.bind(res);
      res.json = async (data) => {
        await client.setEx(key, duration, JSON.stringify(data));
        return originalJson(data);
      };
      
      next();
    } catch (error) {
      next();
    }
  };
};

// 使用缓存
app.get('/api/products', cacheMiddleware(300), async (req, res) => {
  const products = await getProducts();
  res.json(products);
});
```

### 2. 应用级缓存
```javascript
const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 600, checkperiod: 120 });

// 缓存函数结果
function cachedFunction(key, fn, ttl = 600) {
  return async (...args) => {
    const cacheKey = `${key}:${JSON.stringify(args)}`;
    const cached = cache.get(cacheKey);
    
    if (cached) {
      return cached;
    }
    
    const result = await fn(...args);
    cache.set(cacheKey, result, ttl);
    return result;
  };
}

// 使用缓存
const getUser = cachedFunction('user', async (userId) => {
  return await db.getUserById(userId);
}, 300);
```

### 3. HTTP缓存
```javascript
// 设置缓存头
app.get('/api/static-data', (req, res) => {
  res.set('Cache-Control', 'public, max-age=3600');
  res.set('ETag', 'some-etag-value');
  
  const data = getStaticData();
  res.json(data);
});

// 条件请求
app.get('/api/data', (req, res) => {
  const data = getData();
  const etag = generateETag(data);
  
  if (req.headers['if-none-match'] === etag) {
    return res.status(304).end();
  }
  
  res.set('ETag', etag);
  res.json(data);
});
```

## 监控与告警

### 1. 应用监控
```javascript
const promClient = require('prom-client');

// 创建指标
const httpRequestDuration = new promClient.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [0.1, 0.5, 1, 1.5, 2, 5]
});

const httpRequestsTotal = new promClient.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status_code']
});

// 中间件
app.use((req, res, next) => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = (Date.now() - start) / 1000;
    const route = req.route ? req.route.path : req.path;
    
    httpRequestDuration.observe(
      { method: req.method, route, status_code: res.statusCode },
      duration
    );
    
    httpRequestsTotal.inc(
      { method: req.method, route, status_code: res.statusCode }
    );
  });
  
  next();
});

// 指标端点
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', promClient.register.contentType);
  res.end(await promClient.register.metrics());
});
```

### 2. 健康检查
```javascript
app.get('/health', async (req, res) => {
  const health = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    checks: {}
  };
  
  try {
    // 检查数据库连接
    const dbConnection = await pool.getConnection();
    await dbConnection.ping();
    dbConnection.release();
    health.checks.database = 'ok';
  } catch (error) {
    health.status = 'unhealthy';
    health.checks.database = 'error';
  }
  
  try {
    // 检查Redis连接
    await client.ping();
    health.checks.redis = 'ok';
  } catch (error) {
    health.status = 'unhealthy';
    health.checks.redis = 'error';
  }
  
  const statusCode = health.status === 'healthy' ? 200 : 503;
  res.status(statusCode).json(health);
});
```

### 3. 错误处理
```javascript
// 全局错误处理
app.use((err, req, res, next) => {
  logger.error('Unhandled error:', {
    error: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    ip: req.ip
  });
  
  // 生产环境不暴露错误详情
  const isDevelopment = process.env.NODE_ENV === 'development';
  
  res.status(err.status || 500).json({
    error: {
      message: isDevelopment ? err.message : 'Internal Server Error',
      ...(isDevelopment && { stack: err.stack })
    }
  });
});

// 404处理
app.use((req, res) => {
  res.status(404).json({
    error: {
      message: 'Not Found',
      path: req.path
    }
  });
});
```

### 4. 告警配置
```javascript
// 使用nodemailer发送告警邮件
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

async function sendAlert(subject, message) {
  await transporter.sendMail({
    from: process.env.SMTP_USER,
    to: 'admin@example.com',
    subject: `[ALERT] ${subject}`,
    text: message
  });
}

// 在关键错误时发送告警
app.use((err, req, res, next) => {
  if (err.status >= 500) {
    sendAlert(
      'Application Error',
      `Error: ${err.message}\nURL: ${req.url}\nTime: ${new Date()}`
    );
  }
  next(err);
});
```

## 总结

通过以上优化措施，可以显著提升生产环境的性能、安全性和稳定性：

1. **性能优化**: 使用集群模式、压缩、缓存等提升响应速度
2. **安全加固**: 实施安全头、速率限制、输入验证等保护措施
3. **资源管理**: 优化连接池、文件上传、日志管理等资源使用
4. **数据库优化**: 创建索引、优化查询、配置数据库参数
5. **缓存策略**: 使用Redis、应用缓存、HTTP缓存减少数据库压力
6. **监控告警**: 实施健康检查、指标收集、错误告警等监控机制

建议根据实际业务需求和服务器配置，逐步实施这些优化措施，并持续监控效果。