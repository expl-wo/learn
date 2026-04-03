# Web服务器构建与部署完整指南

## 目录
1. [项目结构分析](#项目结构分析)
2. [本地开发环境搭建](#本地开发环境搭建)
3. [服务器环境准备](#服务器环境准备)
4. [部署方式选择](#部署方式选择)
5. [生产环境配置](#生产环境配置)
6. [监控与维护](#监控与维护)

## 项目结构分析

基于现有的Express项目，我们有一个标准的Node.js web应用结构：

```
express/
├── app.js              # 主应用文件
├── package.json        # 依赖管理
├── bin/
│   └── www            # 服务器启动文件
├── routes/            # 路由定义
│   ├── index.js
│   ├── users.js
│   └── dataView.js
├── views/             # 视图模板
├── public/            # 静态资源
└── server/            # API服务
    └── api.js
```

### 当前项目特点
- 使用Express.js框架
- 支持EJS模板引擎
- 包含基础路由和API
- 端口：3000（可配置）

## 本地开发环境搭建

### 1. 环境要求
```bash
# Node.js版本要求
node --version  # 建议 >= 14.0.0
npm --version   # 建议 >= 6.0.0
```

### 2. 项目初始化
```bash
# 进入项目目录
cd express

# 安装依赖
npm install

# 启动开发服务器
npm start
```

### 3. 开发环境优化
创建开发配置文件：

```javascript
// config/development.js
module.exports = {
  port: process.env.PORT || 3000,
  env: 'development',
  database: {
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: '',
    database: 'dev_db'
  },
  cors: {
    origin: ['http://localhost:3000', 'http://localhost:8080'],
    credentials: true
  },
  logging: {
    level: 'debug',
    format: 'dev'
  }
};
```

## 服务器环境准备

### 1. 系统要求
- **操作系统**: Ubuntu 20.04+ / CentOS 8+ / Amazon Linux 2
- **内存**: 最低 1GB，推荐 2GB+
- **存储**: 最低 10GB，推荐 20GB+
- **网络**: 公网IP，开放必要端口

### 2. 基础软件安装

#### Ubuntu/Debian
```bash
# 更新系统
sudo apt update && sudo apt upgrade -y

# 安装Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 安装PM2进程管理器
sudo npm install -g pm2

# 安装Nginx
sudo apt install nginx -y

# 安装Git
sudo apt install git -y
```

#### CentOS/RHEL
```bash
# 更新系统
sudo yum update -y

# 安装Node.js
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs

# 安装PM2
sudo npm install -g pm2

# 安装Nginx
sudo yum install nginx -y

# 安装Git
sudo yum install git -y
```

### 3. 防火墙配置

#### Ubuntu (UFW)
```bash
# 开放必要端口
sudo ufw allow 22    # SSH
sudo ufw allow 80    # HTTP
sudo ufw allow 443   # HTTPS
sudo ufw allow 3000  # 应用端口（可选）

# 启用防火墙
sudo ufw enable
```

#### CentOS (firewalld)
```bash
# 开放端口
sudo firewall-cmd --permanent --add-service=ssh
sudo firewall-cmd --permanent --add-service=http
sudo firewall-cmd --permanent --add-service=https
sudo firewall-cmd --permanent --add-port=3000/tcp

# 重载防火墙
sudo firewall-cmd --reload
```

## 部署方式选择

### 方式1：传统部署（PM2 + Nginx）

#### 1. 代码部署
```bash
# 克隆代码到服务器
git clone <your-repo-url> /var/www/myapp
cd /var/www/myapp

# 安装依赖
npm install --production

# 配置环境变量
cp .env.example .env
nano .env
```

#### 2. PM2配置
创建 `ecosystem.config.js`：

```javascript
module.exports = {
  apps: [{
    name: 'myapp',
    script: './bin/www',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_file: './logs/combined.log',
    time: true,
    max_memory_restart: '1G',
    node_args: '--max-old-space-size=1024'
  }]
};
```

#### 3. 启动应用
```bash
# 创建日志目录
mkdir -p logs

# 启动应用
pm2 start ecosystem.config.js

# 保存PM2配置
pm2 save

# 设置开机自启
pm2 startup
```

#### 4. Nginx配置
创建 `/etc/nginx/sites-available/myapp`：

```nginx
server {
    listen 80;
    server_name your-domain.com;

    # 重定向到HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name your-domain.com;

    # SSL证书配置
    ssl_certificate /path/to/your/certificate.crt;
    ssl_certificate_key /path/to/your/private.key;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-RSA-AES256-GCM-SHA512:DHE-RSA-AES256-GCM-SHA512;

    # 安全头
    add_header X-Frame-Options DENY;
    add_header X-Content-Type-Options nosniff;
    add_header X-XSS-Protection "1; mode=block";

    # 静态文件缓存
    location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # 代理到Node.js应用
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Gzip压缩
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;
}
```

启用站点：
```bash
sudo ln -s /etc/nginx/sites-available/myapp /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 方式2：Docker部署

#### 1. 创建Dockerfile
```dockerfile
FROM node:18-alpine

# 设置工作目录
WORKDIR /app

# 复制package文件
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

# 暴露端口
EXPOSE 3000

# 启动应用
CMD ["node", "bin/www"]
```

#### 2. 创建docker-compose.yml
```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - PORT=3000
    restart: unless-stopped
    volumes:
      - ./logs:/app/logs
    networks:
      - app-network

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - app
    restart: unless-stopped
    networks:
      - app-network

networks:
  app-network:
    driver: bridge
```

#### 3. 部署命令
```bash
# 构建并启动
docker-compose up -d

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down
```

## 生产环境配置

### 1. 环境变量配置
创建 `.env` 文件：

```bash
# 应用配置
NODE_ENV=production
PORT=3000
APP_NAME=MyWebApp

# 数据库配置
DB_HOST=localhost
DB_PORT=3306
DB_USER=app_user
DB_PASSWORD=secure_password
DB_NAME=production_db

# Redis配置
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=redis_password

# JWT配置
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=24h

# 邮件配置
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# 文件上传配置
UPLOAD_PATH=/var/www/uploads
MAX_FILE_SIZE=10485760

# 日志配置
LOG_LEVEL=info
LOG_FILE=./logs/app.log
```

### 2. 数据库配置
```javascript
// config/database.js
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  acquireTimeout: 60000,
  timeout: 60000,
  reconnect: true
});

module.exports = pool;
```

### 3. 日志配置
```javascript
// config/logger.js
const winston = require('winston');
const path = require('path');

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  defaultMeta: { service: 'myapp' },
  transports: [
    new winston.transports.File({ 
      filename: path.join(__dirname, '../logs/error.log'), 
      level: 'error' 
    }),
    new winston.transports.File({ 
      filename: path.join(__dirname, '../logs/combined.log') 
    })
  ]
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple()
  }));
}

