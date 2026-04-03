<template>
  <div class="home-page">
    <section class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title">欢迎来到我的个人博客</h1>
        <p class="hero-subtitle">探索技术世界，分享学习心得</p>
        <router-link to="/blog" class="cta-button"> 浏览文章 </router-link>
      </div>
    </section>

    <section class="features-section">
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon">📝</div>
          <h3>技术文章</h3>
          <p>分享前端开发、后端技术等编程相关文章</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">⚡</div>
          <h3>性能优化</h3>
          <p>探讨Web性能优化的最佳实践和技巧</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🛠️</div>
          <h3>开发工具</h3>
          <p>介绍实用的开发工具和工作流程</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">💡</div>
          <h3>生活感悟</h3>
          <p>记录生活中的思考和感悟</p>
        </div>
      </div>
    </section>

    <section class="latest-articles-section">
      <h2 class="section-title">最新文章</h2>
      <div class="articles-grid">
        <article
          v-for="article in featuredArticles"
          :key="article.id"
          class="article-preview"
        >
          <div class="article-content">
            <h3 class="article-title">
              <router-link :to="`/article/${article.id}`">
                {{ article.title }}
              </router-link>
            </h3>
            <p class="article-excerpt">{{ article.excerpt }}</p>
            <div class="article-meta">
              <time :datetime="article.date">{{
                formatDate(article.date)
              }}</time>
              <span class="article-category">{{ article.category }}</span>
            </div>
          </div>
        </article>
      </div>
      <div class="section-footer">
        <router-link to="/blog" class="view-all-link">
          查看所有文章 →
        </router-link>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import type { Article } from "@/types";

const featuredArticles = ref<Article[]>([
  {
    id: 1,
    title: "深入理解JavaScript异步编程",
    excerpt:
      "异步编程是JavaScript中的核心概念之一。本文将深入探讨Promise、async/await等异步编程模式。",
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
      "CSS Grid是现代网页布局的强大工具。在这篇文章中，我们将全面介绍CSS Grid的各种特性和用法。",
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
      "Vue 3引入的组合式API为我们提供了更灵活的代码组织方式。本文将分享在实际项目中使用组合式API的经验。",
    content: "",
    author: "张三",
    date: "2024-01-05",
    category: "前端开发",
    tags: ["Vue.js"],
    readingTime: 12,
  },
]);

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};
</script>

<style scoped>
@import "@/styles/variables.less";

.home-page {
  width: 100%;
}

/* 英雄区域 - 现代渐变 + 动态效果 */
.hero-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  background-size: 200% 200%;
  color: white;
  padding: 6rem 1rem;
  text-align: center;
  position: relative;
  overflow: hidden;
  animation: gradient-x 8s ease infinite;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
  animation: rotate 20s linear infinite;
}

.hero-section::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100px;
  background: linear-gradient(to top, rgba(255, 255, 255, 0.05), transparent);
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.hero-content {
  max-width: 900px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.hero-title {
  font-size: 4rem;
  font-weight: 800;
  margin: 0 0 1.5rem 0;
  background: linear-gradient(135deg, #fff 0%, #f0f0f0 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: none;
  letter-spacing: -0.02em;
  animation: slide-in-up 0.8s ease-out;
}

.hero-subtitle {
  font-size: 1.75rem;
  opacity: 0.95;
  margin: 0 0 3rem 0;
  font-weight: 300;
  animation: slide-in-up 0.8s ease-out 0.2s backwards;
}

.cta-button {
  display: inline-block;
  background: rgba(255, 255, 255, 0.95);
  color: #667eea;
  padding: 1.25rem 3rem;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 700;
  font-size: 1.25rem;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
  animation: bounce-in 0.6s ease-out 0.4s backwards;
}

.cta-button:hover {
  transform: translateY(-4px) scale(1.05);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.3);
}

/* 特性区域 - 玻璃态效果 */
.features-section {
  padding: 6rem 1rem;
  background: rgba(255, 255, 255, 0.02);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2.5rem;
  max-width: 1400px;
  margin: 0 auto;
}

.feature-card {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px);
  padding: 3rem 2rem;
  border-radius: 24px;
  text-align: center;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  position: relative;
  overflow: hidden;
}

