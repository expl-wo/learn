const express = require('express');
const router = express.Router();

// 模拟数据存储
let articles = [
    {
        id: 1,
        title: '深入理解JavaScript异步编程',
        excerpt: '异步编程是JavaScript中的核心概念之一。本文将深入探讨Promise、async/await等异步编程模式，帮助你更好地理解和处理JavaScript中的异步操作。',
        content: `异步编程是JavaScript中的核心概念之一。本文将深入探讨Promise、async/await等异步编程模式，帮助你更好地理解和处理JavaScript中的异步操作。

## 回调函数

在JavaScript早期，我们主要使用回调函数来处理异步操作。回调函数是一个作为参数传递给另一个函数的函数，它在异步操作完成后被调用。

\`\`\`javascript
function fetchData(callback) {
  setTimeout(() => {
    callback('数据加载完成');
  }, 1000);
}

fetchData((data) => {
  console.log(data);
});
\`\`\`

## Promise

Promise是ES6引入的一个重要特性，它提供了一种更优雅的方式来处理异步操作。Promise有三种状态：pending、fulfilled和rejected。

\`\`\`javascript
const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve('数据加载完成');
  }, 1000);
});

promise.then(data => {
  console.log(data);
}).catch(error => {
  console.error(error);
});
\`\`\`

## async/await

async/await是ES2017引入的语法糖，它让异步代码看起来像同步代码，使代码更易读和维护。

\`\`\`javascript
async function fetchData() {
  try {
    const data = await promise;
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

fetchData();
\`\`\`

通过这些异步编程模式，我们可以更好地处理JavaScript中的异步操作，编写出更优雅、更易维护的代码。`,
        author: '张三',
        date: '2024-01-15',
        category: '前端开发',
        tags: ['JavaScript', '异步编程'],
        readingTime: 8
    },
    {
        id: 2,
        title: 'CSS Grid布局完全指南',
        excerpt: 'CSS Grid是现代网页布局的强大工具。在这篇文章中，我们将全面介绍CSS Grid的各种特性和用法，包括网格容器、网格项目、网格线等概念。',
        content: 'CSS Grid是现代网页布局的强大工具。在这篇文章中，我们将全面介绍CSS Grid的各种特性和用法，包括网格容器、网格项目、网格线等概念。通过实际例子，你将学会如何使用Grid创建复杂而灵活的页面布局。',
        author: '张三',
        date: '2024-01-10',
        category: '前端开发',
        tags: ['CSS', '布局'],
        readingTime: 10
    },
    {
        id: 3,
        title: 'Vue 3组合式API实战经验分享',
        excerpt: 'Vue 3引入的组合式API为我们提供了更灵活的代码组织方式。本文将分享在实际项目中使用组合式API的经验，包括如何合理使用ref、reactive、computed等API。',
        content: 'Vue 3引入的组合式API为我们提供了更灵活的代码组织方式。本文将分享在实际项目中使用组合式API的经验，包括如何合理使用ref、reactive、computed等API，以及如何构建可复用的组合式函数。',
        author: '张三',
        date: '2024-01-05',
        category: '前端开发',
        tags: ['Vue.js', '组合式API'],
        readingTime: 12
    },
    {
        id: 4,
        title: '前端性能优化最佳实践',
        excerpt: '网页性能直接影响用户体验和SEO排名。本文总结了前端性能优化的各种技巧和最佳实践，包括资源加载优化、代码分割、图片优化、缓存策略等方面的内容。',
        content: '网页性能直接影响用户体验和SEO排名。本文总结了前端性能优化的各种技巧和最佳实践，包括资源加载优化、代码分割、图片优化、缓存策略等方面的内容，帮助你构建更快速的Web应用。',
        author: '张三',
        date: '2023-12-28',
        category: '性能优化',
        tags: ['性能', '优化'],
        readingTime: 15
    }
];

