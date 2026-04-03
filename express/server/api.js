const express = require('express');
const router = express.Router();

router.get('/productList', (req, res) => {
    res.json({
        data: [
            { id: 1, name: '手机' },
            { id: 2, name: '电脑' },//模拟商品列表
        ],
    });//返回json数据
});

module.exports = router;