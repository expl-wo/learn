<template>
  <div class="contact-page">
    <div class="contact-container">
      <h1 class="page-title">联系我</h1>

      <div class="contact-content">
        <section class="contact-info">
          <h2>联系方式</h2>
          <div class="info-item">
            <span class="info-icon">📧</span>
            <div class="info-details">
              <h3>邮箱</h3>
              <a href="mailto:example@email.com">example@email.com</a>
            </div>
          </div>
          <div class="info-item">
            <span class="info-icon">🐙</span>
            <div class="info-details">
              <h3>GitHub</h3>
              <a href="https://github.com" target="_blank" rel="noopener"
                >github.com/yourusername</a
              >
            </div>
          </div>
          <div class="info-item">
            <span class="info-icon">🐦</span>
            <div class="info-details">
              <h3>Twitter</h3>
              <a href="https://twitter.com" target="_blank" rel="noopener"
                >@yourusername</a
              >
            </div>
          </div>
          <div class="info-item">
            <span class="info-icon">💼</span>
            <div class="info-details">
              <h3>LinkedIn</h3>
              <a href="https://linkedin.com" target="_blank" rel="noopener"
                >linkedin.com/in/yourusername</a
              >
            </div>
          </div>
        </section>

        <section class="contact-form-section">
          <h2>发送消息</h2>
          <form @submit.prevent="handleSubmit" class="contact-form">
            <div class="form-group">
              <label for="name">姓名</label>
              <input
                id="name"
                v-model="formData.name"
                type="text"
                required
                placeholder="请输入您的姓名"
              />
            </div>
            <div class="form-group">
              <label for="email">邮箱</label>
              <input
                id="email"
                v-model="formData.email"
                type="email"
                required
                placeholder="请输入您的邮箱"
              />
            </div>
            <div class="form-group">
              <label for="subject">主题</label>
              <input
                id="subject"
                v-model="formData.subject"
                type="text"
                required
                placeholder="请输入消息主题"
              />
            </div>
            <div class="form-group">
              <label for="message">消息</label>
              <textarea
                id="message"
                v-model="formData.message"
                required
                rows="6"
                placeholder="请输入您的消息内容"
              ></textarea>
            </div>
            <button
              type="submit"
              class="submit-button"
              :disabled="isSubmitting"
            >
              {{ isSubmitting ? "发送中..." : "发送消息" }}
            </button>
          </form>

          <div
            v-if="submitStatus"
            class="submit-status"
            :class="submitStatus.type"
          >
            {{ submitStatus.message }}
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface SubmitStatus {
  type: "success" | "error";
  message: string;
}

const formData = reactive<FormData>({
  name: "",
  email: "",
  subject: "",
  message: "",
});

const isSubmitting = ref(false);
const submitStatus = ref<SubmitStatus | null>(null);

const handleSubmit = async () => {
  try {
    isSubmitting.value = true;
    submitStatus.value = null;

    // 这里可以调用API发送消息
    // await contactApi.sendContactForm(formData)

    // 模拟API调用
    await new Promise((resolve) => setTimeout(resolve, 1000));

    submitStatus.value = {
      type: "success",
      message: "消息发送成功！我会尽快回复您。",
    };

    // 重置表单
    formData.name = "";
    formData.email = "";
    formData.subject = "";
    formData.message = "";
  } catch (error) {
    console.error("Failed to send message:", error);
    submitStatus.value = {
      type: "error",
      message: "消息发送失败，请稍后重试。",
    };
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<style scoped>
.contact-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.page-title {
  text-align: center;
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 2rem;
}

.contact-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

.contact-info,
.contact-form-section {
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.contact-info h2,
.contact-form-section h2 {
  color: #2c3e50;
  margin: 0 0 1.5rem 0;
  font-size: 1.5rem;
}

.info-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.info-icon {
  font-size: 2rem;
  flex-shrink: 0;
}

.info-details h3 {
  margin: 0 0 0.25rem 0;
  color: #2c3e50;
  font-size: 1rem;
}

.info-details a {
  color: #667eea;
  text-decoration: none;
  transition: color 0.3s ease;
}

.info-details a:hover {
  color: #5568d3;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  font-weight: 500;
  color: #2c3e50;
}

.form-group input,
.form-group textarea {
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  font-family: inherit;
  transition:
    border-color 0.3s ease,
    box-shadow 0.3s ease;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.form-group textarea {
  resize: vertical;
  min-height: 120px;
}

.submit-button {
  background: #667eea;
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition:
    background 0.3s ease,
    transform 0.3s ease;
}

.submit-button:hover:not(:disabled) {
  background: #5568d3;
  transform: translateY(-2px);
}

.submit-button:disabled {
  background: #ccc;
  cursor: not-allowed;
  transform: none;
}

.submit-status {
  margin-top: 1rem;
  padding: 1rem;
  border-radius: 4px;
  text-align: center;
}

.submit-status.success {
  background: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
}

.submit-status.error {
  background: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
}

@media (max-width: 768px) {
  .contact-content {
    grid-template-columns: 1fr;
  }

  .page-title {
    font-size: 2rem;
  }

  .contact-info,
  .contact-form-section {
    padding: 1.5rem;
  }
}
</style>
