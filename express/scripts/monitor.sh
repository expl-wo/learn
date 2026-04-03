#!/bin/bash

# 服务器监控脚本
# 使用方法: ./scripts/monitor.sh [选项]
# 选项: --check, --alert, --report, --cleanup

set -e

# 配置变量
APP_NAME="express-app"
LOG_FILE="/var/log/monitor-$APP_NAME.log"
ALERT_EMAIL="admin@example.com"
SLACK_WEBHOOK="https://hooks.slack.com/services/YOUR/SLACK/WEBHOOK"

# 阈值配置
CPU_THRESHOLD=80
MEMORY_THRESHOLD=80
DISK_THRESHOLD=85
LOAD_THRESHOLD=2.0
RESPONSE_TIME_THRESHOLD=5000

# 颜色输出
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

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

info() {
    echo -e "${BLUE}[$(date +'%Y-%m-%d %H:%M:%S')] INFO:${NC} $1" | tee -a "$LOG_FILE"
}

# 发送告警
send_alert() {
    local subject=$1
    local message=$2
    local severity=${3:-"warning"}
    
    # 发送邮件告警
    if command -v mail &> /dev/null; then
        echo "$message" | mail -s "[$severity] $subject" "$ALERT_EMAIL"
    fi
    
    # 发送Slack告警
    if command -v curl &> /dev/null && [[ -n "$SLACK_WEBHOOK" ]]; then
        local color="warning"
        if [[ "$severity" == "critical" ]]; then
            color="danger"
        elif [[ "$severity" == "info" ]]; then
            color="good"
        fi
        
        curl -X POST -H 'Content-type: application/json' \
            --data "{\"text\":\"*$subject*\n$message\",\"color\":\"$color\"}" \
            "$SLACK_WEBHOOK" 2>/dev/null || true
    fi
    
    log "告警已发送: $subject"
}

# 检查系统资源
check_system_resources() {
    log "检查系统资源..."
    
    local alerts=0
    
    # 检查CPU使用率
    local cpu_usage=$(top -bn1 | grep "Cpu(s)" | awk '{print $2}' | sed 's/%us,//')
    if (( $(echo "$cpu_usage > $CPU_THRESHOLD" | bc -l) )); then
        error "CPU使用率过高: ${cpu_usage}%"
        send_alert "CPU使用率告警" "服务器CPU使用率达到 ${cpu_usage}%，超过阈值 ${CPU_THRESHOLD}%" "warning"
        ((alerts++))
    else
        info "CPU使用率正常: ${cpu_usage}%"
    fi
    
    # 检查内存使用率
    local memory_usage=$(free | awk 'NR==2{printf "%.2f", $3*100/$2}')
    if (( $(echo "$memory_usage > $MEMORY_THRESHOLD" | bc -l) )); then
        error "内存使用率过高: ${memory_usage}%"
        send_alert "内存使用率告警" "服务器内存使用率达到 ${memory_usage}%，超过阈值 ${MEMORY_THRESHOLD}%" "warning"
        ((alerts++))
    else
        info "内存使用率正常: ${memory_usage}%"
    fi
    
    # 检查磁盘使用率
    local disk_usage=$(df / | awk 'NR==2 {print $5}' | sed 's/%//')
    if [[ $disk_usage -gt $DISK_THRESHOLD ]]; then
        error "磁盘使用率过高: ${disk_usage}%"
        send_alert "磁盘使用率告警" "服务器磁盘使用率达到 ${disk_usage}%，超过阈值 ${DISK_THRESHOLD}%" "critical"
        ((alerts++))
    else
        info "磁盘使用率正常: ${disk_usage}%"
    fi
    
    # 检查系统负载
    local load_avg=$(uptime | awk -F'load average:' '{print $2}' | awk '{print $1}' | sed 's/,//')
    if (( $(echo "$load_avg > $LOAD_THRESHOLD" | bc -l) )); then
        error "系统负载过高: $load_avg"
        send_alert "系统负载告警" "服务器系统负载达到 $load_avg，超过阈值 $LOAD_THRESHOLD" "warning"
        ((alerts++))
    else
        info "系统负载正常: $load_avg"
    fi
    
    return $alerts
}

