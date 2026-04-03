#!/bin/bash

# Docker部署脚本
# 使用方法: ./scripts/docker-deploy.sh [环境] [版本]
# 示例: ./scripts/docker-deploy.sh production v1.0.0

set -e

# 配置变量
APP_NAME="express-app"
COMPOSE_FILE="docker-compose.yml"
ENVIRONMENT=${1:-"production"}
VERSION=${2:-"latest"}

# 颜色输出
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# 日志函数
log() {
    echo -e "${GREEN}[$(date +'%Y-%m-%d %H:%M:%S')]${NC} $1"
}

error() {
    echo -e "${RED}[$(date +'%Y-%m-%d %H:%M:%S')] ERROR:${NC} $1"
}

warning() {
    echo -e "${YELLOW}[$(date +'%Y-%m-%d %H:%M:%S')] WARNING:${NC} $1"
}

info() {
    echo -e "${BLUE}[$(date +'%Y-%m-%d %H:%M:%S')] INFO:${NC} $1"
}

# 检查Docker和Docker Compose
check_docker() {
    if ! command -v docker &> /dev/null; then
        error "Docker未安装，请先安装Docker"
        exit 1
    fi

    if ! command -v docker-compose &> /dev/null; then
        error "Docker Compose未安装，请先安装Docker Compose"
        exit 1
    fi

    # 检查Docker服务状态
    if ! docker info &> /dev/null; then
        error "Docker服务未运行，请启动Docker服务"
        exit 1
    fi
}

# 创建必要的目录
create_directories() {
    log "创建必要的目录..."
    
    local directories=("logs" "uploads" "ssl" "monitoring/grafana/dashboards" "monitoring/grafana/datasources")
    
    for dir in "${directories[@]}"; do
        mkdir -p "$dir"
    done
    
    log "目录创建完成"
}

# 生成配置文件
generate_configs() {
    log "生成配置文件..."
    
    # 生成Redis配置
    if [[ ! -f "redis.conf" ]]; then
        cat > redis.conf << EOF
# Redis配置文件
bind 0.0.0.0
port 6379
timeout 0
tcp-keepalive 300
daemonize no
supervised no
pidfile /var/run/redis_6379.pid
loglevel notice
logfile ""
databases 16
save 900 1
save 300 10
save 60 10000
stop-writes-on-bgsave-error yes
rdbcompression yes
rdbchecksum yes
dbfilename dump.rdb
dir /data
slaveof-serve-stale-data yes
slave-serve-stale-data yes
slave-read-only yes
repl-diskless-sync no
repl-diskless-sync-delay 5
slave-priority 100
maxmemory-policy allkeys-lru
appendonly yes
appendfilename "appendonly.aof"
appendfsync everysec
no-appendfsync-on-rewrite no
auto-aof-rewrite-percentage 100
auto-aof-rewrite-min-size 64mb
aof-load-truncated yes
lua-time-limit 5000
slowlog-log-slower-than 10000
slowlog-max-len 128
latency-monitor-threshold 0
notify-keyspace-events ""
hash-max-ziplist-entries 512
hash-max-ziplist-value 64
list-max-ziplist-size -2
list-compress-depth 0
set-max-intset-entries 512
zset-max-ziplist-entries 128
zset-max-ziplist-value 64
hll-sparse-max-bytes 3000
activerehashing yes
client-output-buffer-limit normal 0 0 0
client-output-buffer-limit slave 256mb 64mb 60
client-output-buffer-limit pubsub 32mb 8mb 60
hz 10
aof-rewrite-incremental-fsync yes
EOF
        log "Redis配置文件已生成"
    fi
    
    # 生成Prometheus配置
    if [[ ! -f "monitoring/prometheus.yml" ]]; then
        mkdir -p monitoring
        cat > monitoring/prometheus.yml << EOF
global:
  scrape_interval: 15s
  evaluation_interval: 15s

rule_files:
  # - "first_rules.yml"
  # - "second_rules.yml"

scrape_configs:
  - job_name: 'prometheus'
    static_configs:
      - targets: ['localhost:9090']

  - job_name: 'express-app'
    static_configs:
      - targets: ['app:3000']
    metrics_path: '/metrics'
    scrape_interval: 5s

  - job_name: 'nginx'
    static_configs:
      - targets: ['nginx:80']
    metrics_path: '/metrics'
    scrape_interval: 5s

  - job_name: 'mysql'
    static_configs:
      - targets: ['mysql:3306']
    scrape_interval: 5s

  - job_name: 'redis'
    static_configs:
      - targets: ['redis:6379']
    scrape_interval: 5s
EOF
        log "Prometheus配置文件已生成"
    fi
    
    # 生成Grafana数据源配置
    if [[ ! -f "monitoring/grafana/datasources/prometheus.yml" ]]; then
        cat > monitoring/grafana/datasources/prometheus.yml << EOF
apiVersion: 1

datasources:
  - name: Prometheus
    type: prometheus
    access: proxy
    url: http://prometheus:9090
    isDefault: true
    editable: true
EOF
        log "Grafana数据源配置已生成"
    fi
}

