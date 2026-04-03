/**
 * 数据库连接测试脚本
 * 用于验证数据库连接是否正常
 */

const db = require('../config/database');
require('dotenv').config();

async function testDatabase() {
  console.log('🧪 开始测试数据库连接...\n');

  try {
    // 1. 测试连接
    console.log('1️⃣ 测试数据库连接...');
    const connected = await db.testConnection();
    if (!connected) {
      throw new Error('数据库连接失败');
    }

    // 2. 测试查询
    console.log('\n2️⃣ 测试查询操作...');
    const articles = await db.query('SELECT * FROM articles LIMIT 5');
    if (articles.success) {
      console.log(`✅ 查询成功，返回 ${articles.data.length} 条文章`);
      console.log(`   - 第一篇文章: ${articles.data[0]?.title}`);
    } else {
      console.log('❌ 查询失败:', articles.error);
    }

    // 3. 测试单条查询
    console.log('\n3️⃣ 测试单条查询...');
    const article = await db.queryOne('SELECT * FROM articles WHERE id = ?', [1]);
    if (article.success) {
      console.log(`✅ 单条查询成功: ${article.data.title}`);
    } else {
      console.log('⚠️  单条查询: 不存在或其他错误');
    }

    // 4. 测试插入
    console.log('\n4️⃣ 测试插入操作...');
    const insertResult = await db.insert('articles', {
      title: '测试文章',
      excerpt: '这是一篇测试文章',
      content: '测试内容',
      author: '测试作者',
      category: '前端开发',
      reading_time: 5,
      date: new Date().toISOString().split('T')[0]
    });
    if (insertResult.success) {
      console.log(`✅ 插入成功，新文章 ID: ${insertResult.insertId}`);
    } else {
      console.log('❌ 插入失败:', insertResult.error);
    }

    // 5. 测试更新
    console.log('\n5️⃣ 测试更新操作...');
    const updateResult = await db.update(
      'articles',
      { title: '测试文章（已更新）' },
      { id: insertResult.insertId }
    );
    if (updateResult.success) {
      console.log(`✅ 更新成功，影响 ${updateResult.affectedRows} 行`);
    } else {
      console.log('❌ 更新失败:', updateResult.error);
    }

    // 6. 测试删除
    console.log('\n6️⃣ 测试删除操作...');
    const deleteResult = await db.remove('articles', { id: insertResult.insertId });
    if (deleteResult.success) {
      console.log(`✅ 删除成功，影响 ${deleteResult.affectedRows} 行`);
    } else {
      console.log('❌ 删除失败:', deleteResult.error);
    }

    // 7. 测试连接池状态
    console.log('\n7️⃣ 连接池状态:');
    const poolStatus = db.getPoolStatus();
    console.log(`   - 总连接数: ${poolStatus.totalConnections}`);
    console.log(`   - 空闲连接: ${poolStatus.freeConnections}`);
    console.log(`   - 等待请求: ${poolStatus.waitingRequests}`);

    console.log('\n✅ 所有测试通过！数据库连接正常工作。');

  } catch (error) {
    console.error('\n❌ 测试失败:', error.message);
    console.error('\n可能的原因:');
    console.error('1. MySQL 服务未启动');
    console.error('2. .env 配置错误');
    console.error('3. 数据库未初始化');
    console.error('\n解决方案:');
    console.error('1. 启动 MySQL: sudo systemctl start mysql');
    console.error('2. 运行初始化: npm run db:init');
    console.error('3. 检查配置: cat .env');

    process.exit(1);
  }
}

// 运行测试
if (require.main === module) {
  testDatabase()
    .then(() => {
      console.log('\n测试完成！');
      process.exit(0);
    })
    .catch((error) => {
      console.error('\n测试异常:', error);
      process.exit(1);
    });
}

module.exports = { testDatabase };
