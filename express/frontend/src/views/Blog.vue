<template>
  <div class="blog-page">
    <div class="blog-container">
      <!-- 主要内容区域 -->
      <main class="blog-main">
        <section class="articles-section" aria-labelledby="articles-heading">
          <h2 id="articles-heading" class="sr-only">最新文章</h2>

          <div v-if="loading" class="loading">
            <div class="spinner"></div>
            <p>加载中...</p>
          </div>

          <div v-else-if="error" class="error">
            <p>{{ error }}</p>
            <button @click="loadArticles" class="retry-button">重试</button>
          </div>

          <article
            v-else
            v-for="article in articles"
            :key="article.id"
            class="article-card"
          >
            <header class="article-header">
              <h2 class="article-title">
                <router-link :to="`/article/${article.id}`">
                  {{ article.title }}
                </router-link>
              </h2>
              <div class="article-meta">
                <time :datetime="article.date" class="article-date">
                  {{ formatDate(article.date) }}
                </time>
                <span class="article-category">{{ article.category }}</span>
                <span
                  v-for="tag in article.tags"
                  :key="tag"
                  class="article-tag"
                >
                  {{ tag }}
                </span>
                <span class="reading-time"
                  >约{{ article.readingTime }}分钟阅读</span
                >
              </div>
            </header>
            <p class="article-excerpt">{{ article.excerpt }}</p>
            <footer class="article-footer">
              <router-link
                :to="`/article/${article.id}`"
                class="read-more"
                :aria-label="`阅读完整文章：${article.title}`"
              >
                阅读更多 →
              </router-link>
            </footer>
          </article>
        </section>
      </main>

      <!-- 侧边栏 -->
      <aside class="blog-sidebar">
        <!-- 个人信息 -->
        <section
          class="sidebar-section profile"
          aria-labelledby="profile-heading"
        >
          <h3 id="profile-heading">关于博主</h3>
          <img :src="author.avatar" :alt="author.name" class="profile-avatar" />
          <h4 class="profile-name">{{ author.name }}</h4>
          <p class="profile-bio">{{ author.bio }}</p>
        </section>

        <!-- 文章分类 -->
        <section class="sidebar-section" aria-labelledby="categories-heading">
          <h3 id="categories-heading">文章分类</h3>
          <ul class="category-list">
            <li v-for="category in categories" :key="category.id">
              <router-link :to="`/categories/${category.slug}`">
                {{ category.name }} ({{ category.count }})
              </router-link>
            </li>
          </ul>
        </section>

        <!-- 热门标签 -->
        <section class="sidebar-section" aria-labelledby="tags-heading">
          <h3 id="tags-heading">热门标签</h3>
          <ul class="tag-list">
            <li v-for="tag in tags" :key="tag.id">
              <router-link :to="`/tags/${tag.slug}`">
                {{ tag.name }}
              </router-link>
            </li>
          </ul>
        </section>

        <!-- 最新评论 -->
        <section class="sidebar-section" aria-labelledby="comments-heading">
          <h3 id="comments-heading">最新评论</h3>
          <ul class="comment-list">
            <li v-for="comment in recentComments" :key="comment.id">
              <router-link
                :to="`/article/${comment.articleId}#comment-${comment.id}`"
              >
                {{ comment.author }}：{{ truncateText(comment.content, 50) }}
              </router-link>
            </li>
          </ul>
        </section>

        <!-- 友情链接 -->
        <section class="sidebar-section" aria-labelledby="links-heading">
          <h3 id="links-heading">友情链接</h3>
          <ul class="link-list">
            <li>
              <a
                href="https://developer.mozilla.org"
                target="_blank"
                rel="noopener"
              >
                MDN Web Docs
              </a>
            </li>
            <li>
              <a href="https://github.com" target="_blank" rel="noopener">
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://stackoverflow.com"
                target="_blank"
                rel="noopener"
              >
                Stack Overflow
              </a>
            </li>
          </ul>
        </section>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { articleApi, categoryApi, tagApi, commentApi, authorApi } from "@/api";
import type { Article, Category, Tag, Comment, Author } from "@/types";

const articles = ref<Article[]>([]);
const categories = ref<Category[]>([]);
const tags = ref<Tag[]>([]);
const recentComments = ref<Comment[]>([]);
const author = ref<Author>({
  name: "张三",
  bio: "热爱编程的前端开发者，专注于Web技术学习和分享。喜欢探索新技术，致力于写出优雅高效的代码。",
  avatar: "https://picsum.photos/seed/avatar/100/100.jpg",
});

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

const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
};