# 构建镜像
build_images() {
    log "构建Docker镜像..."
    
    # 构建应用镜像
    docker build -t "$APP_NAME:$VERSION" .
    
    # 如果是latest版本，也打上latest标签
    if [[ "$VERSION" != "latest" ]]; then
        docker tag "$APP_NAME:$VERSION" "$APP_NAME:latest"
    fi
    
    log "镜像构建完成"
}

# 备份数据
backup_data() {
    log "备份数据..."
    
    local backup_dir="backups/$(date +%Y%m%d_%H%M%S)"
    mkdir -p "$backup_dir"
    
    # 备份数据库
    if docker ps | grep -q "express-mysql"; then
        docker exec express-mysql mysqldump -u root -proot_password express_db > "$backup_dir/mysql_backup.sql"
        log "MySQL数据已备份"
    fi
    
    # 备份Redis数据
    if docker ps | grep -q "express-redis"; then
        docker exec express-redis redis-cli BGSAVE
        sleep 2
        docker cp express-redis:/data/dump.rdb "$backup_dir/redis_backup.rdb"
        log "Redis数据已备份"
    fi
    
    log "数据备份完成: $backup_dir"
}

# 部署服务
deploy_services() {
    log "部署服务..."
    
    # 停止旧服务
    docker-compose down
    
    # 拉取最新镜像
    docker-compose pull
    
    # 启动服务
    if [[ "$ENVIRONMENT" == "production" ]]; then
        docker-compose up -d --scale app=2
    else
        docker-compose up -d
    fi
    
    log "服务部署完成"
}

# 健康检查
health_check() {
    log "执行健康检查..."
    
    local services=("app" "nginx" "mysql" "redis")
    local max_attempts=30
    local healthy=true
    
    for service in "${services[@]}"; do
        local attempt=1
        local container_name="express-$service"
        
        log "检查服务: $service"
        
        while [[ $attempt -le $max_attempts ]]; do
            if docker ps --filter "name=$container_name" --filter "health=healthy" | grep -q "$container_name"; then
                log "✓ $service 健康检查通过"
                break
            fi
            
            if [[ $attempt -eq $max_attempts ]]; then
                error "✗ $service 健康检查失败"
                healthy=false
                break
            fi
            
            info "等待 $service 启动... ($attempt/$max_attempts)"
            sleep 5
            ((attempt++))
        done
    done
    
    if [[ "$healthy" == true ]]; then
        log "所有服务健康检查通过"
        return 0
    else
        error "部分服务健康检查失败"
        return 1
    fi
}

# 清理旧镜像
cleanup_images() {
    log "清理旧镜像..."
    
    # 删除悬空镜像
    docker image prune -f
    
    # 删除旧版本镜像（保留最近3个版本）
    local old_images=$(docker images "$APP_NAME" --format "table {{.Repository}}:{{.Tag}}" | tail -n +2 | tail -n +4)
    if [[ -n "$old_images" ]]; then
        echo "$old_images" | xargs docker rmi -f || true
    fi
    
    log "镜像清理完成"
}

# 显示服务状态
show_status() {
    log "服务状态:"
    docker-compose ps
    
    log "服务日志 (最近20行):"
    docker-compose logs --tail=20
}

# 回滚函数
rollback() {
    warning "开始回滚到上一个版本..."
    
    # 获取上一个版本的镜像
    local previous_version=$(docker images "$APP_NAME" --format "table {{.Tag}}" | tail -n +2 | head -n 2 | tail -n 1)
    
    if [[ -n "$previous_version" ]]; then
        # 更新docker-compose.yml中的镜像版本
        sed -i "s/image: $APP_NAME:.*/image: $APP_NAME:$previous_version/" "$COMPOSE_FILE"
        
        # 重新部署
        docker-compose up -d
        
        log "已回滚到版本: $previous_version"
    else
        error "没有找到可回滚的版本"
        exit 1
    fi
}

# 主函数
main() {
    log "开始Docker部署 $APP_NAME (环境: $ENVIRONMENT, 版本: $VERSION)"
    
    # 检查参数
    if [[ "$1" == "rollback" ]]; then
        rollback
        exit 0
    fi
    
    # 执行部署步骤
    check_docker
    create_directories
    generate_configs
    build_images
    backup_data
    deploy_services
    
    # 健康检查
    if health_check; then
        cleanup_images
        show_status
        log "Docker部署完成！"
        
        # 显示访问信息
        echo ""
        info "=== 服务访问信息 ==="
        info "应用地址: http://localhost"
        info "Grafana监控: http://localhost:3001 (admin/admin123)"
        info "Prometheus: http://localhost:9090"
        info "==================="
    else
        error "部署失败，请检查日志"
        docker-compose logs
        exit 1
    fi
}

# 脚本入口
if [[ "${BASH_SOURCE[0]}" == "${0}" ]]; then
    main "$@"
fi