@echo off
chcp 65001 >nul
echo ==========================================
echo   个人博客前后端分离构建脚本
echo ==========================================
echo.

REM 检查Node.js是否安装
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [错误] Node.js 未安装
    pause
    exit /b 1
)

echo [√] Node.js 版本:
node --version
echo [√] npm 版本:
npm --version
echo.

REM 构建前端
echo ==========================================
echo   开始构建前端项目
echo ==========================================

cd frontend

REM 检查前端依赖是否安装
if not exist "node_modules" (
    echo [!] 前端依赖未安装，正在安装...
    call npm install
    if %errorlevel% neq 0 (
        echo [错误] 前端依赖安装失败
        pause
        exit /b 1
    )
    echo [√] 前端依赖安装完成
)

REM 构建前端
echo 正在构建前端...
call npm run build
if %errorlevel% neq 0 (
    echo [错误] 前端构建失败
    pause
    exit /b 1
)

echo [√] 前端构建完成
cd ..

echo.
echo ==========================================
echo   构建完成
echo ==========================================
echo [√] 前端构建产物: frontend\dist\
echo.
echo 启动后端服务器:
echo   npm start
echo.
echo 访问应用:
echo   http://localhost:3000
echo.
pause