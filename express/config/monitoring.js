const promClient = require('prom-client');
const logger = require('./logger');

// 创建指标注册表
const register = new promClient.Registry();

// 添加默认指标
promClient.collectDefaultMetrics({ register });

// HTTP请求计数器
const httpRequestsTotal = new promClient.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status_code', 'ip'],
  registers: [register]
});

// HTTP请求持续时间
const httpRequestDuration = new promClient.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [0.1, 0.5, 1, 1.5, 2, 5, 10],
  registers: [register]
});

// HTTP请求大小
const httpRequestSize = new promClient.Histogram({
  name: 'http_request_size_bytes',
  help: 'Size of HTTP requests in bytes',
  labelNames: ['method', 'route'],
  buckets: [100, 1000, 10000, 100000, 1000000],
  registers: [register]
});

// HTTP响应大小
const httpResponseSize = new promClient.Histogram({
  name: 'http_response_size_bytes',
  help: 'Size of HTTP responses in bytes',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [100, 1000, 10000, 100000, 1000000],
  registers: [register]
});

// 活跃连接数
const activeConnections = new promClient.Gauge({
  name: 'active_connections',
  help: 'Number of active connections',
  registers: [register]
});

// 数据库连接池状态
const dbConnectionsActive = new promClient.Gauge({
  name: 'db_connections_active',
  help: 'Number of active database connections',
  registers: [register]
});

const dbConnectionsIdle = new promClient.Gauge({
  name: 'db_connections_idle',
  help: 'Number of idle database connections',
  registers: [register]
});

// 数据库查询持续时间
const dbQueryDuration = new promClient.Histogram({
  name: 'db_query_duration_seconds',
  help: 'Duration of database queries in seconds',
  labelNames: ['operation', 'table'],
  buckets: [0.01, 0.05, 0.1, 0.5, 1, 2, 5],
  registers: [register]
});

// 缓存操作计数器
const cacheOperations = new promClient.Counter({
  name: 'cache_operations_total',
  help: 'Total number of cache operations',
  labelNames: ['operation', 'result'],
  registers: [register]
});

// 缓存命中率
const cacheHitRate = new promClient.Gauge({
  name: 'cache_hit_rate',
  help: 'Cache hit rate',
  registers: [register]
});

// 内存使用情况
const memoryUsage = new promClient.Gauge({
  name: 'memory_usage_bytes',
  help: 'Memory usage in bytes',
  labelNames: ['type'],
  registers: [register]
});

// CPU使用率
const cpuUsage = new promClient.Gauge({
  name: 'cpu_usage_percent',
  help: 'CPU usage percentage',
  registers: [register]
});

// 错误计数器
const errorCount = new promClient.Counter({
  name: 'errors_total',
  help: 'Total number of errors',
  labelNames: ['type', 'location'],
  registers: [register]
});

// 业务指标
const userRegistrations = new promClient.Counter({
  name: 'user_registrations_total',
  help: 'Total number of user registrations',
  registers: [register]
});

const ordersCreated = new promClient.Counter({
  name: 'orders_created_total',
  help: 'Total number of orders created',
  labelNames: ['status'],
  registers: [register]
});

const revenue = new promClient.Counter({
  name: 'revenue_total',
  help: 'Total revenue',
  labelNames: ['currency'],
  registers: [register]
});

// 监控中间件
const monitoringMiddleware = (req, res, next) => {
  const start = Date.now();
  const route = req.route ? req.route.path : req.path;
  
  // 增加活跃连接数
  activeConnections.inc();
  
  // 记录请求大小
  const contentLength = req.get('Content-Length');
  if (contentLength) {
    httpRequestSize.observe(
      { method: req.method, route },
      parseInt(contentLength)
    );
  }
  
  res.on('finish', () => {
    const duration = (Date.now() - start) / 1000;
    const statusCode = res.statusCode.toString();
    const ip = req.ip || req.connection.remoteAddress;
    
    // 记录HTTP指标
    httpRequestsTotal.inc({
      method: req.method,
      route,
      status_code: statusCode,
      ip
    });
    
    httpRequestDuration.observe(
      { method: req.method, route, status_code: statusCode },
      duration
    );
    
    // 记录响应大小
    const responseSize = res.get('Content-Length');
    if (responseSize) {
      httpResponseSize.observe(
        { method: req.method, route, status_code: statusCode },
        parseInt(responseSize)
      );
    }
    
    // 减少活跃连接数
    activeConnections.dec();
    
    // 记录慢请求
    if (duration > 2) {
      logger.warn('Slow HTTP request', {
        method: req.method,
        route,
        statusCode,
        duration: `${duration}s`,
        ip
      });
    }
  });
  
  next();
};

// 数据库监控
const dbMonitoring = {
  queryStart(operation, table) {
    return Date.now();
  },
  
  queryEnd(startTime, operation, table, error = null) {
    const duration = (Date.now() - startTime) / 1000;
    
    dbQueryDuration.observe({ operation, table }, duration);
    
    if (error) {
      errorCount.inc({ type: 'database', location: `${operation}.${table}` });
    }
    
    if (duration > 1) {
      logger.warn('Slow database query', {
        operation,
        table,
        duration: `${duration}s`,
        error: error ? error.message : null
      });
    }
  },
  
  updateConnectionPool(active, idle) {
    dbConnectionsActive.set(active);
    dbConnectionsIdle.set(idle);
  }
};

