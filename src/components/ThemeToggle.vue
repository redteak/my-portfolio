<script setup lang="ts">
import { useSiteSettings } from '@/assets/composables/useSiteSettings'

// 取得目前主題與切換功能
const { theme, toggleTheme } = useSiteSettings()
</script>

<template>
  <button class="theme-toggle" type="button" @click="toggleTheme" :aria-label="theme === 'light' ? '切換夜間模式' : '切換亮色模式'">
    <!-- 根據目前主題顯示不同圖示 -->
    <i :class="theme === 'light' ? 'bi bi-moon-stars-fill' : 'bi bi-sun-fill'"></i>
  </button>
</template>

<style lang="scss" scoped>
.theme-toggle {
  // 固定在畫面右下角
  position: fixed;
  right: 10px;
  bottom: 10px;

  width: 48px;
  height: 48px;

  display: flex;
  align-items: center;
  justify-content: center;

  border: 1px solid var(--border);
  border-radius: 50%;

  background: var(--surface);
  color: var(--text-main);

  font-size: 19px;
  cursor: pointer;

  box-shadow: var(--shadow);
  z-index: 1000;

  transition:
    background 0.3s ease,
    color 0.3s ease,
    transform 0.2s ease;

  &:hover {
    transform: translateY(-3px);
    background: var(--primary-light);
    color: var(--primary);
  }
}
</style>