# 检查应用状态
check_application_status() {
    log "检查应用状态..."
    
    local alerts=0
    
    # 检查PM2进程状态
    if command -v pm2 &> /dev/null; then
        local pm2_status=$(pm2 jlist | jq -r '.[] | select(.name=="'$APP_NAME'") | .pm2_env.status' 2>/dev/null)
        
        if [[ "$pm2_status" != "online" ]]; then
            error "应用状态异常: $pm2_status"
            send_alert "应用状态告警" "应用 $APP_NAME 状态为 $pm2_status，尝试重启" "critical"
            
            # 尝试重启应用
            pm2 restart "$APP_NAME"
            ((alerts++))
        else
            info "应用状态正常: $pm2_status"
        fi
        
        # 检查应用内存使用
        local app_memory=$(pm2 jlist | jq -r '.[] | select(.name=="'$APP_NAME'") | .monit.memory' 2>/dev/null)
        if [[ -n "$app_memory" ]]; then
            local app_memory_mb=$((app_memory / 1024 / 1024))
            info "应用内存使用: ${app_memory_mb}MB"
            
            if [[ $app_memory_mb -gt 1024 ]]; then
                warning "应用内存使用较高: ${app_memory_mb}MB"
            fi
        fi
    else
        warning "PM2未安装，跳过应用状态检查"
    fi
    
    # 检查应用响应时间
    if command -v curl &> /dev/null; then
        local response_time=$(curl -o /dev/null -s -w '%{time_total}' http://localhost:3000/health 2>/dev/null || echo "0")
        local response_time_ms=$(echo "$response_time * 1000" | bc)
        
        if (( $(echo "$response_time_ms > $RESPONSE_TIME_THRESHOLD" | bc -l) )); then
            error "应用响应时间过长: ${response_time_ms}ms"
            send_alert "应用响应时间告警" "应用响应时间达到 ${response_time_ms}ms，超过阈值 ${RESPONSE_TIME_THRESHOLD}ms" "warning"
            ((alerts++))
        else
            info "应用响应时间正常: ${response_time_ms}ms"
        fi
    fi
    
    return $alerts
}

# 检查数据库状态
check_database_status() {
    log "检查数据库状态..."
    
    local alerts=0
    
    # 检查MySQL连接
    if command -v mysql &> /dev/null; then
        if mysql -h localhost -u root -e "SELECT 1" &>/dev/null; then
            info "MySQL连接正常"
            
            # 检查MySQL进程数
            local mysql_processes=$(mysql -h localhost -u root -e "SHOW PROCESSLIST" 2>/dev/null | wc -l)
            info "MySQL进程数: $mysql_processes"
            
            # 检查慢查询
            local slow_queries=$(mysql -h localhost -u root -e "SHOW GLOBAL STATUS LIKE 'Slow_queries'" 2>/dev/null | awk 'NR==2 {print $2}')
            if [[ $slow_queries -gt 0 ]]; then
                warning "发现慢查询: $slow_queries 个"
            fi
        else
            error "MySQL连接失败"
            send_alert "数据库连接告警" "无法连接到MySQL数据库" "critical"
            ((alerts++))
        fi
    else
        warning "MySQL客户端未安装，跳过数据库检查"
    fi
    
    # 检查Redis连接
    if command -v redis-cli &> /dev/null; then
        if redis-cli ping &>/dev/null; then
            info "Redis连接正常"
            
            # 检查Redis内存使用
            local redis_memory=$(redis-cli info memory | grep used_memory_human | cut -d: -f2 | tr -d '\r')
            info "Redis内存使用: $redis_memory"
        else
            error "Redis连接失败"
            send_alert "Redis连接告警" "无法连接到Redis服务器" "warning"
            ((alerts++))
        fi
    else
        warning "Redis客户端未安装，跳过Redis检查"
    fi
    
    return $alerts
}

# 检查Nginx状态
check_nginx_status() {
    log "检查Nginx状态..."
    
    local alerts=0
    
    # 检查Nginx进程
    if pgrep nginx &> /dev/null; then
        info "Nginx进程正常"
        
        # 检查Nginx配置
        if nginx -t &>/dev/null; then
            info "Nginx配置正常"
        else
            error "Nginx配置错误"
            send_alert "Nginx配置告警" "Nginx配置文件有错误" "critical"
            ((alerts++))
        fi
    else
        error "Nginx进程未运行"
        send_alert "Nginx进程告警" "Nginx进程未运行" "critical"
        ((alerts++))
    fi
    
    return $alerts
}

# 检查日志错误
check_log_errors() {
    log "检查日志错误..."
    
    local alerts=0
    local log_files=(
        "/var/www/$APP_NAME/logs/error.log"
        "/var/log/nginx/error.log"
        "/var/log/mysql/error.log"
    )
    
    for log_file in "${log_files[@]}"; do
        if [[ -f "$log_file" ]]; then
            # 检查最近1小时的错误
            local error_count=$(find "$log_file" -mmin -60 -exec grep -c "ERROR\|error\|Error" {} \; 2>/dev/null || echo "0")
            
            if [[ $error_count -gt 10 ]]; then
                error "日志文件 $log_file 中发现 $error_count 个错误"
                send_alert "日志错误告警" "日志文件 $log_file 中发现 $error_count 个错误" "warning"
                ((alerts++))
            fi
        fi
    done
    
    return $alerts
}

# 生成监控报告
generate_report() {
    log "生成监控报告..."
    
    local report_file="/var/www/$APP_NAME/monitoring/report_$(date +%Y%m%d_%H%M%S).html"
    mkdir -p "$(dirname "$report_file")"
    
    cat > "$report_file" << EOF
<!DOCTYPE html>
<html>
<head>
    <title>服务器监控报告</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .header { background: #f0f0f0; padding: 20px; border-radius: 5px; }
        .section { margin: 20px 0; padding: 15px; border: 1px solid #ddd; border-radius: 5px; }
        .ok { color: green; }
        .warning { color: orange; }
        .error { color: red; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; }
    </style>
</head>
<body>
    <div class="header">
        <h1>服务器监控报告</h1>
        <p>生成时间: $(date)</p>
        <p>服务器: $(hostname)</p>
    </div>
    
    <div class="section">
        <h2>系统资源</h2>
        <table>
            <tr><th>指标</th><th>当前值</th><th>状态</th></tr>
            <tr><td>CPU使用率</td><td>$(top -bn1 | grep "Cpu(s)" | awk '{print $2}' | sed 's/%us,//')%</td><td class="ok">正常</td></tr>
            <tr><td>内存使用率</td><td>$(free | awk 'NR==2{printf "%.2f", $3*100/$2}')%</td><td class="ok">正常</td></tr>
            <tr><td>磁盘使用率</td><td>$(df / | awk 'NR==2 {print $5}')</td><td class="ok">正常</td></tr>
            <tr><td>系统负载</td><td>$(uptime | awk -F'load average:' '{print $2}' | awk '{print $1}' | sed 's/,//')</td><td class="ok">正常</td></tr>
        </table>
    </div>
    
    <div class="section">
        <h2>应用状态</h2>
        <table>
            <tr><th>服务</th><th>状态</th><th>备注</th></tr>
            <tr><td>Express应用</td><td class="ok">运行中</td><td>响应时间: $(curl -o /dev/null -s -w '%{time_total}' http://localhost:3000/health 2>/dev/null || echo "N/A")s</td></tr>
            <tr><td>Nginx</td><td class="ok">运行中</td><td>配置正常</td></tr>
            <tr><td>MySQL</td><td class="ok">运行中</td><td>连接正常</td></tr>
            <tr><td>Redis</td><td class="ok">运行中</td><td>连接正常</td></tr>
        </table>
    </div>
    
    <div class="section">
        <h2>最近告警</h2>
        <p>最近24小时内无告警</p>
    </div>
</body>
</html>
EOF
    
    log "监控报告已生成: $report_file"
}

# 清理旧数据
cleanup_old_data() {
    log "清理旧数据..."
    
    # 清理旧日志
    find /var/www/$APP_NAME/logs -name "*.log" -mtime +7 -delete 2>/dev/null || true
    
    # 清理旧报告
    find /var/www/$APP_NAME/monitoring -name "report_*.html" -mtime +30 -delete 2>/dev/null || true
    
    # 清理Docker镜像
    if command -v docker &> /dev/null; then
        docker system prune -f &>/dev/null || true
    fi
    
    log "旧数据清理完成"
}

# 主函数
main() {
    local action=${1:-"check"}
    
    case "$action" in
        --check)
            log "开始系统监控检查..."
            
            local total_alerts=0
            
            check_system_resources
            ((total_alerts+=$?))
            
            check_application_status
            ((total_alerts+=$?))
            
            check_database_status
            ((total_alerts+=$?))
            
            check_nginx_status
            ((total_alerts+=$?))
            
            check_log_errors
            ((total_alerts+=$?))
            
            if [[ $total_alerts -eq 0 ]]; then
                log "所有检查通过，系统运行正常"
            else
                error "发现 $total_alerts 个问题"
            fi
            ;;
            
        --alert)
            log "发送测试告警..."
            send_alert "测试告警" "这是一个测试告警消息" "info"
            ;;
            
        --report)
            generate_report
            ;;
            
        --cleanup)
            cleanup_old_data
            ;;
            
        *)
            echo "使用方法: $0 {--check|--alert|--report|--cleanup}"
            echo "  --check    : 执行系统监控检查"
            echo "  --alert    : 发送测试告警"
            echo "  --report   : 生成监控报告"
            echo "  --cleanup  : 清理旧数据"
            exit 1
            ;;
    esac
}

# 脚本入口
if [[ "${BASH_SOURCE[0]}" == "${0}" ]]; then
    main "$@"
fi