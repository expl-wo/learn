# Express 后端部署指南

## 📋 目录

1. [部署方式对比](#部署方式对比)
2. [服务器准备](#服务器准备)
3. [方式一：传统部署](#方式一传统部署)
4. [方式二：Docker 部署](#方式二docker-部署)
5. [方式三：PM2 部署](#方式三pm2-部署)
6. [方式四：自动化部署](#方式四自动化部署)
7. [生产环境优化](#生产环境优化)
8. [监控和日志](#监控和日志)
9. [故障排除](#故障排除)

---

## 部署方式对比

| 部署方式 | 优点 | 缺点 | 适用场景 |
|---------|------|------|---------|
| **传统部署** | 简单直接 | 手动操作多 | 小型项目、测试环境 |
| **Docker 部署** | 环境一致、易迁移 | 需要学习 Docker | 微服务、容器化项目 |
| **PM2 部署** | 自动重启、负载均衡 | 需要额外工具 | 生产环境推荐 |
| **自动化部署** | 高效、减少错误 | 配置复杂 | 大型项目、团队协作 |

---

## 服务器准备

### 1. 系统要求

#### 硬件配置
```
最低配置：
- CPU: 1 核
- 内存: 512MB
- 磁盘: 10GB

推荐配置：
- CPU: 2+ 核
- 内存: 2GB+
- 磁盘: 20GB+
```

#### 软件环境
```bash
# 检查系统版本
cat /etc/os-release

# 检查已安装的软件
node --version          # Node.js >= 14.0.0
npm --version           # npm >= 6.0.0
git --version           # Git
nginx -v                # Nginx（可选）
```

### 2. 创建部署用户

```bash
# 创建部署用户
sudo adduser deployer
sudo usermod -aG sudo deployer

# 切换到部署用户
su - deployer
```

### 3. 安装必要软件

```bash
# 更新系统
sudo apt update && sudo apt upgrade -y

# 安装 Node.js（使用 nvm）
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.bashrc
nvm install 18
nvm use 18

# 安装 PM2
npm install -g pm2

# 安装 Nginx
sudo apt install nginx -y

# 安装 Git
sudo apt install git -y

# 安装其他工具
sudo apt install curl wget vim htop -y
```

---

## 方式一：传统部署

### 1. 部署流程

#### 步骤 1：克隆代码

```bash
# 创建项目目录
mkdir -p ~/projects
cd ~/projects

# 克隆代码
git clone https://github.com/yourusername/express-app.git
cd express-app
```

#### 步骤 2：安装依赖

```bash
# 安装后端依赖
npm install --production

# 构建前端（如果需要）
cd frontend
npm install
npm run build
cd ..
```

#### 步骤 3：配置环境变量

```bash
# 创建 .env 文件
cp .env.example .env

# 编辑环境变量
vim .env
```

`.env` 配置示例：
```env
# 服务器配置
NODE_ENV=production
PORT=3000

# 数据库配置（如果使用）
DB_HOST=localhost
DB_PORT=3306
DB_USER=app_user
DB_PASSWORD=your_secure_password
DB_NAME=express_db

# Redis 配置（如果使用）
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=your_redis_password

# 其他配置
JWT_SECRET=your_jwt_secret_key
UPLOAD_DIR=/app/uploads
LOG_LEVEL=info
```

#### 步骤 4：启动应用

```bash
# 使用 node 直接启动（不推荐）
node bin/www

# 使用 nodemon 启动（开发环境）
nodemon bin/www
```

#### 步骤 5：使用 Systemd 管理服务

创建服务文件 `/etc/systemd/system/express-app.service`：

```ini
[Unit]
Description=Express Application
After=network.target

[Service]
Type=simple
User=deployer
WorkingDirectory=/home/deployer/projects/express-app
Environment=NODE_ENV=production
ExecStart=/home/deployer/.nvm/versions/node/v18.18.0/bin/node /home/deployer/projects/express-app/bin/www
Restart=on-failure
RestartSec=10
StandardOutput=syslog
StandardError=syslog
SyslogIdentifier=express-app

[Install]
WantedBy=multi-user.target
```

启用和启动服务：

```bash
# 重新加载 systemd
sudo systemctl daemon-reload

# 启用开机自启
sudo systemctl enable express-app

# 启动服务
sudo systemctl start express-app

# 查看服务状态
sudo systemctl status express-app

# 查看服务日志
sudo journalctl -u express-app -f
```

### 2. 使用 Nginx 反向代理

#### 创建 Nginx 配置

`/etc/nginx/sites-available/express-app`：

```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;

    # 重定向到 HTTPS（可选）
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name your-domain.com www.your-domain.com;

    # SSL 证书配置
    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;

    # 安全头
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

    # 静态资源缓存
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|woff|woff2|ttf|svg)$ {
        root /home/deployer/projects/express-app/public;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

    # 前端静态文件
    location / {
        root /home/deployer/projects/express-app/frontend/dist;
        try_files $uri $uri/ /index.html;
    }

    # API 代理
    location /api/ {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        # 超时设置
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # 健康检查
    location /health {
        access_log off;
        return 200 "healthy\n";
        add_header Content-Type text/plain;
    }
}
```

#### 启用配置

```bash
# 创建软链接
sudo ln -s /etc/nginx/sites-available/express-app /etc/nginx/sites-enabled/

# 测试配置
sudo nginx -t

# 重启 Nginx
sudo systemctl restart nginx
```

#### 配置 SSL（使用 Let's Encrypt）

```bash
# 安装 Certbot
sudo apt install certbot python3-certbot-nginx -y

# 获取 SSL 证书
sudo certbot --nginx -d your-domain.com -d www.your-domain.com

# 自动续期
sudo certbot renew --dry-run
```

---

## 方式二：Docker 部署

### 1. Docker 环境准备

```bash
# 安装 Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# 安装 Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# 将用户添加到 docker 组
sudo usermod -aG docker $USER
newgrp docker
```

### 2. 项目配置已就绪

你的项目已经包含了完整的 Docker 配置：
- `Dockerfile` - Docker 镜像构建配置
- `docker-compose.yml` - 多服务编排配置
- `nginx.conf` - Nginx 配置

### 3. 构建和启动

```bash
# 进入项目目录
cd ~/projects/express-app

# 构建镜像
docker-compose build

# 启动所有服务
docker-compose up -d

# 查看服务状态
docker-compose ps

# 查看日志
docker-compose logs -f app
```

### 4. Docker 管理命令

```bash
# 停止服务
docker-compose stop

# 启动服务
docker-compose start

# 重启服务
docker-compose restart app

# 停止并删除容器
docker-compose down

# 停止并删除容器和数据卷
docker-compose down -v

# 查看资源使用
docker stats

# 进入容器
docker-compose exec app sh
```

### 5. 数据持久化

`docker-compose.yml` 已配置数据卷：

```yaml
volumes:
  mysql_data:
  redis_data:
  app_data:
  uploads:
    - ./uploads:/app/uploads
  logs:
    - ./logs:/app/logs
```

### 6. 网络配置

```yaml
networks:
  app-network:
    driver: bridge
    ipam:
      config:
        - subnet: 172.20.0.0/16
```

---

## 方式三：PM2 部署（推荐）

### 1. PM2 优势

- ✅ 进程管理
- ✅ 自动重启
- ✅ 集群模式（负载均衡）
- ✅ 日志管理
- ✅ 监控面板

### 2. PM2 配置

你的项目已经包含 `ecosystem.config.js`：

```javascript
module.exports = {
  apps: [{
    name: 'express-app',
    script: './bin/www',
    instances: 'max',           // 根据 CPU 核心数自动创建实例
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
    max_memory_restart: '1G',
    node_args: '--max-old-space-size=1024',
    watch: false,
    ignore_watch: ['node_modules', 'logs', 'public'],
    restart_delay: 4000,
    max_restarts: 10,
    min_uptime: '10s'
  }]
};
```

### 3. PM2 部署步骤

```bash
# 1. 克隆代码
git clone https://github.com/yourusername/express-app.git
cd express-app

# 2. 安装依赖
npm install --production

# 3. 构建前端
cd frontend
npm install
npm run build
cd ..

# 4. 配置环境变量
cp .env.example .env
vim .env

# 5. 启动应用（开发环境）
pm2 start ecosystem.config.js --env development

# 启动应用（生产环境）
pm2 start ecosystem.config.js --env production
```

### 4. PM2 常用命令

```bash
# 查看应用列表
pm2 list

# 查看应用详情
pm2 show express-app

# 查看日志
pm2 logs express-app

# 实时查看日志
pm2 logs express-app --lines 100

# 重启应用
pm2 restart express-app

# 停止应用
pm2 stop express-app

# 删除应用
pm2 delete express-app

# 重启所有应用
pm2 restart all

# 保存 PM2 配置
pm2 save

# 设置开机自启
pm2 startup

# 监控面板
pm2 monit
```

### 5. PM2 Web 监控

```bash
# 安装 PM2 Plus（可选）
pm2 plus

# 启动 Web 界面
pm2 web
```

---

## 方式四：自动化部署

### 1. 使用项目部署脚本

你的项目包含完整的部署脚本 `scripts/deploy.sh`：

```bash
# 使用方法
./scripts/deploy.sh [环境] [分支]

# 示例
./scripts/deploy.sh production main
./scripts/deploy.sh staging develop
```

### 2. 脚本功能

脚本会自动执行以下步骤：

1. ✅ 检查环境（root 用户检查、命令检查）
2. ✅ 创建备份
3. ✅ 更新代码（Git 拉取）
4. ✅ 安装依赖
5. ✅ 配置环境变量
6. ✅ 构建应用
7. ✅ 数据库迁移
8. ✅ 重启应用（PM2）
9. ✅ 配置 Nginx
10. ✅ 健康检查
11. ✅ 清理旧日志

### 3. Git Hook 自动部署

配置服务器接收 Git 推送：

#### 创建 Git Hook

```bash
# 在服务器上创建裸仓库
mkdir -p ~/git/express-app.git
cd ~/git/express-app.git
git --bare init

# 创建 post-receive hook
cat > hooks/post-receive << 'EOF'
#!/bin/bash
echo "Received push, deploying..."

# 部署应用
cd ~/projects/express-app
git --work-tree ~/projects/express-app --git-dir ~/git/express-app.git checkout -f

# 重新安装依赖和重启
npm install --production
pm2 restart express-app

echo "Deployment completed!"
EOF

chmod +x hooks/post-receive
```

#### 本地配置远程仓库

```bash
# 添加远程仓库
git remote add production deployer@your-server:~/git/express-app.git

# 推送代码
git push production main
```

### 4. CI/CD 自动部署

#### GitHub Actions 示例

创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
    - name: Deploy to server
      uses: appleboy/ssh-action@master
      with:
        host: ${{ secrets.SERVER_HOST }}
        username: ${{ secrets.SERVER_USER }}
        key: ${{ secrets.SSH_PRIVATE_KEY }}
        script: |
          cd ~/projects/express-app
          git pull origin main
          npm install --production
          pm2 restart express-app
```

---

## 生产环境优化

### 1. Node.js 性能优化

#### 集群模式

```javascript
// ecosystem.config.js
module.exports = {
  apps: [{
    instances: 'max',           // 根据 CPU 核心数
    exec_mode: 'cluster',       // 集群模式
    // ...
  }]
};
```

#### 内存限制

```javascript
max_memory_restart: '1G',
node_args: '--max-old-space-size=1024',
```

### 2. 数据库优化

#### 连接池配置

```javascript
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,        // 连接池大小
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0
});
```

#### 查询优化

```javascript
// 使用索引
CREATE INDEX idx_articles_category ON articles(category);
CREATE INDEX idx_articles_date ON articles(created_at);

// 分页查询
const articles = await db.query(`
  SELECT * FROM articles
  WHERE status = 'published'
  ORDER BY created_at DESC
  LIMIT ? OFFSET ?
`, [limit, offset]);
```

### 3. 缓存优化

#### Redis 缓存

```javascript
const redis = require('redis');
const client = redis.createClient();

// 缓存中间件
const cacheMiddleware = async (req, res, next) => {
  const key = req.originalUrl;

  try {
    const cached = await client.get(key);
    if (cached) {
      return res.json(JSON.parse(cached));
    }
    next();
  } catch (error) {
    next();
  }
};

// 设置缓存
const setCache = (key, data, ttl = 3600) => {
  client.setex(key, ttl, JSON.stringify(data));
};
```

### 4. 日志优化

#### Winston 日志配置

```javascript
const winston = require('winston');

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ 
      filename: 'logs/error.log', 
      level: 'error' 
    }),
    new winston.transports.File({ 
      filename: 'logs/combined.log' 
    }),
    new winston.transports.Console({
      format: winston.format.simple()
    })
  ]
});
```

### 5. 安全优化

#### 安全中间件

```javascript
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const cors = require('cors');

// 使用 Helmet
app.use(helmet());

// CORS 配置
app.use(cors({
  origin: process.env.CORS_ORIGIN,
  credentials: true
}));

// 速率限制
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 分钟
  max: 100 // 限制 100 个请求
});
app.use('/api/', limiter);
```

#### 环境变量保护

```javascript
// 不要硬编码敏感信息
const config = {
  jwtSecret: process.env.JWT_SECRET,
  dbPassword: process.env.DB_PASSWORD,
  redisPassword: process.env.REDIS_PASSWORD
};

