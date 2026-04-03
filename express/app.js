var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var dataViewRouter = require('./routes/dataView');
var blogViewRouter = require('./routes/blog');
var apiRouter = require('./server/api');
var blogApiRouter = require('./server/blogApi');

var app = express();
const ejs = require('ejs');  // 引入EJS模块
const cors = require('cors');  // 引入CORS中间件

// 配置HTML渲染引擎
app.engine('html', ejs.__express);  // 注册.html文件的渲染方法
app.set('view engine', 'html');      // 设置默认视图引擎为HTML
app.set('views', path.join(__dirname, './views'));  // 视图目录（可选，默认为./views）

// view engine setup
// app.set('views', path.join(__dirname, 'views'));
// app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(cors()); // 启用CORS支持
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// 前端静态文件服务（用于生产环境）
app.use(express.static(path.join(__dirname, 'frontend/dist')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/dataView', dataViewRouter);
app.use('/blog', blogViewRouter);
app.use('/api', apiRouter);
app.use('/api', blogApiRouter); // 博客API路由

// 前端路由支持（SPA）
app.get('*', (req, res, next) => {
  // 如果是API请求，继续处理
  if (req.path.startsWith('/api')) {
    return next();
  }
  // 其他请求返回前端index.html
  res.sendFile(path.join(__dirname, 'frontend/dist/index.html'));
});

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