module.exports = logger;
```

## 监控与维护

### 1. PM2监控
```bash
# 查看应用状态
pm2 status

# 查看实时日志
pm2 logs

# 查看监控面板
pm2 monit

# 重启应用
pm2 restart myapp

# 重载应用（零停机）
pm2 reload myapp
```

### 2. 系统监控脚本
创建 `scripts/monitor.sh`：

```bash
#!/bin/bash

# 检查应用状态
check_app() {
    if pm2 list | grep -q "myapp.*online"; then
        echo "$(date): 应用运行正常"
    else
        echo "$(date): 应用异常，尝试重启"
        pm2 restart myapp
        # 发送告警邮件或短信
    fi
}

# 检查磁盘空间
check_disk() {
    USAGE=$(df / | awk 'NR==2 {print $5}' | sed 's/%//')
    if [ $USAGE -gt 80 ]; then
        echo "$(date): 磁盘空间不足: ${USAGE}%"
        # 清理日志文件
        find /var/www/myapp/logs -name "*.log" -mtime +7 -delete
    fi
}

# 检查内存使用
check_memory() {
    MEMORY=$(free | awk 'NR==2{printf "%.2f", $3*100/$2}')
    if (( $(echo "$MEMORY > 80" | bc -l) )); then
        echo "$(date): 内存使用过高: ${MEMORY}%"
        pm2 restart myapp
    fi
}