// 验证必要的环境变量
const requiredEnvVars = ['JWT_SECRET', 'DB_PASSWORD'];
requiredEnvVars.forEach(envVar => {
  if (!process.env[envVar]) {
    throw new Error(`Missing required environment variable: ${envVar}`);
  }
});
```

---

## 监控和日志

### 1. PM2 监控

```bash
# 实时监控
pm2 monit

# 查看详细日志
pm2 logs express-app --lines 200

# 查看错误日志
pm2 logs express-app --err

# 导出日志
pm2 logs express-app --nostream > express-app.log
```

### 2. 应用健康检查

```javascript
// 添加健康检查端点
app.get('/health', async (req, res) => {
  try {
    // 检查数据库连接
    await db.query('SELECT 1');

    // 检查 Redis 连接
    await redis.ping();

    res.status(200).json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    });
  } catch (error) {
    res.status(503).json({
      status: 'unhealthy',
      error: error.message
    });
  }
});
```

### 3. Nginx 日志

```nginx
# 访问日志格式
log_format main '$remote_addr - $remote_user [$time_local] "$request" '
                '$status $body_bytes_sent "$http_referer" '
                '"$http_user_agent" "$http_x_forwarded_for"';

access_log /var/log/nginx/express-app.access.log main;
error_log /var/log/nginx/express-app.error.log warn;
```

### 4. Docker 日志

```bash
# 查看容器日志
docker logs express-app