const loadArticles = async () => {
  try {
    loading.value = true;
    error.value = "";

    // 并行加载数据
    const [articlesRes, categoriesRes, tagsRes, commentsRes, authorRes] =
      await Promise.all([
        articleApi.getAll(),
        categoryApi.getAll(),
        tagApi.getAll(),
        commentApi.getByArticleId(0), // 获取最新评论
        authorApi.getProfile(),
      ]);

    if (articlesRes.success) {
      articles.value = articlesRes.data;
    }

    if (categoriesRes.success) {
      categories.value = categoriesRes.data;
    }

    if (tagsRes.success) {
      tags.value = tagsRes.data;
    }

    if (commentsRes.success) {
      recentComments.value = commentsRes.data.slice(0, 3);
    }

    if (authorRes.success) {
      author.value = authorRes.data;
    }
  } catch (err) {
    console.error("Failed to load articles:", err);
    error.value = "加载文章失败，请稍后重试";

    // 使用模拟数据作为后备
    articles.value = getMockArticles();
    categories.value = getMockCategories();
    tags.value = getMockTags();
    recentComments.value = getMockComments();
  } finally {
    loading.value = false;
  }
};

// 模拟数据函数
const getMockArticles = (): Article[] => [
  {
    id: 1,
    title: "深入理解JavaScript异步编程",
    excerpt:
      "异步编程是JavaScript中的核心概念之一。本文将深入探讨Promise、async/await等异步编程模式，帮助你更好地理解和处理JavaScript中的异步操作。",
    content: "",
    author: "张三",
    date: "2024-01-15",
    category: "前端开发",
    tags: ["JavaScript"],
    readingTime: 8,
  },
  {
    id: 2,
    title: "CSS Grid布局完全指南",
    excerpt:
      "CSS Grid是现代网页布局的强大工具。在这篇文章中，我们将全面介绍CSS Grid的各种特性和用法，包括网格容器、网格项目、网格线等概念。",
    content: "",
    author: "张三",
    date: "2024-01-10",
    category: "前端开发",
    tags: ["CSS"],
    readingTime: 10,
  },
  {
    id: 3,
    title: "Vue 3组合式API实战经验分享",
    excerpt:
      "Vue 3引入的组合式API为我们提供了更灵活的代码组织方式。本文将分享在实际项目中使用组合式API的经验，包括如何合理使用ref、reactive、computed等API。",
    content: "",
    author: "张三",
    date: "2024-01-05",
    category: "前端开发",
    tags: ["Vue.js"],
    readingTime: 12,
  },
  {
    id: 4,
    title: "前端性能优化最佳实践",
    excerpt:
      "网页性能直接影响用户体验和SEO排名。本文总结了前端性能优化的各种技巧和最佳实践，包括资源加载优化、代码分割、图片优化、缓存策略等方面的内容。",
    content: "",
    author: "张三",
    date: "2023-12-28",
    category: "性能优化",
    tags: ["优化"],
    readingTime: 15,
  },
];

const getMockCategories = (): Category[] => [
  { id: 1, name: "前端开发", count: 15, slug: "frontend" },
  { id: 2, name: "后端技术", count: 8, slug: "backend" },
  { id: 3, name: "性能优化", count: 6, slug: "performance" },
  { id: 4, name: "开发工具", count: 4, slug: "tools" },
  { id: 5, name: "生活感悟", count: 3, slug: "life" },
];

const getMockTags = (): Tag[] => [
  { id: 1, name: "JavaScript", count: 20, slug: "javascript" },
  { id: 2, name: "Vue.js", count: 15, slug: "vue" },
  { id: 3, name: "CSS", count: 12, slug: "css" },
  { id: 4, name: "HTML", count: 10, slug: "html" },
  { id: 5, name: "Node.js", count: 8, slug: "nodejs" },
  { id: 6, name: "Webpack", count: 6, slug: "webpack" },
];

const getMockComments = (): Comment[] => [
  {
    id: 1,
    articleId: 1,
    author: "李四",
    content: "这篇文章写得很好，学到了很多！",
    date: "2024-01-16",
  },
  {
    id: 2,
    articleId: 2,
    author: "王五",
    content: "请问有相关的源码吗？",
    date: "2024-01-11",
  },
  {
    id: 3,
    articleId: 3,
    author: "赵六",
    content: "期待更多关于Vue 3的文章",
    date: "2024-01-06",
  },
];

onMounted(() => {
  loadArticles();
});
</script>

<style scoped>
@import "@/styles/variables.less";

.blog-page {
  width: 100%;
}

.blog-container {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 2.5rem;
  max-width: 1400px;
  margin: 0 auto;
}

.blog-main {
  min-width: 0;
}

