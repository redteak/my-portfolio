<script setup lang="ts">
import { useSiteSettings } from '@/assets/composables/useSiteSettings.ts'

// 取得目前語言與切換語言的方法
const { language, setLanguage } = useSiteSettings()
</script>

<template>
  <footer class="site-footer">

    <!-- 左側：品牌資訊 -->
    <div class="footer-brand">
      <h3>My Portfolio</h3>
      <p>
        {{ language === 'zh-TW'
          ? '持續學習，持續創造。'
          : 'Keep learning. Keep creating.' }}
      </p>
    </div>

    <!-- 中間：網站導覽 -->
    <nav class="footer-nav">
      <RouterLink to="/">
        {{ language === 'zh-TW' ? '首頁' : 'Home' }}
      </RouterLink>

      <RouterLink to="/projects">
        {{ language === 'zh-TW' ? '作品集' : 'Projects' }}
      </RouterLink>

      <RouterLink to="/resume">
        {{ language === 'zh-TW' ? '關於我' : 'Resume' }}
      </RouterLink>

      <RouterLink to="/contact">
        {{ language === 'zh-TW' ? '聯絡我' : 'Contact' }}
      </RouterLink>
    </nav>

    <!-- 右側：語言切換 -->
    <div class="footer-language">
      <span>{{ language === 'zh-TW' ? '網站語言' : 'Language' }}</span>

      <div class="language-select">
        <select :value="language" @change="setLanguage(($event.target as HTMLSelectElement).value as 'zh-TW' | 'en')">
          <option value="zh-TW">繁體中文</option>
          <option value="en">English</option>
        </select>
      </div>
    </div>

    <!-- 底部版權 -->
    <div class="footer-bottom">
      © {{ new Date().getFullYear() }} My Portfolio. All rights reserved.
    </div>

  </footer>
</template>

<style lang="scss" scoped>
.site-footer {
  width: 100%;
  padding: 45px max(40px, calc((100% - 1200px) / 2)) 20px;

  // 使用全站主題變數
  background: var(--surface-hover);
  border-top: 1px solid var(--border);

  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 35px;

  transition:
    background 0.3s ease,
    border-color 0.3s ease;
}

.footer-brand {
  h3 {
    color: var(--primary);
    margin: 0 0 10px;
    font-size: 20px;
  }

  p {
    color: var(--text-secondary);
    font-size: 14px;
  }
}

.footer-nav {
  display: flex;
  flex-direction: column;
  gap: 12px;

  a {
    color: var(--text-main);
    text-decoration: none;
    font-size: 14px;
    transition: color 0.2s;

    &:hover {
      color: var(--primary);
    }
  }
}

.footer-language {
  display: flex;
  flex-direction: column;
  gap: 12px;

  >span {
    color: var(--text-secondary);
    font-size: 14px;
    font-weight: 600;
  }
}

.language-select {
  select {
    min-width: 150px;
    padding: 10px 35px 10px 12px;

    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 8px;

    color: var(--text-main);
    font-size: 14px;

    cursor: pointer;
    outline: none;
    transition: 0.2s ease;

    &:hover {
      border-color: var(--primary);
    }

    &:focus {
      border-color: var(--primary);
      box-shadow: 0 0 0 3px var(--primary-light);
    }
  }
}

.footer-bottom {
  grid-column: 1 / -1;
  padding-top: 20px;

  border-top: 1px solid var(--border);
  color: var(--text-secondary);

  font-size: 12px;
  text-align: center;
}

// 平板及較窄的螢幕
@media (max-width: 768px) {
  .site-footer {
    grid-template-columns: 1fr 1fr;
    padding: 35px 25px 20px;
  }
}

// 手機
@media (max-width: 480px) {
  .site-footer {
    grid-template-columns: 1fr;
  }

  .footer-bottom {
    grid-column: 1;
  }
}
</style>
