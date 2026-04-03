<template>
  <div class="article-detail-page">
    <div v-if="loading" class="loading">
      <div class="spinner"></div>
      <p>加载中...</p>
    </div>

    <div v-else-if="error" class="error">
      <p>{{ error }}</p>
      <button @click="loadArticle" class="retry-button">重试</button>
    </div>

    <article v-else-if="article" class="article-detail">
      <header class="article-header">
        <h1 class="article-title">{{ article.title }}</h1>
        <div class="article-meta">
          <div class="meta-item">
            <span class="meta-label">作者：</span>
            <span class="meta-value">{{ article.author }}</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">发布时间：</span>
            <time :datetime="article.date" class="meta-value">
              {{ formatDate(article.date) }}
            </time>
          </div>
          <div class="meta-item">
            <span class="meta-label">分类：</span>
            <span class="meta-value article-category">{{
              article.category
            }}</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">标签：</span>
            <span
              v-for="tag in article.tags"
              :key="tag"
              class="meta-value article-tag"
            >
              {{ tag }}
            </span>
          </div>
          <div class="meta-item">
            <span class="meta-label">阅读时间：</span>
            <span class="meta-value">约{{ article.readingTime }}分钟</span>
          </div>
        </div>
      </header>

      <div class="article-content">
        <p>{{ article.content || article.excerpt }}</p>
      </div>

      <footer class="article-footer">
        <div class="article-navigation">
          <router-link to="/blog" class="nav-link">
            ← 返回文章列表
          </router-link>
        </div>
      </footer>
    </article>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { articleApi } from "@/api";
import type { Article } from "@/types";

const route = useRoute();
const article = ref<Article | null>(null);
const loading = ref(true);
const error = ref("");

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const loadArticle = async () => {
  try {
    loading.value = true;
    error.value = "";

    const articleId = Number(route.params.id);
    const response = await articleApi.getById(articleId);

    if (response.success) {
      article.value = response.data;
    } else {
      throw new Error("文章不存在");
    }
  } catch (err) {
    console.error("Failed to load article:", err);
    error.value = "加载文章失败，请稍后重试";

    // 使用模拟数据作为后备
    article.value = getMockArticle();
  } finally {
    loading.value = false;
  }
};

const getMockArticle = (): Article => ({
  id: Number(route.params.id),
  title: "深入理解JavaScript异步编程",
  excerpt:
    "异步编程是JavaScript中的核心概念之一。本文将深入探讨Promise、async/await等异步编程模式，帮助你更好地理解和处理JavaScript中的异步操作。",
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
  author: "张三",
  date: "2024-01-15",
  category: "前端开发",
  tags: ["JavaScript", "异步编程"],
  readingTime: 8,
});

onMounted(() => {
  loadArticle();
});
</script>

<style scoped>
.article-detail-page {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.loading,
.error {
  text-align: center;
  padding: 3rem;
  color: #7f8c8d;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.retry-button {
  background: #667eea;
  color: white;
  border: none;
  padding: 0.5rem 1.5rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  transition: background 0.3s ease;
}

.retry-button:hover {
  background: #5568d3;
}

.article-detail {
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.article-header {
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #667eea;
}

.article-title {
  font-size: 2rem;
  font-weight: 700;
  color: #2c3e50;
  margin: 0 0 1.5rem 0;
  line-height: 1.3;
}

.article-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  font-size: 0.9rem;
  color: #7f8c8d;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.meta-label {
  font-weight: 500;
}

.meta-value {
  color: #555;
}

.article-category {
  background: #e8f4f8;
  color: #2980b9;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.85rem;
}

.article-tag {
  background: #f0f0f0;
  color: #555;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.85rem;
}

.article-content {
  line-height: 1.8;
  color: #333;
  font-size: 1.1rem;
}

.article-content p {
  margin-bottom: 1.5rem;
}

.article-footer {
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #eee;
}

.article-navigation {
  display: flex;
  justify-content: center;
}

.nav-link {
  color: #667eea;
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border: 1px solid #667eea;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.nav-link:hover {
  background: #667eea;
  color: white;
}

@media (max-width: 768px) {
  .article-detail {
    padding: 1.5rem;
  }

  .article-title {
    font-size: 1.5rem;
  }

  .article-meta {
    flex-direction: column;
    gap: 0.5rem;
  }

  .article-content {
    font-size: 1rem;
  }
}
</style>