# 执行检查
check_app
check_disk
check_memory
```

### 3. 自动备份脚本
创建 `scripts/backup.sh`：

```bash
#!/bin/bash

BACKUP_DIR="/var/backups/myapp"
DATE=$(date +%Y%m%d_%H%M%S)
APP_DIR="/var/www/myapp"

# 创建备份目录
mkdir -p $BACKUP_DIR

# 备份应用代码
tar -czf $BACKUP_DIR/app_$DATE.tar.gz -C $APP_DIR .

# 备份数据库
mysqldump -u $DB_USER -p$DB_PASSWORD $DB_NAME > $BACKUP_DIR/db_$DATE.sql

# 删除7天前的备份
find $BACKUP_DIR -name "*.tar.gz" -mtime +7 -delete
find $BACKUP_DIR -name "*.sql" -mtime +7 -delete

echo "$(date): 备份完成"
```

### 4. 定时任务配置
```bash
# 编辑crontab
crontab -e

# 添加定时任务
# 每5分钟检查应用状态
*/5 * * * * /var/www/myapp/scripts/monitor.sh

# 每天凌晨2点备份
0 2 * * * /var/www/myapp/scripts/backup.sh

# 每周重启应用
0 3 * * 0 pm2 restart myapp
```

## 安全配置

### 1. SSL证书配置
```bash
# 使用Let's Encrypt获取免费SSL证书
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com

# 自动续期
sudo crontab -e
# 添加：0 12 * * * /usr/bin/certbot renew --quiet
```

### 2. 安全加固
```bash
# 禁用root SSH登录
sudo nano /etc/ssh/sshd_config
# 修改：PermitRootLogin no

# 配置fail2ban防止暴力破解
sudo apt install fail2ban
sudo systemctl enable fail2ban
sudo systemctl start fail2ban
```

## 性能优化

### 1. Node.js优化
```javascript
// 在package.json中添加
"scripts": {
  "start": "node --max-old-space-size=1024 bin/www",
  "cluster": "pm2 start ecosystem.config.js -i max"
}
```

### 2. Nginx优化
```nginx
# 在nginx.conf中添加
worker_processes auto;
worker_connections 1024;

# 启用缓存
proxy_cache_path /var/cache/nginx levels=1:2 keys_zone=app_cache:10m max_size=1g inactive=60m;

location / {
    proxy_cache app_cache;
    proxy_cache_valid 200 5m;
    proxy_cache_key $scheme$proxy_host$request_uri;
}
```

### 3. 数据库优化
```sql
-- 创建索引
CREATE INDEX idx_user_email ON users(email);
CREATE INDEX idx_product_category ON products(category_id);

-- 优化查询
EXPLAIN SELECT * FROM products WHERE category_id = 1;
```

## 故障排除

### 常见问题及解决方案

1. **应用无法启动**
   ```bash
   # 检查端口占用
   sudo netstat -tlnp | grep :3000
   
   # 检查日志
   pm2 logs myapp
   
   # 检查环境变量
   pm2 env 0
   ```

2. **Nginx 502错误**
   ```bash
   # 检查Nginx配置
   sudo nginx -t
   
   # 检查应用是否运行
   pm2 status
   
   # 检查防火墙
   sudo ufw status
   ```

3. **内存不足**
   ```bash
   # 检查内存使用
   free -h
   
   # 重启应用
   pm2 restart myapp
   
   # 优化代码内存使用
   ```

## 总结

通过本指南，你可以：
- 搭建完整的Node.js web服务器
- 选择合适的部署方式（传统部署或Docker）
- 配置生产环境优化
- 实现监控和维护自动化
- 确保服务器的安全性和稳定性

建议根据实际需求选择合适的部署方式，并定期进行安全更新和性能优化。