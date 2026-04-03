# Nginx 精通学习指南

## 📋 目录

1. [学习概述](#学习概述)
2. [基础入门](#基础入门)
3. [核心功能](#核心功能)
4. [高级配置](#高级配置)
5. [性能优化](#性能优化)
6. [安全配置](#安全配置)
7. [实践项目](#实践项目)
8. [学习资源](#学习资源)
9. [常见问题](#常见问题)

---

## 🎯 学习概述

### 什么是 Nginx？

Nginx（发音为 "engine-x"）是一个高性能的 HTTP 和反向代理服务器，也是一个 IMAP/POP3/SMTP 代理服务器。以其高稳定性、丰富的功能集、简单的配置和低资源消耗而闻名。

### 学习目标

- ✅ 掌握 Nginx 基础概念和架构
- ✅ 熟练配置 Web 服务器和反向代理
- ✅ 理解负载均衡和缓存机制
- ✅ 掌握性能优化和安全配置
- ✅ 具备故障排查和维护能力

### 目标受众

- 前端开发者（需要部署静态资源）
- 后端开发者（需要配置反向代理）
- 运维工程师（需要服务器管理）
- DevOps 工程师（需要 CI/CD 集成）
- 系统管理员（需要服务器优化）

---

## 🚀 基础入门

### 阶段一：环境搭建（第1-2天）

#### 1.1 安装 Nginx

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install nginx
```

**CentOS/RHEL:**
```bash
sudo yum install epel-release
sudo yum install nginx
```

**macOS:**
```bash
brew install nginx
```

**Windows:**
- 下载官方二进制包
- 解压到指定目录
- 运行 `nginx.exe`

#### 1.2 基本命令操作

```bash
# 启动 Nginx
sudo nginx

# 停止 Nginx
sudo nginx -s stop

# 优雅停止
sudo nginx -s quit

# 重启 Nginx
sudo nginx -s reload

# 检查配置文件
sudo nginx -t

# 查看版本
nginx -v

# 查看编译参数
nginx -V
```

#### 1.3 目录结构理解

```
/etc/nginx/
├── nginx.conf          # 主配置文件
├── conf.d/            # 自定义配置文件
├── sites-available/   # 可用站点配置
├── sites-enabled/     # 启用站点配置
└── modules-available/ # 可用模块

/var/log/nginx/
├── access.log         # 访问日志
└── error.log          # 错误日志

/var/www/
└── html/              # 默认网站根目录
```

### 阶段二：基础配置（第3-4天）

#### 2.1 配置文件结构

```nginx
# 全局配置
user www-data;
worker_processes auto;
pid /run/nginx.pid;

# 事件配置
events {
    worker_connections 768;
}

# HTTP 配置
http {
    # 基础设置
    sendfile on;
    tcp_nopush on;
    tcp_nodelay on;
    keepalive_timeout 65;
    types_hash_max_size 2048;

    # MIME 类型
    include /etc/nginx/mime.types;
    default_type application/octet-stream;

    # 日志格式
    log_format main '$remote_addr - $remote_user [$time_local] "$request" '
                    '$status $body_bytes_sent "$http_referer" '
                    '"$http_user_agent" "$http_x_forwarded_for"';

    # 访问日志
    access_log /var/log/nginx/access.log main;

    # 包含站点配置
    include /etc/nginx/conf.d/*.conf;
    include /etc/nginx/sites-enabled/*;
}
```

#### 2.2 创建第一个虚拟主机

```nginx
# /etc/nginx/sites-available/my-site
server {
    listen 80;
    listen [::]:80;

    server_name example.com www.example.com;

    root /var/www/example.com/html;
    index index.html index.htm;

    location / {
        try_files $uri $uri/ =404;
    }

    # 静态资源缓存
    location ~* \.(css|js|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # 错误页面
    error_page 404 /404.html;
    error_page 500 502 503 504 /50x.html;
}
```

#### 2.3 启用站点

```bash
# 创建软链接
sudo ln -s /etc/nginx/sites-available/my-site /etc/nginx/sites-enabled/

# 测试配置
sudo nginx -t

# 重载配置
sudo nginx -s reload
```

---

## ⚙️ 核心功能

### 阶段三：反向代理（第5-7天）

#### 3.1 基本反向代理配置

```nginx
server {
    listen 80;
    server_name api.example.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

#### 3.2 负载均衡配置

```nginx
# 定义上游服务器组
upstream backend {
    server 192.168.1.101:3000 weight=3;
    server 192.168.1.102:3000;
    server 192.168.1.103:3000 backup;
}

# 负载均衡策略
upstream backend_round_robin {
    server backend1.example.com;
    server backend2.example.com;
    server backend3.example.com;
}

upstream backend_least_conn {
    least_conn;
    server backend1.example.com;
    server backend2.example.com;
    server backend3.example.com;
}

upstream backend_ip_hash {
    ip_hash;
    server backend1.example.com;
    server backend2.example.com;
    server backend3.example.com;
}

server {
    listen 80;
    server_name api.example.com;

    location / {
        proxy_pass http://backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

#### 3.3 健康检查

```nginx
upstream backend {
    server backend1.example.com max_fails=3 fail_timeout=30s;
    server backend2.example.com max_fails=3 fail_timeout=30s;
    server backend3.example.com max_fails=3 fail_timeout=30s;
}
```

### 阶段四：缓存机制（第8-10天）

#### 4.1 静态文件缓存

```nginx
# 浏览器缓存
location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
    add_header Vary Accept-Encoding;
}

# 不同文件类型的缓存策略
location ~* \.(css|js)$ {
    expires 1y;
    add_header Cache-Control "public";
}

location ~* \.(jpg|jpeg|png|gif|ico|svg)$ {
    expires 6M;
    add_header Cache-Control "public";
}

location ~* \.(pdf|doc|docx|xls|xlsx)$ {
    expires 1M;
    add_header Cache-Control "public";
}
```

#### 4.2 代理缓存

```nginx
# 定义缓存路径
proxy_cache_path /var/cache/nginx levels=1:2 keys_zone=my_cache:10m max_size=10g 
                 inactive=60m use_temp_path=off;

server {
    listen 80;
    server_name api.example.com;

    # 启用缓存
    proxy_cache my_cache;
    proxy_cache_valid 200 302 10m;
    proxy_cache_valid 404 1m;
    proxy_cache_key "$scheme$request_method$host$request_uri";

    location / {
        proxy_pass http://backend;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        # 缓存控制
        proxy_cache_bypass $http_pragma $http_authorization;
        proxy_no_cache $http_pragma $http_authorization;
    }
}
```

#### 4.3 FastCGI 缓存

```nginx
# FastCGI 缓存配置
fastcgi_cache_path /var/cache/nginx/fastcgi levels=1:2 keys_zone=fastcgi_cache:100m 
                  inactive=60m;

server {
    listen 80;
    server_name php.example.com;

    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php7.4-fpm.sock;
        fastcgi_index index.php;
        fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
        include fastcgi_params;

        # 启用 FastCGI 缓存
        fastcgi_cache fastcgi_cache;
        fastcgi_cache_valid 200 60m;
        fastcgi_cache_key "$request_method$request_uri$request_body";
        fastcgi_cache_bypass $cookie_nocache $arg_nocache;
    }
}
```

---

## 🔧 高级配置

### 阶段五：SSL/TLS 配置（第11-13天）

#### 5.1 HTTP 重定向到 HTTPS

```nginx
server {
    listen 80;
    server_name example.com www.example.com;
    return 301 https://$server_name$request_uri;
}
```

#### 5.2 SSL 配置

```nginx
server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;

    server_name example.com www.example.com;

    # SSL 证书
    ssl_certificate /etc/letsencrypt/live/example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/example.com/privkey.pem;

    # SSL 安全配置
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-RSA-AES256-GCM-SHA512:DHE-RSA-AES256-GCM-SHA512:ECDHE-RSA-AES256-GCM-SHA384:DHE-RSA-AES256-GCM-SHA384;
    ssl_prefer_server_ciphers off;
    ssl_session_cache shared:SSL:10m;
    ssl_session_timeout 10m;

    # HSTS
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

    # 其他安全头
    add_header X-Frame-Options DENY;
    add_header X-Content-Type-Options nosniff;
    add_header X-XSS-Protection "1; mode=block";

    root /var/www/example.com/html;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
```

#### 5.3 Let's Encrypt 自动证书

```bash
# 安装 Certbot
sudo apt install certbot python3-certbot-nginx

# 获取证书
sudo certbot --nginx -d example.com -d www.example.com

# 自动续期
sudo crontab -e
# 添加：0 12 * * * /usr/bin/certbot renew --quiet
```

### 阶段六：URL 重写和重定向（第14-16天）

#### 6.1 基本重写规则

```nginx
# 移除 .html 扩展名
location / {
    try_files $uri $uri.html $uri/ =404;
}

# 强制 HTTPS
if ($scheme != "https") {
    return 301 https://$host$request_uri;
}

# 移除 www 子域名
if ($host = www.example.com) {
    return 301 https://example.com$request_uri;
}

# 自定义 404 页面
error_page 404 /404.html;
location = /404.html {
    internal;
}
```

#### 6.2 复杂重写规则

```nginx
# SEO 友好 URL
location /blog/ {
    rewrite ^/blog/([0-9]+)/([a-zA-Z0-9-]+)$ /blog.php?id=$1&slug=$2 last;
}

# 移动端重定向
if ($http_user_agent ~* "(iPhone|iPod|iPad|Android|BlackBerry)") {
    rewrite ^/$ /mobile/ redirect;
}

# 防盗链
location ~* \.(gif|jpg|png|jpeg)$ {
    valid_referers none blocked example.com *.example.com;
    if ($invalid_referer) {
        return 403;
    }
}

# 限制请求方法
if ($request_method !~ ^(GET|HEAD|POST)$ ) {
    return 405;
}
```

---

## 🚀 性能优化

### 阶段七：性能调优（第17-19天）

#### 7.1 工作进程优化

```nginx
# 全局配置
user www-data;
worker_processes auto;  # 自动检测 CPU 核心数
worker_rlimit_nofile 65535;

# 事件配置
events {
    worker_connections 1024;  # 每个工作进程的最大连接数
    multi_accept on;         # 允许一次接受多个连接
    use epoll;               # 使用 epoll 事件模型（Linux）
}
```

#### 7.2 HTTP 优化

```nginx
http {
    # 基础优化
    sendfile on;                    # 零拷贝文件传输
    tcp_nopush on;                  # 优化 TCP 包传输
    tcp_nodelay on;                 # 禁用 Nagle 算法
    keepalive_timeout 65;           # 保持连接时间
    keepalive_requests 100;         # 每个连接的最大请求数

    # 缓冲区优化
    client_body_buffer_size 128k;
    client_max_body_size 10m;
    client_header_buffer_size 1k;
    large_client_header_buffers 4 4k;
    output_buffers 1 32k;
    postpone_output 1460;

    # 文件描述符缓存
    open_file_cache max=65536 inactive=60s;
    open_file_cache_valid 80s;
    open_file_cache_min_uses 1;
    open_file_cache_errors on;

    # Gzip 压缩
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_proxied any;
    gzip_comp_level 6;
    gzip_types
        text/plain
        text/css
        text/xml
        text/javascript
        application/json
        application/javascript
        application/xml+rss
        application/atom+xml
        image/svg+xml;
}
```

#### 7.3 连接优化

```nginx
# 限制连接数
limit_conn_zone $binary_remote_addr zone=addr:10m;

server {
    limit_conn addr 10;  # 每个 IP 最多 10 个连接

    # 限制请求速率
    limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;

    location /api/ {
        limit_req zone=api burst=20 nodelay;
        proxy_pass http://backend;
    }
}
```

### 阶段八：监控和日志（第20-22天）

#### 8.1 日志配置

```nginx
# 自定义日志格式
log_format detailed '$remote_addr - $remote_user [$time_local] '
                    '"$request" $status $body_bytes_sent '
                    '"$http_referer" "$http_user_agent" '
                    '$request_time $upstream_response_time '
                    '$upstream_addr $upstream_status';

# 访问日志
access_log /var/log/nginx/access.log detailed;

# 错误日志级别
error_log /var/log/nginx/error.log warn;

# 按日期分割日志
access_log /var/log/nginx/access-$log_date.log detailed;
```

#### 8.2 状态监控

```nginx
# 启用状态页面
server {
    listen 127.0.0.1:8080;
    location /nginx_status {
        stub_status on;
        access_log off;
        allow 127.0.0.1;
        deny all;
    }
}
```

#### 8.3 性能监控脚本

```bash
#!/bin/bash
# nginx_monitor.sh

# 获取 Nginx 状态
curl http://127.0.0.1:8080/nginx_status

# 监控连接数
netstat -an | grep :80 | wc -l

# 监控进程数
ps aux | grep nginx | wc -l

# 检查配置文件
nginx -t

# 重载配置
nginx -s reload
```

---

## 🔒 安全配置

### 阶段九：安全加固（第23-25天）

#### 9.1 基础安全配置

```nginx
# 隐藏 Nginx 版本
server_tokens off;

# 限制请求大小
client_max_body_size 10M;

# 限制请求方法
if ($request_method !~ ^(GET|HEAD|POST)$ ) {
    return 405;
}

# 防止缓冲区溢出
client_body_buffer_size 1K;
client_header_buffer_size 1k;
large_client_header_buffers 2 1k;

# 超时设置
client_body_timeout 10;
client_header_timeout 10;
keepalive_timeout 5 5;
send_timeout 10;
```

#### 9.2 访问控制

```nginx
# IP 白名单
location /admin/ {
    allow 192.168.1.0/24;
    allow 10.0.0.0/8;
    deny all;
}

# 基础认证
location /private/ {
    auth_basic "Restricted Area";
    auth_basic_user_file /etc/nginx/.htpasswd;
}

# 限制并发连接
limit_conn_zone $binary_remote_addr zone=conn_limit_per_ip:10m;

server {
    limit_conn conn_limit_per_ip 10;
}
```

#### 9.3 防护措施

```nginx
# 防止 SQL 注入
if ($args ~* "union.*select.*\(") {
    return 403;
}

# 防止 XSS
if ($args ~* "<script>") {
    return 403;
}

# 防止文件包含
if ($args ~* "php://") {
    return 403;
}

# 防盗链
location ~* \.(gif|jpg|png|jpeg|css|js)$ {
    valid_referers none blocked example.com *.example.com;
    if ($invalid_referer) {
        return 403;
    }
}
```

---

## 🛠️ 实践项目

### 项目一：个人博客部署（第26-28天）

#### 目标
- 部署静态博客网站
- 配置 HTTPS
- 优化性能

#### 步骤
1. 创建虚拟主机配置
2. 配置 SSL 证书
3. 设置缓存策略
4. 配置日志轮转
5. 性能测试

#### 配置示例
```nginx
server {
    listen 80;
    server_name blog.example.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name blog.example.com;

    ssl_certificate /etc/letsencrypt/live/blog.example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/blog.example.com/privkey.pem;

    root /var/www/blog;
    index index.html;

    # 静态资源缓存
    location ~* \.(css|js|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Gzip 压缩
    gzip on;
    gzip_types text/css application/javascript image/svg+xml;

    # 安全头
    add_header X-Frame-Options DENY;
    add_header X-Content-Type-Options nosniff;
}
```

### 项目二：API 网关（第29-31天）

#### 目标
- 配置反向代理
- 实现负载均衡
- 添加缓存层

#### 步骤
1. 设置上游服务器组
2. 配置负载均衡
3. 实现健康检查
4. 添加缓存策略
5. 监控和日志

#### 配置示例
```nginx
upstream api_servers {
    least_conn;
    server 192.168.1.10:3000 max_fails=3 fail_timeout=30s;
    server 192.168.1.11:3000 max_fails=3 fail_timeout=30s;
    server 192.168.1.12:3000 max_fails=3 fail_timeout=30s;
}

proxy_cache_path /var/cache/nginx/api levels=1:2 keys_zone=api_cache:10m;

server {
    listen 80;
    server_name api.example.com;

    # API 缓存
    location /api/v1/ {
        proxy_cache api_cache;
        proxy_cache_valid 200 5m;
        proxy_pass http://api_servers;
        
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }

    # 实时请求不缓存
    location /api/v1/stream/ {
        proxy_pass http://api_servers;
        proxy_cache off;
        
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

### 项目三：微服务架构（第32-35天）

#### 目标
- 多服务路由
- 服务发现
- 熔断机制

#### 步骤
1. 配置多个上游服务
2. 实现路径路由
3. 添加熔断机制
4. 配置监控
5. 实现灰度发布

#### 配置示例
```nginx
# 用户服务
upstream user_service {
    server user1.example.com:3000;
    server user2.example.com:3000;
}

# 订单服务
upstream order_service {
    server order1.example.com:3001;
    server order2.example.com:3001;
}

# 支付服务
upstream payment_service {
    server payment1.example.com:3002;
    server payment2.example.com:3002;
}

server {
    listen 80;
    server_name gateway.example.com;

    # 路由到不同服务
    location /api/users/ {
        proxy_pass http://user_service/;
        proxy_set_header Host $host;
        proxy_set_header X-Service-Name "user-service";
    }

    location /api/orders/ {
        proxy_pass http://order_service/;
        proxy_set_header Host $host;
        proxy_set_header X-Service-Name "order-service";
    }

    location /api/payments/ {
        proxy_pass http://payment_service/;
        proxy_set_header Host $host;
        proxy_set_header X-Service-Name "payment-service";
    }

    # 熔断机制
    location /api/ {
        proxy_next_upstream error timeout invalid_header http_500 http_502 http_503 http_504;
        proxy_connect_timeout 5s;
        proxy_send_timeout 10s;
        proxy_read_timeout 10s;
    }
}
```

---

## 📚 学习资源

### 官方资源
- [Nginx 官方文档](https://nginx.org/en/docs/)
- [Nginx 官方博客](https://www.nginx.com/blog/)
- [Nginx GitHub 仓库](https://github.com/nginx/nginx)

### 书籍推荐
1. **《Nginx 高性能 Web 服务器详解》** - 张宴
2. **《深入理解 Nginx》** - 陶辉
3. **《Nginx 实战指南》** - 老男孩教育
4. **《Nginx Cookbook》** - Derek DeJonghe

### 在线教程
- [Nginx 入门教程](https://www.runoob.com/nginx/nginx-tutorial.html)
- [Nginx 配置详解](https://www.digitalocean.com/community/tools/nginx)
- [Nginx 最佳实践](https://github.com/denji/nginx-http-tuning)

### 视频课程
- [Nginx 从入门到精通](https://www.bilibili.com/video/BV1aE411o7qd)
- [Nginx 实战教程](https://www.imooc.com/learn/826)
- [Nginx 运维实战](https://study.163.com/course/courseMain.htm?courseId=1005734043)

### 社区资源
- [Nginx 中文网](http://www.nginx.cn/)
- [Stack Overflow Nginx 标签](https://stackoverflow.com/questions/tagged/nginx)
- [Reddit Nginx 社区](https://www.reddit.com/r/nginx/)

### 工具推荐
- [Nginx 配置生成器](https://www.digitalocean.com/community/tools/nginx)
- [Nginx 在线测试](https://nginx.viraptor.info/)
- [Nginx 性能测试](https://github.com/wg/wrk)

---

## ❓ 常见问题

### Q1: Nginx 和 Apache 有什么区别？

**A:** 
- **性能**: Nginx 采用事件驱动架构，内存占用更少，处理静态文件更快
- **并发**: Nginx 能处理更多并发连接
- **配置**: Nginx 配置更简洁，模块化更好
- **动态内容**: Apache 对动态内容处理更成熟

### Q2: 如何选择 Nginx 版本？

**A:**
- **主线版**: 最新功能，适合开发和测试
- **稳定版**: 生产环境推荐，经过充分测试
- **企业版**: Nginx Plus，提供商业支持

### Q3: Nginx 如何处理高并发？

**A:**
- 使用事件驱动模型
- 配置合适的工作进程数
- 优化连接数和缓冲区
- 启用缓存和压缩
- 使用负载均衡

### Q4: 如何排查 Nginx 问题？

**A:**
1. 检查配置文件语法：`nginx -t`
2. 查看错误日志：`tail -f /var/log/nginx/error.log`
3. 检查进程状态：`ps aux | grep nginx`
4. 测试配置重载：`nginx -s reload`
5. 使用调试模式：`error_log /var/log/nginx/debug.log debug;`

### Q5: Nginx 如何实现热部署？

**A:**
```bash
# 升级 Nginx
# 1. 备份旧版本
cp /usr/sbin/nginx /usr/sbin/nginx.old

# 2. 替换新版本
cp /path/to/new/nginx /usr/sbin/nginx

# 3. 测试新版本
nginx -t

# 4. 发送 USR2 信号启动新进程
kill -USR2 `cat /var/run/nginx.pid`

# 5. 发送 WINCH 信号优雅关闭旧进程
kill -WINCH `cat /var/run/nginx.pid.oldbin`

# 6. 发送 QUIT 信号退出旧进程
kill -QUIT `cat /var/run/nginx.pid.oldbin`
```

---

## 📈 学习进度跟踪

### 第1-4周：基础阶段
- [ ] 环境搭建和基本操作
- [ ] 配置文件结构理解
- [ ] 虚拟主机配置
- [ ] 基础反向代理

### 第5-8周：进阶阶段
- [ ] 负载均衡配置
- [ ] 缓存机制实现
- [ ] SSL/TLS 配置
- [ ] URL 重写规则

### 第9-12周：高级阶段
- [ ] 性能优化
- [ ] 安全加固
- [ ] 监控和日志
- [ ] 故障排查

### 第13-16周：实战阶段
- [ ] 完成实践项目
- [ ] 性能测试
- [ ] 生产环境部署
- [ ] 运维自动化

---

## 🎯 学习建议

### 学习方法
1. **理论与实践结合**: 每学一个概念都要动手实践
2. **循序渐进**: 从简单配置开始，逐步增加复杂度
3. **多做实验**: 在测试环境中大胆尝试各种配置
4. **记录笔记**: 整理常用配置和问题解决方案

### 实践建议
1. **搭建实验环境**: 使用 Docker 或虚拟机
2. **备份配置**: 修改前 always 备份
3. **逐步测试**: 每次修改后都要测试
4. **监控日志**: 养成查看日志的习惯

### 进阶方向
1. **DevOps**: 集成 CI/CD 流程
2. **云原生**: Kubernetes Ingress
3. **安全**: WAF 和防护策略
4. **性能**: 高并发优化

---

**祝您学习愉快！如有问题，欢迎交流讨论。** 🚀