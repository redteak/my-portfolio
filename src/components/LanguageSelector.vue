<script setup lang="ts">
import { useSiteSettings } from '@/assets/composables/useSiteSettings'

// 取得共用的語言設定
const { setLanguage } = useSiteSettings()

// 使用者選擇語言
function chooseLanguage(language: 'zh-TW' | 'en') {
  setLanguage(language)
}
</script>

<template>
  <section class="language-screen">
    <div class="language-card">

      <!-- 品牌名稱 -->
      <p class="subtitle">WELCOME TO MY PORTFOLIO</p>

      <h1>選擇你的語言</h1>
      <p class="description">Please select your language</p>

      <!-- 語言選擇按鈕 -->
      <div class="language-options">
        <button @click="chooseLanguage('zh-TW')">
          <span>繁體中文</span>
          <small>Traditional Chinese</small>
        </button>

        <button @click="chooseLanguage('en')">
          <span>English</span>
          <small>英文</small>
        </button>
      </div>

    </div>
  </section>
</template>

<style lang="scss" scoped>
.language-screen {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 30px;
  background: #f5f8ff;
}

.language-card {
  width: 100%;
  max-width: 520px;
  padding: 60px 40px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 15px 45px rgba(37, 99, 235, 0.08);
}

.subtitle {
  color: #2563eb;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 3px;
}

h1 {
  margin: 25px 0 10px;
  font-size: 30px;
  color: #1e293b;
}

.description {
  color: #64748b;
  margin-bottom: 35px;
}

.language-options {
  display: flex;
  flex-direction: column;
  gap: 15px;

  button {
    padding: 18px;
    border: 1px solid #dbeafe;
    border-radius: 12px;
    background: #ffffff;
    cursor: pointer;
    transition: 0.25s ease;

    display: flex;
    flex-direction: column;
    gap: 6px;

    span {
      color: #1e293b;
      font-size: 17px;
      font-weight: 700;
    }

    small {
      color: #64748b;
    }

    &:hover {
      background: #eff6ff;
      border-color: #2563eb;
      transform: translateY(-3px);
    }
  }
}
</style>
