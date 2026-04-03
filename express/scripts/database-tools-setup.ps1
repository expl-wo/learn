# 数据库可视化工具快速安装脚本 (Windows PowerShell)
# 支持安装常用的数据库管理工具

Write-Host "🔧 数据库可视化工具安装脚本" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# 检查 Chocolatey
function Test-Chocolatey {
    try {
        $choco = Get-Command choco -ErrorAction SilentlyContinue
        return $null -ne $choco
    }
    catch {
        return $false
    }
}

# 检查 Scoop
function Test-Scoop {
    try {
        $scoop = Get-Command scoop -ErrorAction SilentlyContinue
        return $null -ne $scoop
    }
    catch {
        return $false
    }
}

# 显示菜单
Write-Host "请选择要安装的数据库工具:" -ForegroundColor Yellow
Write-Host "1) DBeaver (推荐，跨平台，免费)" -ForegroundColor Green
Write-Host "2) MySQL Workbench (官方工具)" -ForegroundColor Green
Write-Host "3) HeidiSQL (轻量快速)" -ForegroundColor Green
Write-Host "4) phpMyAdmin (Web 界面)" -ForegroundColor Green
Write-Host "5) 全部安装" -ForegroundColor Green
Write-Host "0) 退出" -ForegroundColor Red
Write-Host ""

$choice = Read-Host "请输入选项 (0-5)"

switch ($choice) {
    "1" {
        Write-Host ""
        Write-Host "📦 正在安装 DBeaver..." -ForegroundColor Cyan
        Install-DBeaver
    }
    "2" {
        Write-Host ""
        Write-Host "📦 正在安装 MySQL Workbench..." -ForegroundColor Cyan
        Install-MySQLWorkbench
    }
    "3" {
        Write-Host ""
        Write-Host "📦 正在安装 HeidiSQL..." -ForegroundColor Cyan
        Install-HeidiSQL
    }
    "4" {
        Write-Host ""
        Write-Host "📦 正在安装 phpMyAdmin..." -ForegroundColor Cyan
        Install-PhpMyAdmin
    }
    "5" {
        Write-Host ""
        Write-Host "📦 正在安装所有工具..." -ForegroundColor Cyan
        Install-DBeaver
        Install-MySQLWorkbench
        Install-HeidiSQL
        Install-PhpMyAdmin
    }
    "0" {
        Write-Host "退出安装" -ForegroundColor Yellow
        exit 0
    }
    default {
        Write-Host "❌ 无效选项" -ForegroundColor Red
        exit 1
    }
}

Write-Host ""
Write-Host "✅ 安装完成！" -ForegroundColor Green
Write-Host ""
Write-Host "下一步:" -ForegroundColor Yellow
Write-Host "1. 打开已安装的数据库工具" -ForegroundColor White
Write-Host "2. 连接到 express_db 数据库" -ForegroundColor White
Write-Host "3. 配置参数：" -ForegroundColor White
Write-Host "   - 主机: localhost" -ForegroundColor Gray
Write-Host "   - 端口: 3306" -ForegroundColor Gray
Write-Host "   - 用户: root" -ForegroundColor Gray
Write-Host "   - 密码: 你的MySQL密码" -ForegroundColor Gray
Write-Host "   - 数据库: express_db" -ForegroundColor Gray
Write-Host ""

# 安装函数
function Install-DBeaver {
    if (Test-Chocolatey) {
        choco install dbeaver -y
        Write-Host "✅ DBeaver 安装成功（Chocolatey）" -ForegroundColor Green
    }
    elseif (Test-Scoop) {
        scoop install dbeaver
        Write-Host "✅ DBeaver 安装成功（Scoop）" -ForegroundColor Green
    }
    else {
        Write-Host "📥 请手动安装:" -ForegroundColor Yellow
        Write-Host "   访问: https://dbeaver.io/download/" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "💡 推荐先安装包管理器:" -ForegroundColor Yellow
        Write-Host "   Chocolatey: https://chocolatey.org/install" -ForegroundColor Cyan
        Write-Host "   Scoop: https://scoop.sh/" -ForegroundColor Cyan
    }
}

function Install-MySQLWorkbench {
    if (Test-Chocolatey) {
        choco install mysql-workbench -y
        Write-Host "✅ MySQL Workbench 安装成功（Chocolatey）" -ForegroundColor Green
    }
    elseif (Test-Scoop) {
        scoop install mysql-workbench
        Write-Host "✅ MySQL Workbench 安装成功（Scoop）" -ForegroundColor Green
    }
    else {
        Write-Host "📥 请手动安装:" -ForegroundColor Yellow
        Write-Host "   访问: https://dev.mysql.com/downloads/workbench/" -ForegroundColor Cyan
    }
}

function Install-HeidiSQL {
    if (Test-Chocolatey) {
        choco install heidisql -y
        Write-Host "✅ HeidiSQL 安装成功（Chocolatey）" -ForegroundColor Green
    }
    else {
        Write-Host "📥 请手动安装:" -ForegroundColor Yellow
        Write-Host "   访问: https://www.heidisql.com/download.php" -ForegroundColor Cyan
    }
}

function Install-PhpMyAdmin {
    Write-Host "💡 phpMyAdmin 需要 Docker 或 Web 服务器" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "使用 Docker 启动（推荐）:" -ForegroundColor Cyan
    Write-Host "docker run --name phpmyadmin -d -e PMA_ARBITRARY=1 -p 8080:80 phpmyadmin/phpmyadmin" -ForegroundColor Gray
    Write-Host ""
    Write-Host "启动后访问: http://localhost:8080" -ForegroundColor Green
}
