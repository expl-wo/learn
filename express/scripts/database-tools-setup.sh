#!/bin/bash

# 数据库工具快速设置脚本
# 支持安装常用的数据库管理工具

echo "🔧 数据库可视化工具安装脚本"
echo "====================================="
echo ""

# 检测操作系统
OS="$(uname -s)"
case "${OS}" in
    Linux*)     MACHINE=Linux;;
    Darwin*)    MACHINE=Mac;;
    CYGWIN*)    MACHINE=Cygwin;;
    MINGW*)     MACHINE=MinGw;;
    MSYS*)      MACHINE=MSys;;
    *)          MACHINE="UNKNOWN:${OS}"
esac

echo "检测到系统: ${MACHINE}"
echo ""

# 菜单
echo "请选择要安装的数据库工具:"
echo "1) DBeaver (推荐，跨平台，免费)"
echo "2) MySQL Workbench (官方工具)"
echo "3) HeidiSQL (Windows only)"
echo "4) phpMyAdmin (Web 界面)"
echo "5) 全部安装"
echo "0) 退出"
echo ""

read -p "请输入选项 (0-5): " choice

case $choice in
    1)
        echo ""
        echo "📦 正在安装 DBeaver..."
        install_dbeaver
        ;;
    2)
        echo ""
        echo "📦 正在安装 MySQL Workbench..."
        install_mysql_workbench
        ;;
    3)
        echo ""
        echo "📦 正在安装 HeidiSQL..."
        install_heidisql
        ;;
    4)
        echo ""
        echo "📦 正在安装 phpMyAdmin..."
        install_phpmyadmin
        ;;
    5)
        echo ""
        echo "📦 正在安装所有工具..."
        install_dbeaver
        install_mysql_workbench
        if [ "$MACHINE" = "Cygwin" ] || [ "$MACHINE" = "MinGw" ] || [ "$MACHINE" = "MSys" ]; then
            install_heidisql
        fi
        install_phpmyadmin
        ;;
    0)
        echo "退出安装"
        exit 0
        ;;
    *)
        echo "无效选项"
        exit 1
        ;;
esac

echo ""
echo "✅ 安装完成！"
echo ""
echo "下一步："
echo "1. 打开已安装的数据库工具"
echo "2. 连接到 express_db 数据库"
echo "3. 配置参数："
echo "   - 主机: localhost"
echo "   - 端口: 3306"
echo "   - 用户: root"
echo "   - 密码: 你的MySQL密码"
echo "   - 数据库: express_db"
echo ""

# 安装函数
install_dbeaver() {
    if [ "$MACHINE" = "Mac" ]; then
        if command -v brew &> /dev/null; then
            brew install --cask dbeaver-community
            echo "✅ DBeaver 安装成功（macOS + Homebrew）"
        else
            echo "❌ 请先安装 Homebrew"
            echo "   访问: https://brew.sh/"
        fi
    elif [ "$MACHINE" = "Linux" ]; then
        if command -v snap &> /dev/null; then
            sudo snap install dbeaver-ce
            echo "✅ DBeaver 安装成功（Linux + Snap）"
        else
            echo "请访问 https://dbeaver.io/download/ 下载安装包"
        fi
    else
        echo "Windows 用户请访问:"
        echo "https://dbeaver.io/download/"
    fi
}

install_mysql_workbench() {
    if [ "$MACHINE" = "Mac" ]; then
        if command -v brew &> /dev/null; then
            brew install --cask mysqlworkbench
            echo "✅ MySQL Workbench 安装成功（macOS + Homebrew）"
        fi
    elif [ "$MACHINE" = "Linux" ]; then
        sudo apt update
        sudo apt install mysql-workbench
        echo "✅ MySQL Workbench 安装成功（Linux）"
    else
        echo "Windows 用户请访问:"
        echo "https://dev.mysql.com/downloads/workbench/"
    fi
}

install_heidisql() {
    if [ "$MACHINE" = "Cygwin" ] || [ "$MACHINE" = "MinGw" ] || [ "$MACHINE" = "MSys" ]; then
        if command -v choco &> /dev/null; then
            choco install heidisql
            echo "✅ HeidiSQL 安装成功（Windows + Chocolatey）"
        else
            echo "请访问 https://www.heidisql.com/download.php 下载"
        fi
    else
        echo "HeidiSQL 仅支持 Windows"
    fi
}

install_phpmyadmin() {
    if command -v docker &> /dev/null; then
        echo "正在使用 Docker 启动 phpMyAdmin..."
        docker run --name phpmyadmin -d -e PMA_ARBITRARY=1 -p 8080:80 phpmyadmin/phpmyadmin
        echo "✅ phpMyAdmin 启动成功！"
        echo "   访问地址: http://localhost:8080"
    else
        echo "❌ 需要先安装 Docker"
        echo "   访问: https://docs.docker.com/get-docker/"
    fi
}