# 实时查看日志
docker logs -f express-app

# 查看最近 100 行
docker logs --tail 100 express-app
```

---

## 故障排除

### 1. 应用无法启动

```bash
# 检查端口占用
netstat -tlnp | grep :3000
lsof -i :3000

# 检查进程
ps aux | grep node
pm2 list

# 查看应用日志
pm2 logs express-app --lines 100

# 检查环境变量
pm2 env 0
```

### 2. Nginx 配置问题

```bash
# 测试 Nginx 配置
sudo nginx -t

# 查看 Nginx 错误日志
sudo tail -f /var/log/nginx/error.log

# 重启 Nginx
sudo systemctl restart nginx
sudo systemctl status nginx
```

### 3. 数据库连接问题

```bash
# 检查数据库状态
sudo systemctl status mysql

# 测试数据库连接
mysql -u app_user -p -h localhost express_db

# 查看数据库日志
sudo tail -f /var/log/mysql/error.log
```

### 4. 内存溢出

```javascript
// 增加内存限制
// ecosystem.config.js
node_args: '--max-old-space-size=2048',  // 2GB

// 或启动时指定
node --max-old-space-size=2048 bin/www
```

### 5. 性能问题

```bash
# 使用 Node.js 性能分析
node --prof bin/www

# 使用 clinic.js
npm install -g clinic
clinic doctor -- node bin/www
```

---

## 快速部署检查清单

### 部署前检查

- [ ] 服务器环境已准备（Node.js、Nginx、PM2）
- [ ] 数据库已配置并运行
- [ ] 环境变量已正确配置
- [ ] SSL 证书已配置（生产环境）
- [ ] 防火墙规则已设置
- [ ] 备份策略已制定

### 部署后检查

- [ ] 应用进程正在运行
- [ ] 健康检查端点正常
- [ ] API 接口正常响应
- [ ] 静态资源正常加载
- [ ] 日志正常输出
- [ ] 性能指标正常
- [ ] 安全配置已生效

---

## 总结

### 推荐部署方案

| 场景 | 推荐方案 |
|------|---------|
| 开发环境 | 直接启动 + Vite 代理 |
| 测试环境 | Docker Compose |
| 生产环境 | PM2 + Nginx + SSL |
| 微服务 | Kubernetes |

### 关键要点

1. **环境一致性**：使用 Docker 确保开发和生产环境一致
2. **自动重启**：使用 PM2 确保应用高可用
3. **负载均衡**：使用集群模式提高性能
4. **监控告警**：配置日志和监控及时发现问题
5. **安全加固**：使用 SSL、安全头、速率限制
6. **备份策略**：定期备份数据库和配置
7. **CI/CD**：使用自动化部署减少人为错误

---

## 参考资源

- [Express 官方文档](https://expressjs.com/)
- [PM2 官方文档](https://pm2.keymetrics.io/)
- [Docker 官方文档](https://docs.docker.com/)
- [Nginx 官方文档](https://nginx.org/en/docs/)
- [Node.js 最佳实践](https://nodejs.org/en/docs/guides/simple-profiling/)
