<template>
  <footer class="app-footer" role="contentinfo">
    <div class="footer-content">
      <div class="footer-links">
        <a href="#privacy" class="footer-link">隐私政策</a>
        <a href="#terms" class="footer-link">使用条款</a>
        <a href="#sitemap" class="footer-link">网站地图</a>
        <a href="#rss" class="footer-link">RSS订阅</a>
      </div>
      <p class="copyright">
        &copy; {{ currentYear }} 我的个人博客. 保留所有权利.
      </p>
      <p class="made-with">
        用 <span class="heart" aria-label="爱心">❤️</span> 制作
      </p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed } from "vue";

const currentYear = computed(() => new Date().getFullYear());
</script>

<style scoped>
.app-footer {
  background: rgba(15, 12, 41, 0.8);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  color: rgba(255, 255, 255, 0.9);
  padding: 3rem 1rem;
  text-align: center;
  margin-top: auto;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  position: relative;
  overflow: hidden;
}

.app-footer::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background:
    radial-gradient(circle at 20% 80%, rgba(102, 126, 234, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(118, 75, 162, 0.1) 0%, transparent 50%);
  pointer-events: none;
}

.app-footer::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.5), rgba(118, 75, 162, 0.5), transparent);
}

.footer-content {
  max-width: 1400px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.footer-links {
  display: flex;
  justify-content: center;
  gap: 2.5rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.footer-link {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  transition: all 0.3s ease;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: 500;
  position: relative;
  overflow: hidden;
}

.footer-link::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.3) 0%, rgba(118, 75, 162, 0.3) 100%);
  opacity: 0;
  transition: opacity 0.3s ease;
  border-radius: 20px;
}

.footer-link:hover {
  color: white;
  transform: translateY(-2px);
}

.footer-link:hover::before {
  opacity: 1;
}

.copyright {
  margin: 1rem 0;
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.7);
  font-weight: 400;
}

.made-with {
  margin: 1rem 0;
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.7);
}

.heart {
  color: #f5576c;
  display: inline-block;
  animation: heartbeat 1.5s ease-in-out infinite;
  filter: drop-shadow(0 0 10px rgba(245, 87, 108, 0.5));
}

@keyframes heartbeat {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.3);
  }
}

@media (max-width: 768px) {
  .footer-links {
    gap: 1.5rem;
  }

  .footer-link {
    font-size: 0.9rem;
    padding: 0.4rem 0.8rem;
  }
}
</style>
