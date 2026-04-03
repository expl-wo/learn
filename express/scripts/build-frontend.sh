#!/bin/bash

# 前后端分离构建脚本

echo "=========================================="
echo "  个人博客前后端分离构建脚本"
echo "=========================================="

# 颜色定义
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# 检查Node.js是否安装
if ! command -v node &> /dev/null; then
    echo -e "${RED}错误: Node.js 未安装${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Node.js 版本: $(node --version)${NC}"
echo -e "${GREEN}✓ npm 版本: $(npm --version)${NC}"
echo ""

# 构建前端
echo "=========================================="
echo "  开始构建前端项目"
echo "=========================================="

cd frontend

# 检查前端依赖是否安装
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}前端依赖未安装，正在安装...${NC}"
    npm install
    if [ $? -ne 0 ]; then
        echo -e "${RED}前端依赖安装失败${NC}"
        exit 1
    fi
    echo -e "${GREEN}✓ 前端依赖安装完成${NC}"
fi

# 构建前端
echo "正在构建前端..."
npm run build
if [ $? -ne 0 ]; then
    echo -e "${RED}前端构建失败${NC}"
    exit 1
fi

echo -e "${GREEN}✓ 前端构建完成${NC}"
cd ..

echo ""
echo "=========================================="
echo "  构建完成"
echo "=========================================="
echo -e "${GREEN}✓ 前端构建产物: frontend/dist/${NC}"
echo ""
echo "启动后端服务器:"
echo "  npm start"
echo ""
echo "访问应用:"
echo "  http://localhost:3000"
echo ""