<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useTranslation } from '@/locales'

const { t } = useTranslation()
</script>

<template>
  <header class="navbar">
    <div class="navbar-container">

      <!-- 左側品牌 -->
      <RouterLink to="/" class="logo">
        LAOMO<span>.DEV</span>
      </RouterLink>

      <!-- 右側所有導覽項目 -->
      <div class="navbar-right">
        <nav class="nav-links">
          <RouterLink to="/">{{ t.nav.home }}</RouterLink>
          <RouterLink to="/projects">{{ t.nav.projects }}</RouterLink>
          <RouterLink to="/experience">{{ t.nav.experience }}</RouterLink>
          <RouterLink to="/resume">{{ t.nav.resume }}</RouterLink>
        </nav>

        <RouterLink to="/resume" class="contact-btn">
          {{ t.nav.contact }}
        </RouterLink>
      </div>

    </div>
  </header>
</template>

<style lang="scss" scoped>
.navbar {
  width: 100%;
  background: var(--surface);
  border-bottom: 1px solid var(--border);

  .navbar-container {
    max-width: 1400px;
    margin: 0 auto;
    padding: 20px 32px;

    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  /* 左側品牌名稱 */
  .logo {
    color: var(--text-main);
    font-size: 22px;
    font-weight: 700;

    span {
      color: var(--primary);
    }
  }

  /* 右側導覽選單 */
  .nav-links {
    display: flex;
    align-items: center;
    gap: 32px;

    a {
      color: var(--text-secondary);
      font-weight: 500;
      transition: color 0.2s ease;

      &:hover,
      &.router-link-active {
        color: var(--primary);
      }
    }
  }

  /* 聯絡我：藍色實心按鈕 */
  .contact-btn {
    padding: 8px 20px;
    color: #fff;
    background: var(--primary);
    border-radius: 8px;
    font-weight: 700;
    white-space: nowrap;
    transition: background 0.2s ease;

    &:hover {
      background: #1d4ed8;
    }
  }

  /* 右側導覽列與聯絡按鈕 */
  .navbar-right {
    display: flex;
    align-items: center;
    gap: 36px;
  }

  /* 右側導覽列與聯絡按鈕 */
  .navbar-right {
    display: flex;
    align-items: center;
    gap: 36px;
  }
}
</style>
