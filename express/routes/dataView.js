var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/', function (req, res, next) {
    res.render('dataView', { title: 'dataView' });
});

module.exports = router;