.articles-section {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.loading,
.error {
  text-align: center;
  padding: 4rem;
  color: rgba(255, 255, 255, 0.7);
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border-radius: @border-radius-lg;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.spinner {
  width: 50px;
  height: 50px;
  border: 4px solid rgba(255, 255, 255, 0.1);
  border-top: 4px solid @primary-color;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1.5rem;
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
  background: @gradient-primary;
  color: white;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: @border-radius-full;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
}

.retry-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(102, 126, 234, 0.5);
}

.article-card {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px);
  border-radius: @border-radius-lg;
  padding: 2rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  position: relative;
  overflow: hidden;
}

.article-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: @gradient-primary;
  transform: scaleX(0);
  transition: transform 0.4s ease;
}

.article-card:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
  border-color: rgba(102, 126, 234, 0.3);
}

.article-card:hover::before {
  transform: scaleX(1);
}

.article-header {
  margin-bottom: 1.5rem;
}

.article-title {
  margin: 0 0 0.75rem 0;
  font-size: 1.75rem;
  font-weight: 700;
}

.article-title a {
  color: #ffffff;
  text-decoration: none;
  transition: all 0.3s ease;
  display: block;
}

.article-title a:hover {
  color: @primary-color;
  transform: translateX(5px);
}

.article-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
  align-items: center;
}

.article-date,
.article-category,
.article-tag,
.reading-time {
  display: inline-flex;
  align-items: center;
}

.article-category {
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.3), rgba(118, 75, 162, 0.3));
  color: #ffffff;
  padding: 0.4rem 1rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
  border: 1px solid rgba(102, 126, 234, 0.3);
  transition: all 0.3s ease;
}

.article-category:hover {
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.5), rgba(118, 75, 162, 0.5));
  transform: scale(1.05);
}

.article-tag {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.8);
  padding: 0.3rem 0.8rem;
  border-radius: 15px;
  font-size: 0.8rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
}

.article-tag:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: @primary-color;
}

.article-excerpt {
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.8;
  margin-bottom: 1.5rem;
  font-size: 1.05rem;
}

.article-footer {
  text-align: right;
}

.read-more {
  color: #ffffff;
  text-decoration: none;
  font-weight: 700;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  display: inline-block;
  padding: 0.5rem 1.5rem;
  border-radius: 30px;
  background: rgba(255, 255, 255, 0.05);
  border: 2px solid rgba(255, 255, 255, 0.2);
}

.read-more:hover {
  background: @gradient-primary;
  border-color: transparent;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
}

.blog-sidebar {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.sidebar-section {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border-radius: @border-radius-lg;
  padding: 2rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.sidebar-section:hover {
  border-color: rgba(102, 126, 234, 0.3);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
}

.sidebar-section h3 {
  margin: 0 0 1.5rem 0;
  font-size: 1.5rem;
  color: #ffffff;
  font-weight: 700;
  border-bottom: 2px solid;
  border-image: @gradient-primary 1;
  padding-bottom: 0.75rem;
}

.profile {
  text-align: center;
}

.profile-avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  margin-bottom: 1.5rem;
  border: 4px solid @primary-color;
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
  transition: all 0.3s ease;
}

.profile-avatar:hover {
  transform: scale(1.1);
  box-shadow: 0 12px 30px rgba(102, 126, 234, 0.5);
}

.profile-name {
  margin: 0 0 0.75rem 0;
  color: #ffffff;
  font-size: 1.5rem;
  font-weight: 700;
}

.profile-bio {
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.8;
  margin: 0;
  font-size: 1rem;
}

.category-list,
.tag-list,
.comment-list,
.link-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.category-list li,
.tag-list li,
.comment-list li,
.link-list li {
  margin-bottom: 0.75rem;
}

.category-list a,
.tag-list a,
.comment-list a,
.link-list a {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  transition: all 0.3s ease;
  display: block;
  padding: 0.5rem;
  border-radius: 8px;
  position: relative;
  overflow: hidden;
}

.category-list a::before,
.tag-list a::before,
.comment-list a::before,
.link-list a::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 3px;
  height: 100%;
  background: @gradient-primary;
  transform: scaleY(0);
  transition: transform 0.3s ease;
}

.category-list a:hover,
.tag-list a:hover,
.comment-list a:hover,
.link-list a:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.1);
  transform: translateX(5px);
}

.category-list a:hover::before,
.tag-list a:hover::before,
.comment-list a:hover::before,
.link-list a:hover::before {
  transform: scaleY(1);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

@media (max-width: 768px) {
  .blog-container {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .article-card {
    padding: 1.5rem;
  }

  .article-title {
    font-size: 1.4rem;
  }

  .sidebar-section {
    padding: 1.5rem;
  }

  .profile-avatar {
    width: 100px;
    height: 100px;
  }
}
</style>
