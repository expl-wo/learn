<template>
  <header class="app-header">
    <div class="header-content">
      <h1 class="site-title">我的个人博客</h1>
      <p class="site-subtitle">分享技术文章、生活感悟和学习心得</p>
    </div>
    <nav class="main-nav" role="navigation" aria-label="主导航">
      <ul class="nav-list">
        <li class="nav-item">
          <router-link to="/" class="nav-link" active-class="active"
            >首页</router-link
          >
        </li>
        <li class="nav-item">
          <router-link to="/blog" class="nav-link" active-class="active"
            >文章</router-link
          >
        </li>
        <li class="nav-item">
          <router-link to="/categories" class="nav-link" active-class="active"
            >分类</router-link
          >
        </li>
        <li class="nav-item">
          <router-link to="/about" class="nav-link" active-class="active"
            >关于我</router-link
          >
        </li>
        <li class="nav-item">
          <router-link to="/contact" class="nav-link" active-class="active"
            >联系我</router-link
          >
        </li>
      </ul>
    </nav>
  </header>
</template>

<script setup lang="ts">
// Header组件逻辑
</script>

<style scoped>
.app-header {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  color: white;
  padding: 2.5rem 1rem;
  text-align: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  position: relative;
  overflow: hidden;
}

.app-header::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
  pointer-events: none;
}

.app-header::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.5), transparent);
}

.header-content {
  margin-bottom: 2rem;
  position: relative;
  z-index: 1;
}

.site-title {
  font-size: 3rem;
  font-weight: 800;
  margin: 0 0 0.75rem 0;
  background: linear-gradient(135deg, #ffffff 0%, #f0f0f0 50%, #d0d0d0 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: -0.02em;
}

.site-subtitle {
  font-size: 1.25rem;
  opacity: 0.85;
  margin: 0;
  font-weight: 300;
  color: rgba(255, 255, 255, 0.9);
}

.main-nav {
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 50px;
  padding: 0.75rem 1.5rem;
  display: inline-block;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  position: relative;
  z-index: 1;
}

.nav-list {
  list-style: none;
  display: flex;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  align-items: center;
}

.nav-item {
  margin: 0;
}

.nav-link {
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  padding: 0.6rem 1.5rem;
  border-radius: 30px;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  font-weight: 500;
  position: relative;
  overflow: hidden;
}

.nav-link::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.3) 0%, rgba(118, 75, 162, 0.3) 100%);
  opacity: 0;
  transition: opacity 0.4s ease;
  border-radius: 30px;
}

.nav-link:hover {
  color: white;
  transform: translateY(-2px) scale(1.05);
}

.nav-link:hover::before {
  opacity: 1;
}

.nav-link.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-weight: 700;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
  transform: translateY(-2px) scale(1.05);
}

@media (max-width: 768px) {
  .site-title {
    font-size: 2rem;
  }

  .site-subtitle {
    font-size: 1rem;
  }

  .main-nav {
    padding: 0.5rem 1rem;
  }

  .nav-list {
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.5rem;
  }

  .nav-link {
    padding: 0.5rem 1rem;
    font-size: 0.9rem;
  }
}
</style>