// 缓存监控
const cacheMonitoring = {
  hit(key) {
    cacheOperations.inc({ operation: 'get', result: 'hit' });
    this.updateHitRate();
  },
  
  miss(key) {
    cacheOperations.inc({ operation: 'get', result: 'miss' });
    this.updateHitRate();
  },
  
  set(key) {
    cacheOperations.inc({ operation: 'set', result: 'success' });
  },
  
  delete(key) {
    cacheOperations.inc({ operation: 'delete', result: 'success' });
  },
  
  updateHitRate() {
    // 计算缓存命中率
    const hits = cacheOperations.get({ operation: 'get', result: 'hit' }) || 0;
    const misses = cacheOperations.get({ operation: 'get', result: 'miss' }) || 0;
    const total = hits + misses;
    
    if (total > 0) {
      cacheHitRate.set(hits / total);
    }
  }
};

// 系统监控
const systemMonitoring = {
  updateMemoryUsage() {
    const usage = process.memoryUsage();
    memoryUsage.set({ type: 'rss' }, usage.rss);
    memoryUsage.set({ type: 'heapTotal' }, usage.heapTotal);
    memoryUsage.set({ type: 'heapUsed' }, usage.heapUsed);
    memoryUsage.set({ type: 'external' }, usage.external);
  },
  
  updateCpuUsage() {
    const usage = process.cpuUsage();
    const total = usage.user + usage.system;
    cpuUsage.set(total / 1000000); // 转换为秒
  },
  
  startPeriodicUpdates() {
    // 每5秒更新一次系统指标
    setInterval(() => {
      this.updateMemoryUsage();
      this.updateCpuUsage();
    }, 5000);
  }
};

// 业务监控
const businessMonitoring = {
  userRegistered() {
    userRegistrations.inc();
    logger.business('user_registered', null);
  },
  
  orderCreated(status, amount, currency = 'CNY') {
    ordersCreated.inc({ status });
    revenue.inc({ currency }, amount);
    logger.business('order_created', null, { status, amount, currency });
  },
  
  paymentReceived(amount, currency = 'CNY') {
    revenue.inc({ currency }, amount);
    logger.business('payment_received', null, { amount, currency });
  }
};

// 健康检查
const healthCheck = async (req, res) => {
  const health = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    version: process.env.npm_package_version || '1.0.0',
    checks: {}
  };
  
  try {
    // 检查数据库连接
    const db = require('../config/database');
    const connection = await db.getConnection();
    await connection.ping();
    connection.release();
    health.checks.database = 'ok';
  } catch (error) {
    health.status = 'unhealthy';
    health.checks.database = 'error';
    logger.error('Database health check failed', { error: error.message });
  }
  
  try {
    // 检查Redis连接
    const redis = require('../config/redis');
    await redis.ping();
    health.checks.redis = 'ok';
  } catch (error) {
    health.status = 'unhealthy';
    health.checks.redis = 'error';
    logger.error('Redis health check failed', { error: error.message });
  }
  
  // 检查内存使用
  const memoryUsage = process.memoryUsage();
  const memoryUsagePercent = (memoryUsage.heapUsed / memoryUsage.heapTotal) * 100;
  
  if (memoryUsagePercent > 90) {
    health.status = 'unhealthy';
    health.checks.memory = 'critical';
  } else if (memoryUsagePercent > 80) {
    health.status = 'degraded';
    health.checks.memory = 'warning';
  } else {
    health.checks.memory = 'ok';
  }
  
  health.memory = {
    used: `${Math.round(memoryUsage.heapUsed / 1024 / 1024)}MB`,
    total: `${Math.round(memoryUsage.heapTotal / 1024 / 1024)}MB`,
    percentage: `${Math.round(memoryUsagePercent)}%`
  };
  
  const statusCode = health.status === 'healthy' ? 200 : 
                    health.status === 'degraded' ? 200 : 503;
  
  res.status(statusCode).json(health);
};

// 就绪检查
const readinessCheck = async (req, res) => {
  // 检查应用是否准备好接收流量
  const ready = {
    status: 'ready',
    timestamp: new Date().toISOString(),
    checks: {}
  };
  
  try {
    // 检查关键依赖
    const db = require('../config/database');
    const connection = await db.getConnection();
    await connection.ping();
    connection.release();
    ready.checks.database = 'ok';
  } catch (error) {
    ready.status = 'not_ready';
    ready.checks.database = 'error';
  }
  
  const statusCode = ready.status === 'ready' ? 200 : 503;
  res.status(statusCode).json(ready);
};

// 存活检查
const livenessCheck = (req, res) => {
  // 简单的存活检查
  res.status(200).json({
    status: 'alive',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
};

// 指标端点
const metricsEndpoint = async (req, res) => {
  try {
    res.set('Content-Type', register.contentType);
    res.end(await register.metrics());
  } catch (error) {
    logger.error('Error generating metrics', { error: error.message });
    res.status(500).end();
  }
};

// 启动系统监控
systemMonitoring.startPeriodicUpdates();

module.exports = {
  monitoringMiddleware,
  dbMonitoring,
  cacheMonitoring,
  systemMonitoring,
  businessMonitoring,
  healthCheck,
  readinessCheck,
  livenessCheck,
  metricsEndpoint,
  register
};