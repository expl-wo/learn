<template>
  <div class="categories-page">
    <h1 class="page-title">文章分类</h1>

    <div v-if="loading" class="loading">
      <div class="spinner"></div>
      <p>加载中...</p>
    </div>

    <div v-else-if="error" class="error">
      <p>{{ error }}</p>
      <button @click="loadCategories" class="retry-button">重试</button>
    </div>

    <div v-else class="categories-grid">
      <div
        v-for="category in categories"
        :key="category.id"
        class="category-card"
      >
        <h2 class="category-name">{{ category.name }}</h2>
        <p class="category-count">{{ category.count }} 篇文章</p>
        <router-link
          :to="`/blog?category=${category.slug}`"
          class="category-link"
        >
          查看文章 →
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { categoryApi } from "@/api";
import type { Category } from "@/types";

const categories = ref<Category[]>([]);
const loading = ref(true);
const error = ref("");

const loadCategories = async () => {
  try {
    loading.value = true;
    error.value = "";

    const response = await categoryApi.getAll();

    if (response.success) {
      categories.value = response.data;
    }
  } catch (err) {
    console.error("Failed to load categories:", err);
    error.value = "加载分类失败，请稍后重试";

    // 使用模拟数据作为后备
    categories.value = getMockCategories();
  } finally {
    loading.value = false;
  }
};

const getMockCategories = (): Category[] => [
  { id: 1, name: "前端开发", count: 15, slug: "frontend" },
  { id: 2, name: "后端技术", count: 8, slug: "backend" },
  { id: 3, name: "性能优化", count: 6, slug: "performance" },
  { id: 4, name: "开发工具", count: 4, slug: "tools" },
  { id: 5, name: "生活感悟", count: 3, slug: "life" },
];

onMounted(() => {
  loadCategories();
});
</script>

<style scoped>
@import "@/styles/variables.less";

.categories-page {
  max-width: 1400px;
  margin: 0 auto;
  padding: 3rem 1rem;
}

.page-title {
  text-align: center;
  font-size: 3rem;
  color: #ffffff;
  margin-bottom: 3rem;
  font-weight: 800;
  position: relative;
  display: inline-block;
  left: 50%;
  transform: translateX(-50%);
}

.page-title::after {
  content: '';
  display: block;
  width: 100px;
  height: 4px;
  background: @gradient-primary;
  margin: 1rem auto 0;
  border-radius: 2px;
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

.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}

.category-card {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px);
  border-radius: @border-radius-xl;
  padding: 3rem 2rem;
  text-align: center;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  position: relative;
  overflow: hidden;
}

.category-card::before {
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

.category-card::after {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(102, 126, 234, 0.1) 0%, transparent 70%);
  opacity: 0;
  transition: opacity 0.4s ease;
}

.category-card:hover {
  transform: translateY(-12px) scale(1.05);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
  border-color: rgba(102, 126, 234, 0.3);
}

.category-card:hover::before {
  transform: scaleX(1);
}

.category-card:hover::after {
  opacity: 1;
}

.category-name {
  font-size: 2rem;
  color: #ffffff;
  margin: 0 0 0.75rem 0;
  font-weight: 700;
  position: relative;
  z-index: 1;
}

.category-count {
  color: rgba(255, 255, 255, 0.8);
  margin: 0 0 2rem 0;
  font-size: 1.2rem;
  position: relative;
  z-index: 1;
}

.category-link {
  color: #ffffff;
  text-decoration: none;
  font-weight: 700;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  display: inline-block;
  padding: 0.75rem 2rem;
  border-radius: 30px;
  background: rgba(255, 255, 255, 0.1);
  border: 2px solid rgba(255, 255, 255, 0.2);
  position: relative;
  z-index: 1;
}

.category-link:hover {
  background: @gradient-primary;
  border-color: transparent;
  transform: translateY(-2px) scale(1.05);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2.2rem;
  }

  .categories-grid {
    grid-template-columns: 1fr;
  }

  .category-card {
    padding: 2.5rem 1.5rem;
  }

  .category-name {
    font-size: 1.75rem;
  }
}
</style>
