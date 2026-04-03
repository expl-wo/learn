const mysql = require('mysql2/promise');
require('dotenv').config();

/**
 * 数据库连接池配置
 * 使用连接池可以提高数据库性能，避免频繁创建和销毁连接
 */
const poolConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'express_db',
  waitForConnections: true,
  connectionLimit: 10, // 连接池最大连接数
  queueLimit: 0, // 队列中等待的最大请求数，0表示无限制
  enableKeepAlive: true, // 启用TCP keep-alive
  keepAliveInitialDelay: 0,
};

// 创建连接池
const pool = mysql.createPool(poolConfig);

/**
 * 测试数据库连接
 */
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✅ 数据库连接成功');
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ 数据库连接失败:', error.message);
    return false;
  }
}

/**
 * 执行查询
 * @param {string} sql - SQL查询语句
 * @param {Array} params - 查询参数
 * @returns {Promise} 查询结果
 */
async function query(sql, params = []) {
  try {
    const [rows] = await pool.execute(sql, params);
    return {
      success: true,
      data: rows,
    };
  } catch (error) {
    console.error('数据库查询错误:', error);
    return {
      success: false,
      error: error.message,
    };
  }
}

/**
 * 获取单条记录
 * @param {string} sql - SQL查询语句
 * @param {Array} params - 查询参数
 * @returns {Promise} 查询结果
 */
async function queryOne(sql, params = []) {
  try {
    const [rows] = await pool.execute(sql, params);
    if (rows.length === 0) {
      return {
        success: false,
        message: '记录不存在',
      };
    }
    return {
      success: true,
      data: rows[0],
    };
  } catch (error) {
    console.error('数据库查询错误:', error);
    return {
      success: false,
      error: error.message,
    };
  }
}

/**
 * 插入记录
 * @param {string} table - 表名
 * @param {Object} data - 要插入的数据
 * @returns {Promise} 插入结果
 */
async function insert(table, data) {
  try {
    const keys = Object.keys(data);
    const values = Object.values(data);
    const placeholders = keys.map(() => '?').join(',');

    const sql = `INSERT INTO ${table} (${keys.join(',')}) VALUES (${placeholders})`;
    const [result] = await pool.execute(sql, values);

    return {
      success: true,
      insertId: result.insertId,
      affectedRows: result.affectedRows,
    };
  } catch (error) {
    console.error('数据库插入错误:', error);
    return {
      success: false,
      error: error.message,
    };
  }
}

/**
 * 更新记录
 * @param {string} table - 表名
 * @param {Object} data - 要更新的数据
 * @param {Object} where - 更新条件
 * @returns {Promise} 更新结果
 */
async function update(table, data, where) {
  try {
    const setData = Object.keys(data).map(key => `${key} = ?`).join(',');
    const whereData = Object.keys(where).map(key => `${key} = ?`).join(' AND ');

    const sql = `UPDATE ${table} SET ${setData} WHERE ${whereData}`;
    const values = [...Object.values(data), ...Object.values(where)];

    const [result] = await pool.execute(sql, values);

    return {
      success: true,
      affectedRows: result.affectedRows,
    };
  } catch (error) {
    console.error('数据库更新错误:', error);
    return {
      success: false,
      error: error.message,
    };
  }
}

/**
 * 删除记录
 * @param {string} table - 表名
 * @param {Object} where - 删除条件
 * @returns {Promise} 删除结果
 */
async function remove(table, where) {
  try {
    const whereData = Object.keys(where).map(key => `${key} = ?`).join(' AND ');
    const sql = `DELETE FROM ${table} WHERE ${whereData}`;

    const [result] = await pool.execute(sql, Object.values(where));

    return {
      success: true,
      affectedRows: result.affectedRows,
    };
  } catch (error) {
    console.error('数据库删除错误:', error);
    return {
      success: false,
      error: error.message,
    };
  }
}

/**
 * 开始事务
 * @returns {Promise} 事务连接
 */
async function beginTransaction() {
  const connection = await pool.getConnection();
  await connection.beginTransaction();
  return connection;
}

/**
 * 提交事务
 * @param {Object} connection - 事务连接
 */
async function commitTransaction(connection) {
  await connection.commit();
  connection.release();
}

/**
 * 回滚事务
 * @param {Object} connection - 事务连接
 */
async function rollbackTransaction(connection) {
  await connection.rollback();
  connection.release();
}

/**
 * 关闭连接池
 */
async function closePool() {
  try {
    await pool.end();
    console.log('数据库连接池已关闭');
  } catch (error) {
    console.error('关闭连接池失败:', error);
  }
}

/**
 * 获取连接池状态
 */
function getPoolStatus() {
  return {
    totalConnections: pool.pool._allConnections.length,
    freeConnections: pool.pool._freeConnections.length,
    waitingRequests: pool.pool._connectionQueue.length,
  };
}

// 导出数据库操作方法
module.exports = {
  pool,
  testConnection,
  query,
  queryOne,
  insert,
  update,
  remove,
  beginTransaction,
  commitTransaction,
  rollbackTransaction,
  closePool,
  getPoolStatus,
};
