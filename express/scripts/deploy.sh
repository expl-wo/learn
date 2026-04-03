#!/bin/bash

# Express应用部署脚本
# 使用方法: ./scripts/deploy.sh [环境] [分支]
# 示例: ./scripts/deploy.sh production main

set -e  # 遇到错误立即退出

# 配置变量
APP_NAME="express-app"
APP_DIR="/var/www/$APP_NAME"
BACKUP_DIR="/var/backups/$APP_NAME"
LOG_FILE="/var/log/deploy-$APP_NAME.log"

# 默认参数
ENVIRONMENT=${1:-"production"}
BRANCH=${2:-"main"}

# 颜色输出
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 日志函数
log() {
    echo -e "${GREEN}[$(date +'%Y-%m-%d %H:%M:%S')]${NC} $1" | tee -a "$LOG_FILE"
}

error() {
    echo -e "${RED}[$(date +'%Y-%m-%d %H:%M:%S')] ERROR:${NC} $1" | tee -a "$LOG_FILE"
}

warning() {
    echo -e "${YELLOW}[$(date +'%Y-%m-%d %H:%M:%S')] WARNING:${NC} $1" | tee -a "$LOG_FILE"
}

# 检查是否为root用户
check_root() {
    if [[ $EUID -eq 0 ]]; then
        error "请不要使用root用户运行此脚本"
        exit 1
    fi
}

# 检查必要的命令
check_commands() {
    local commands=("git" "npm" "pm2" "nginx")
    for cmd in "${commands[@]}"; do
        if ! command -v "$cmd" &> /dev/null; then
            error "命令 $cmd 未找到，请先安装"
            exit 1
        fi
    done
}

# 创建备份
create_backup() {
    log "创建应用备份..."
    
    if [[ -d "$APP_DIR" ]]; then
        sudo mkdir -p "$BACKUP_DIR"
        local backup_name="backup_$(date +%Y%m%d_%H%M%S)"
        sudo tar -czf "$BACKUP_DIR/$backup_name.tar.gz" -C "$(dirname "$APP_DIR")" "$(basename "$APP_DIR")"
        log "备份已创建: $BACKUP_DIR/$backup_name.tar.gz"
        
        # 删除7天前的备份
        sudo find "$BACKUP_DIR" -name "backup_*.tar.gz" -mtime +7 -delete
    else
        warning "应用目录不存在，跳过备份"
    fi
}

# 更新代码
update_code() {
    log "更新代码..."
    
    if [[ ! -d "$APP_DIR" ]]; then
        log "首次部署，克隆代码..."
        sudo mkdir -p "$APP_DIR"
        sudo chown "$USER:$USER" "$APP_DIR"
        git clone <YOUR_REPO_URL> "$APP_DIR"
    else
        log "拉取最新代码..."
        cd "$APP_DIR"
        git fetch origin
        git checkout "$BRANCH"
        git pull origin "$BRANCH"
    fi
}

# 安装依赖
install_dependencies() {
    log "安装依赖..."
    cd "$APP_DIR"
    
    # 清理旧的依赖
    rm -rf node_modules
    
    # 安装生产依赖
    npm ci --only=production
    
    # 安装全局依赖（如果需要）
    # npm install -g pm2
}

# 配置环境变量
setup_environment() {
    log "配置环境变量..."
    cd "$APP_DIR"
    
    if [[ ! -f ".env" ]]; then
        if [[ -f ".env.example" ]]; then
            cp .env.example .env
            log "已创建 .env 文件，请手动配置相关参数"
        else
            warning ".env.example 文件不存在"
        fi
    fi
    
    # 设置文件权限
    chmod 600 .env
}

# 构建应用
build_app() {
    log "构建应用..."
    cd "$APP_DIR"
    
    # 如果有构建脚本
    if npm run build --silent 2>/dev/null; then
        log "应用构建完成"
    else
        log "没有构建脚本，跳过构建步骤"
    fi
}

# 数据库迁移（如果需要）
migrate_database() {
    log "执行数据库迁移..."
    cd "$APP_DIR"
    
    # 如果有迁移脚本
    if npm run migrate --silent 2>/dev/null; then
        log "数据库迁移完成"
    else
        log "没有迁移脚本，跳过迁移步骤"
    fi
}

# 启动/重启应用
restart_app() {
    log "重启应用..."
    cd "$APP_DIR"
    
    # 停止旧的应用
    if pm2 list | grep -q "$APP_NAME"; then
        pm2 stop "$APP_NAME" || true
        pm2 delete "$APP_NAME" || true
    fi
    
    # 启动新的应用
    if [[ "$ENVIRONMENT" == "production" ]]; then
        pm2 start ecosystem.config.js --env production
    else
        pm2 start ecosystem.config.js --env development
    fi
    
    # 保存PM2配置
    pm2 save
    
    log "应用已启动"
}

# 配置Nginx
setup_nginx() {
    log "配置Nginx..."
    
    # 复制Nginx配置
    if [[ -f "$APP_DIR/nginx.conf" ]]; then
        sudo cp "$APP_DIR/nginx.conf" "/etc/nginx/sites-available/$APP_NAME"
        sudo ln -sf "/etc/nginx/sites-available/$APP_NAME" "/etc/nginx/sites-enabled/"
        
        # 测试Nginx配置
        if sudo nginx -t; then
            sudo systemctl reload nginx
            log "Nginx配置已更新"
        else
            error "Nginx配置测试失败"
            exit 1
        fi
    else
        warning "Nginx配置文件不存在"
    fi
}

# 健康检查
health_check() {
    log "执行健康检查..."
    
    local max_attempts=30
    local attempt=1
    
    while [[ $attempt -le $max_attempts ]]; do
        if curl -f http://localhost:3000/health &>/dev/null; then
            log "应用健康检查通过"
            return 0
        fi
        
        log "健康检查失败，重试 $attempt/$max_attempts..."
        sleep 2
        ((attempt++))
    done
    
    error "健康检查失败，部署可能有问题"
    return 1
}

# 清理旧日志
cleanup_logs() {
    log "清理旧日志..."
    cd "$APP_DIR"
    
    # 创建日志目录
    mkdir -p logs
    
    # 删除7天前的日志
    find logs -name "*.log" -mtime +7 -delete 2>/dev/null || true
    
    log "日志清理完成"
}

# 发送通知（可选）
send_notification() {
    local status=$1
    local message="部署 $status: $APP_NAME ($ENVIRONMENT) - $(date)"
    
    # 这里可以添加邮件、Slack、微信等通知
    log "$message"
}

# 主函数
main() {
    log "开始部署 $APP_NAME (环境: $ENVIRONMENT, 分支: $BRANCH)"
    
    # 执行部署步骤
    check_root
    check_commands
    create_backup
    update_code
    install_dependencies
    setup_environment
    build_app
    migrate_database
    restart_app
    setup_nginx
    cleanup_logs
    
    # 健康检查
    if health_check; then
        send_notification "成功"
        log "部署完成！"
    else
        send_notification "失败"
        error "部署失败！"
        exit 1
    fi
}

# 脚本入口
if [[ "${BASH_SOURCE[0]}" == "${0}" ]]; then
    main "$@"
fi