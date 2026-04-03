<template>
  <div class="about-page">
    <div class="about-container">
      <section class="about-section">
        <h1 class="page-title">关于我</h1>

        <div class="profile-section">
          <img
            src="https://picsum.photos/seed/avatar/200/200.jpg"
            alt="博主头像"
            class="profile-image"
          />
          <div class="profile-info">
            <h2 class="profile-name">张三</h2>
            <p class="profile-bio">
              热爱编程的前端开发者，专注于Web技术学习和分享。
              喜欢探索新技术，致力于写出优雅高效的代码。
            </p>
          </div>
        </div>

        <div class="content-section">
          <h3>个人简介</h3>
          <p>
            我是一名前端开发工程师，拥有多年的Web开发经验。我热衷于学习新技术，
            并乐于将所学知识分享给更多的人。在这个博客中，我会分享关于前端开发、
            后端技术、性能优化等方面的文章和心得。
          </p>

          <h3>技术栈</h3>
          <div class="skills-grid">
            <div class="skill-item">
              <span class="skill-icon">⚛️</span>
              <span class="skill-name">React</span>
            </div>
            <div class="skill-item">
              <span class="skill-icon">💚</span>
              <span class="skill-name">Vue.js</span>
            </div>
            <div class="skill-item">
              <span class="skill-icon">📜</span>
              <span class="skill-name">JavaScript</span>
            </div>
            <div class="skill-item">
              <span class="skill-icon">🎨</span>
              <span class="skill-name">CSS</span>
            </div>
            <div class="skill-item">
              <span class="skill-icon">🟢</span>
              <span class="skill-name">Node.js</span>
            </div>
            <div class="skill-item">
              <span class="skill-icon">🗄️</span>
              <span class="skill-name">数据库</span>
            </div>
          </div>

          <h3>联系方式</h3>
          <div class="contact-links">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener"
              class="contact-link"
            >
              <span class="contact-icon">🐙</span>
              GitHub
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener"
              class="contact-link"
            >
              <span class="contact-icon">🐦</span>
              Twitter
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener"
              class="contact-link"
            >
              <span class="contact-icon">💼</span>
              LinkedIn
            </a>
            <a href="mailto:example@email.com" class="contact-link">
              <span class="contact-icon">📧</span>
              Email
            </a>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
// About页面组件
</script>

<style scoped>
.about-page {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.page-title {
  text-align: center;
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 2rem;
}

.profile-section {
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-bottom: 3rem;
  padding: 2rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.profile-image {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  border: 4px solid #667eea;
  object-fit: cover;
}

.profile-info {
  flex: 1;
}

.profile-name {
  font-size: 2rem;
  color: #2c3e50;
  margin: 0 0 1rem 0;
}

.profile-bio {
  color: #555;
  line-height: 1.8;
  margin: 0;
}

.content-section {
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.content-section h3 {
  color: #2c3e50;
  margin: 2rem 0 1rem 0;
  font-size: 1.5rem;
}

.content-section h3:first-child {
  margin-top: 0;
}

.content-section p {
  color: #555;
  line-height: 1.8;
  margin-bottom: 1rem;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 1rem;
  margin: 1.5rem 0;
}

.skill-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 8px;
  transition: transform 0.3s ease;
}

.skill-item:hover {
  transform: translateY(-4px);
}

.skill-icon {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.skill-name {
  font-weight: 500;
  color: #2c3e50;
}

.contact-links {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 1rem;
}

.contact-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: #667eea;
  color: white;
  text-decoration: none;
  border-radius: 50px;
  transition: all 0.3s ease;
}

.contact-link:hover {
  background: #5568d3;
  transform: translateY(-2px);
}

.contact-icon {
  font-size: 1.2rem;
}

@media (max-width: 768px) {
  .profile-section {
    flex-direction: column;
    text-align: center;
  }

  .profile-image {
    width: 120px;
    height: 120px;
  }

  .page-title {
    font-size: 2rem;
  }

  .skills-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .contact-links {
    flex-direction: column;
  }

  .contact-link {
    justify-content: center;
  }
}
</style>
