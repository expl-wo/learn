/**
 * 数据库初始化脚本
 * 创建数据库、表结构和初始数据
 */

const mysql = require('mysql2/promise');
require('dotenv').config();

// 数据库配置
const config = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'express_db',
};

/**
 * 创建数据库
 */
async function createDatabase() {
  try {
    const connection = await mysql.createConnection({
      host: config.host,
      port: config.port,
      user: config.user,
      password: config.password,
    });

    await connection.query(`DROP DATABASE IF EXISTS ${config.database}`);
    await connection.query(`CREATE DATABASE ${config.database} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
    console.log(`✅ 数据库 "${config.database}" 创建成功`);

    await connection.end();
  } catch (error) {
    console.error('❌ 创建数据库失败:', error.message);
    throw error;
  }
}

/**
 * 创建表结构
 */
async function createTables() {
  try {
    const connection = await mysql.createConnection(config);

    // 创建文章表
    await connection.query(`
      CREATE TABLE IF NOT EXISTS articles (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        excerpt TEXT,
        content LONGTEXT,
        author VARCHAR(100),
        date DATE,
        category VARCHAR(100),
        reading_time INT DEFAULT 0,
        views INT DEFAULT 0,
        likes INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_category (category),
        INDEX idx_date (date),
        FULLTEXT INDEX idx_content (title, excerpt, content)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);
    console.log('✅ 表 "articles" 创建成功');

    // 创建分类表
    await connection.query(`
      CREATE TABLE IF NOT EXISTS categories (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        slug VARCHAR(100) NOT NULL UNIQUE,
        description TEXT,
        count INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_slug (slug)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);
    console.log('✅ 表 "categories" 创建成功');

    // 创建标签表
    await connection.query(`
      CREATE TABLE IF NOT EXISTS tags (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(50) NOT NULL,
        slug VARCHAR(50) NOT NULL UNIQUE,
        count INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_slug (slug)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);
    console.log('✅ 表 "tags" 创建成功');

    // 创建文章标签关联表
    await connection.query(`
      CREATE TABLE IF NOT EXISTS article_tags (
        article_id INT NOT NULL,
        tag_id INT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        PRIMARY KEY (article_id, tag_id),
        FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE,
        FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE CASCADE,
        INDEX idx_article_id (article_id),
        INDEX idx_tag_id (tag_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);
    console.log('✅ 表 "article_tags" 创建成功');

    // 创建评论表
    await connection.query(`
      CREATE TABLE IF NOT EXISTS comments (
        id INT AUTO_INCREMENT PRIMARY KEY,
        article_id INT NOT NULL,
        author VARCHAR(100) NOT NULL,
        email VARCHAR(255),
        content TEXT NOT NULL,
        date DATE,
        status VARCHAR(20) DEFAULT 'approved',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE,
        INDEX idx_article_id (article_id),
        INDEX idx_date (date),
        INDEX idx_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);
    console.log('✅ 表 "comments" 创建成功');

    // 创建作者表
    await connection.query(`
      CREATE TABLE IF NOT EXISTS authors (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        bio TEXT,
        avatar VARCHAR(500),
        email VARCHAR(255) UNIQUE,
        website VARCHAR(255),
        github VARCHAR(255),
        twitter VARCHAR(255),
        linkedin VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);
    console.log('✅ 表 "authors" 创建成功');

    // 创建用户表
    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(50) NOT NULL UNIQUE,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(20) DEFAULT 'user',
        avatar VARCHAR(500),
        status VARCHAR(20) DEFAULT 'active',
        last_login TIMESTAMP NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_username (username),
        INDEX idx_email (email),
        INDEX idx_status (status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    `);
    console.log('✅ 表 "users" 创建成功');

    await connection.end();
  } catch (error) {
    console.error('❌ 创建表失败:', error.message);
    throw error;
  }
}

/**
 * 插入初始数据
 */
async function seedData() {
  try {
    const connection = await mysql.createConnection(config);

    // 插入分类数据
    const categories = [
      { name: '前端开发', slug: 'frontend', description: '前端开发相关文章' },
      { name: '后端技术', slug: 'backend', description: '后端开发技术' },
      { name: '性能优化', slug: 'performance', description: '性能优化技巧' },
      { name: '开发工具', slug: 'tools', description: '开发工具使用指南' },
      { name: '生活感悟', slug: 'life', description: '生活感悟和思考' },
    ];

    for (const category of categories) {
      await connection.query(
        'INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)',
        [category.name, category.slug, category.description]
      );
    }
    console.log('✅ 分类数据插入成功');

    // 插入标签数据
    const tags = [
      { name: 'JavaScript', slug: 'javascript' },
      { name: 'Vue.js', slug: 'vue' },
      { name: 'CSS', slug: 'css' },
      { name: 'HTML', slug: 'html' },
      { name: 'Node.js', slug: 'nodejs' },
      { name: 'Webpack', slug: 'webpack' },
    ];

    for (const tag of tags) {
      await connection.query(
        'INSERT INTO tags (name, slug) VALUES (?, ?)',
        [tag.name, tag.slug]
      );
    }
    console.log('✅ 标签数据插入成功');

    // 插入作者数据
    await connection.query(
      `INSERT INTO authors (name, bio, avatar, email) VALUES (?, ?, ?, ?)`,
      [
        '张三',
        '热爱编程的前端开发者，专注于Web技术学习和分享。喜欢探索新技术，致力于写出优雅高效的代码。',
        'https://picsum.photos/seed/avatar/100/100.jpg',
        'example@email.com',
      ]
    );
    console.log('✅ 作者数据插入成功');

    // 插入文章数据
    const articles = [
      {
        title: '深入理解JavaScript异步编程',
        excerpt: '异步编程是JavaScript中的核心概念之一。本文将深入探讨Promise、async/await等异步编程模式。',
        content: '异步编程是JavaScript中的核心概念之一。本文将深入探讨Promise、async/await等异步编程模式，帮助你更好地理解和处理JavaScript中的异步操作。',
        author: '张三',
        date: '2024-01-15',
        category: '前端开发',
        reading_time: 8,
      },
      {
        title: 'CSS Grid布局完全指南',
        excerpt: 'CSS Grid是现代网页布局的强大工具。在这篇文章中，我们将全面介绍CSS Grid的各种特性和用法。',
        content: 'CSS Grid是现代网页布局的强大工具。在这篇文章中，我们将全面介绍CSS Grid的各种特性和用法，包括网格容器、网格项目、网格线等概念。',
        author: '张三',
        date: '2024-01-10',
        category: '前端开发',
        reading_time: 10,
      },
      {
        title: 'Vue 3组合式API实战经验分享',
        excerpt: 'Vue 3引入的组合式API为我们提供了更灵活的代码组织方式。',
        content: 'Vue 3引入的组合式API为我们提供了更灵活的代码组织方式。本文将分享在实际项目中使用组合式API的经验。',
        author: '张三',
        date: '2024-01-05',
        category: '前端开发',
        reading_time: 12,
      },
      {
        title: '前端性能优化最佳实践',
        excerpt: '网页性能直接影响用户体验和SEO排名。本文总结了前端性能优化的各种技巧和最佳实践。',
        content: '网页性能直接影响用户体验和SEO排名。本文总结了前端性能优化的各种技巧和最佳实践，包括资源加载优化、代码分割、图片优化、缓存策略等方面的内容。',
        author: '张三',
        date: '2023-12-28',
        category: '性能优化',
        reading_time: 15,
      },
    ];

    for (const article of articles) {
      await connection.query(
        `INSERT INTO articles (title, excerpt, content, author, date, category, reading_time)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          article.title,
          article.excerpt,
          article.content,
          article.author,
          article.date,
          article.category,
          article.reading_time,
        ]
      );
    }
    console.log('✅ 文章数据插入成功');

    // 插入评论数据
    const comments = [
      { article_id: 1, author: '李四', content: '这篇文章写得很好，学到了很多！', date: '2024-01-16' },
      { article_id: 2, author: '王五', content: '请问有相关的源码吗？', date: '2024-01-11' },
      { article_id: 3, author: '赵六', content: '期待更多关于Vue 3的文章', date: '2024-01-06' },
    ];

    for (const comment of comments) {
      await connection.query(
        `INSERT INTO comments (article_id, author, content, date) VALUES (?, ?, ?, ?)`,
        [comment.article_id, comment.author, comment.content, comment.date]
      );
    }
    console.log('✅ 评论数据插入成功');

    // 更新分类统计
    await connection.query(`
      UPDATE categories c
      SET count = (
        SELECT COUNT(*) FROM articles WHERE category = c.name
      )
    `);

    // 更新标签统计
    await connection.query(`
      UPDATE tags t
      SET count = (
        SELECT COUNT(*)
        FROM article_tags at
        JOIN articles a ON at.article_id = a.id
        WHERE at.tag_id = t.id
      )
    `);

    console.log('✅ 统计数据更新成功');

    await connection.end();
  } catch (error) {
    console.error('❌ 插入数据失败:', error.message);
    throw error;
  }
}

/**
 * 主函数
 */
async function main() {
  try {
    console.log('🚀 开始初始化数据库...\n');

    await createDatabase();
    await createTables();
    await seedData();

    console.log('\n✅ 数据库初始化完成！');
    console.log(`\n数据库信息:`);
    console.log(`  - 数据库名: ${config.database}`);
    console.log(`  - 主机: ${config.host}:${config.port}`);
    console.log(`  - 用户: ${config.user}`);
  } catch (error) {
    console.error('\n❌ 数据库初始化失败:', error);
    process.exit(1);
  }
}

// 运行初始化脚本
if (require.main === module) {
  main();
}

module.exports = { main, createDatabase, createTables, seedData };