const categories = [
    { id: 1, name: '前端开发', count: 15, slug: 'frontend' },
    { id: 2, name: '后端技术', count: 8, slug: 'backend' },
    { id: 3, name: '性能优化', count: 6, slug: 'performance' },
    { id: 4, name: '开发工具', count: 4, slug: 'tools' },
    { id: 5, name: '生活感悟', count: 3, slug: 'life' }
];

const tags = [
    { id: 1, name: 'JavaScript', count: 20, slug: 'javascript' },
    { id: 2, name: 'Vue.js', count: 15, slug: 'vue' },
    { id: 3, name: 'CSS', count: 12, slug: 'css' },
    { id: 4, name: 'HTML', count: 10, slug: 'html' },
    { id: 5, name: 'Node.js', count: 8, slug: 'nodejs' },
    { id: 6, name: 'Webpack', count: 6, slug: 'webpack' }
];

const comments = [
    { id: 1, articleId: 1, author: '李四', content: '这篇文章写得很好，学到了很多！', date: '2024-01-16' },
    { id: 2, articleId: 2, author: '王五', content: '请问有相关的源码吗？', date: '2024-01-11' },
    { id: 3, articleId: 3, author: '赵六', content: '期待更多关于Vue 3的文章', date: '2024-01-06' }
];

const author = {
    name: '张三',
    bio: '热爱编程的前端开发者，专注于Web技术学习和分享。喜欢探索新技术，致力于写出优雅高效的代码。',
    avatar: 'https://picsum.photos/seed/avatar/100/100.jpg',
    email: 'example@email.com',
    social: {
        github: 'https://github.com',
        twitter: 'https://twitter.com',
        linkedin: 'https://linkedin.com'
    }
};

// 文章相关API
router.get('/articles', (req, res) => {
    try {
        const { category, tag } = req.query;
        let filteredArticles = [...articles];

        if (category) {
            filteredArticles = filteredArticles.filter(article =>
                article.category === category
            );
        }

        if (tag) {
            filteredArticles = filteredArticles.filter(article =>
                article.tags.includes(tag)
            );
        }

        res.json({
            success: true,
            data: filteredArticles
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: '获取文章列表失败',
            error: error.message
        });
    }
});

router.get('/articles/:id', (req, res) => {
    try {
        const article = articles.find(a => a.id === parseInt(req.params.id));

        if (!article) {
            return res.status(404).json({
                success: false,
                message: '文章不存在'
            });
        }

        res.json({
            success: true,
            data: article
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: '获取文章详情失败',
            error: error.message
        });
    }
});

// 分类相关API
router.get('/categories', (req, res) => {
    try {
        res.json({
            success: true,
            data: categories
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: '获取分类列表失败',
            error: error.message
        });
    }
});

// 标签相关API
router.get('/tags', (req, res) => {
    try {
        res.json({
            success: true,
            data: tags
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: '获取标签列表失败',
            error: error.message
        });
    }
});

// 评论相关API
router.get('/comments', (req, res) => {
    try {
        const { articleId } = req.query;
        let filteredComments = [...comments];

        if (articleId) {
            filteredComments = filteredComments.filter(comment =>
                comment.articleId === parseInt(articleId)
            );
        }

        res.json({
            success: true,
            data: filteredComments
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: '获取评论列表失败',
            error: error.message
        });
    }
});

router.post('/comments', (req, res) => {
    try {
        const { articleId, author, content } = req.body;

        if (!articleId || !author || !content) {
            return res.status(400).json({
                success: false,
                message: '缺少必要参数'
            });
        }

        const newComment = {
            id: comments.length + 1,
            articleId: parseInt(articleId),
            author,
            content,
            date: new Date().toISOString().split('T')[0]
        };

        comments.push(newComment);

        res.json({
            success: true,
            data: newComment,
            message: '评论添加成功'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: '添加评论失败',
            error: error.message
        });
    }
});

// 作者相关API
router.get('/author/profile', (req, res) => {
    try {
        res.json({
            success: true,
            data: author
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: '获取作者信息失败',
            error: error.message
        });
    }
});

module.exports = router;