.feature-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, transparent 50%);
  opacity: 0;
  transition: opacity 0.4s ease;
}

.feature-card:hover {
  transform: translateY(-12px) scale(1.02);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
  border-color: rgba(102, 126, 234, 0.3);
}

.feature-card:hover::before {
  opacity: 1;
}

.feature-icon {
  font-size: 4rem;
  margin-bottom: 1.5rem;
  display: inline-block;
  transition: transform 0.4s ease;
}

.feature-card:hover .feature-icon {
  transform: scale(1.2) rotate(10deg);
}

.feature-card h3 {
  margin: 0 0 1rem 0;
  color: #ffffff;
  font-size: 1.5rem;
  font-weight: 700;
  position: relative;
  z-index: 1;
}

.feature-card p {
  color: rgba(255, 255, 255, 0.8);
  margin: 0;
  line-height: 1.8;
  font-size: 1.05rem;
  position: relative;
  z-index: 1;
}

/* 最新文章区域 */
.latest-articles-section {
  padding: 6rem 1rem;
}

.section-title {
  text-align: center;
  font-size: 2.5rem;
  color: #ffffff;
  margin: 0 0 3rem 0;
  font-weight: 700;
  position: relative;
  display: inline-block;
  left: 50%;
  transform: translateX(-50%);
}

.section-title::after {
  content: '';
  display: block;
  width: 80px;
  height: 4px;
  background: linear-gradient(90deg, #667eea, #764ba2);
  margin: 1rem auto 0;
  border-radius: 2px;
}

.articles-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2.5rem;
  max-width: 1400px;
  margin: 0 auto;
}

.article-preview {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px);
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  position: relative;
  overflow: hidden;
}

.article-preview::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, #667eea, #764ba2);
  transform: scaleX(0);
  transition: transform 0.4s ease;
}

.article-preview:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
  border-color: rgba(102, 126, 234, 0.3);
}

.article-preview:hover::before {
  transform: scaleX(1);
}

.article-content {
  display: flex;
  flex-direction: column;
  height: 100%;
  position: relative;
  z-index: 1;
}

.article-title {
  margin: 0 0 1rem 0;
  font-size: 1.5rem;
  font-weight: 700;
}

.article-title a {
  color: #ffffff;
  text-decoration: none;
  transition: all 0.3s ease;
  display: block;
}

.article-title a:hover {
  color: #667eea;
  transform: translateX(5px);
}

.article-excerpt {
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.8;
  margin-bottom: 1.5rem;
  flex-grow: 1;
  font-size: 1.05rem;
}

.article-meta {
  display: flex;
  gap: 1rem;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
  padding-top: 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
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

.section-footer {
  text-align: center;
  margin-top: 3rem;
}

.view-all-link {
  color: #ffffff;
  text-decoration: none;
  font-weight: 700;
  font-size: 1.25rem;
  transition: all 0.3s ease;
  display: inline-block;
  padding: 0.75rem 2rem;
  border-radius: 30px;
  background: rgba(255, 255, 255, 0.05);
  border: 2px solid rgba(255, 255, 255, 0.2);
}

.view-all-link:hover {
  background: rgba(102, 126, 234, 0.3);
  border-color: #667eea;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }

  .hero-subtitle {
    font-size: 1.25rem;
  }

  .cta-button {
    padding: 1rem 2rem;
    font-size: 1.1rem;
  }

  .features-grid {
    grid-template-columns: 1fr;
  }

  .articles-grid {
    grid-template-columns: 1fr;
  }

  .section-title {
    font-size: 2rem;
  }
}
</style>
