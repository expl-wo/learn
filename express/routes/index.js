var express = require('express');
var router = express.Router();

// 中间件 - 所有用户路由都会执行
router.use((req, res, next) => {
  console.log('Time:', Date.now());
  next();
});

/* GET home page. */
router.get('/', function (req, res, next) {
  res.render('index', { title: 'Express' });
});


router.get('/express/list', function (req, res, next) {
  const newUser = { id: 1, name: 'John Doe' };
  users.push(newUser);
  res.status(201).json(newUser);
});


router.get('/blog', function (req, res, next) {
  res.render('blog', { title: 'Blog' });
});


module.exports = router;
