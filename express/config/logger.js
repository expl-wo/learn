const winston = require('winston');
const path = require('path');
const fs = require('fs');

// 确保日志目录存在
const logDir = path.join(__dirname, '../logs');
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

// 自定义日志格式
const logFormat = winston.format.combine(
  winston.format.timestamp({
    format: 'YYYY-MM-DD HH:mm:ss'
  }),
  winston.format.errors({ stack: true }),
  winston.format.json(),
  winston.format.printf(({ timestamp, level, message, stack, ...meta }) => {
    let log = `${timestamp} [${level.toUpperCase()}]: ${message}`;
    
    // 添加堆栈信息
    if (stack) {
      log += `\n${stack}`;
    }
    
    // 添加元数据
    if (Object.keys(meta).length > 0) {
      log += `\n${JSON.stringify(meta, null, 2)}`;
    }
    
    return log;
  })
);

// 创建日志传输器
const transports = [
  // 错误日志文件
  new winston.transports.File({
    filename: path.join(logDir, 'error.log'),
    level: 'error',
    format: logFormat,
    maxsize: 5242880, // 5MB
    maxFiles: 5,
    tailable: true
  }),
  
  // 警告日志文件
  new winston.transports.File({
    filename: path.join(logDir, 'warn.log'),
    level: 'warn',
    format: logFormat,
    maxsize: 5242880,
    maxFiles: 5,
    tailable: true
  }),
  
  // 组合日志文件
  new winston.transports.File({
    filename: path.join(logDir, 'combined.log'),
    format: logFormat,
    maxsize: 5242880,
    maxFiles: 10,
    tailable: true
  }),
  
  // 访问日志文件
  new winston.transports.File({
    filename: path.join(logDir, 'access.log'),
    level: 'http',
    format: logFormat,
    maxsize: 10485760, // 10MB
    maxFiles: 7,
    tailable: true
  })
];

// 开发环境添加控制台输出
if (process.env.NODE_ENV !== 'production') {
  transports.push(
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      )
    })
  );
}

// 创建logger实例
const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: logFormat,
  defaultMeta: { 
    service: 'express-app',
    version: process.env.npm_package_version || '1.0.0'
  },
  transports,
  // 异常处理
  exceptionHandlers: [
    new winston.transports.File({
      filename: path.join(logDir, 'exceptions.log'),
      maxsize: 5242880,
      maxFiles: 3
    })
  ],
  // 拒绝处理
  rejectionHandlers: [
    new winston.transports.File({
      filename: path.join(logDir, 'rejections.log'),
      maxsize: 5242880,
      maxFiles: 3
    })
  ]
});

// 创建HTTP请求日志中间件
logger.httpLogger = (req, res, next) => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = Date.now() - start;
    const logData = {
      method: req.method,
      url: req.originalUrl,
      status: res.statusCode,
      duration: `${duration}ms`,
      ip: req.ip || req.connection.remoteAddress,
      userAgent: req.get('User-Agent'),
      contentLength: res.get('Content-Length')
    };
    
    // 记录访问日志
    logger.http('HTTP Request', logData);
    
    // 记录慢请求
    if (duration > 1000) {
      logger.warn('Slow Request Detected', {
        ...logData,
        threshold: '1000ms'
      });
    }
    
    // 记录错误请求
    if (res.statusCode >= 400) {
      logger.error('HTTP Error Response', logData);
    }
  });
  
  next();
};

// 创建数据库日志方法
logger.db = (operation, table, duration, error = null) => {
  const logData = {
    operation,
    table,
    duration: `${duration}ms`
  };
  
  if (error) {
    logger.error('Database Error', { ...logData, error: error.message });
  } else {
    if (duration > 100) {
      logger.warn('Slow Database Query', logData);
    } else {
      logger.debug('Database Query', logData);
    }
  }
};

// 创建缓存日志方法
logger.cache = (operation, key, hit = null, duration = null) => {
  const logData = {
    operation,
    key
  };
  
  if (hit !== null) {
    logData.hit = hit;
  }
  
  if (duration !== null) {
    logData.duration = `${duration}ms`;
  }
  
  logger.debug('Cache Operation', logData);
};

// 创建安全日志方法
logger.security = (event, details = {}) => {
  logger.warn('Security Event', {
    event,
    timestamp: new Date().toISOString(),
    ...details
  });
};

// 创建性能日志方法
logger.performance = (metric, value, unit = 'ms') => {
  logger.info('Performance Metric', {
    metric,
    value,
    unit,
    timestamp: new Date().toISOString()
  });
};

// 创建业务日志方法
logger.business = (event, userId, details = {}) => {
  logger.info('Business Event', {
    event,
    userId,
    timestamp: new Date().toISOString(),
    ...details
  });
};

// 日志轮转和清理
logger.rotateLogs = () => {
  const maxAge = 30 * 24 * 60 * 60 * 1000; // 30天
  const now = Date.now();
  
  fs.readdir(logDir, (err, files) => {
    if (err) {
      logger.error('Error reading log directory', { error: err.message });
      return;
    }
    
    files.forEach(file => {
      const filePath = path.join(logDir, file);
      fs.stat(filePath, (err, stats) => {
        if (err) {
          logger.error('Error getting file stats', { 
            file, 
            error: err.message 
          });
          return;
        }
        
        if (now - stats.mtime.getTime() > maxAge) {
          fs.unlink(filePath, (err) => {
            if (err) {
              logger.error('Error deleting old log file', { 
                file, 
                error: err.message 
              });
            } else {
              logger.info('Deleted old log file', { file });
            }
          });
        }
      });
    });
  });
};

// 每天清理一次旧日志
setInterval(logger.rotateLogs, 24 * 60 * 60 * 1000);

// 导出logger
module.exports = logger;