<script setup lang="ts">
import Navbar from '@/components/AppNavbar.vue'
import LanguageSelector from '@/components/LanguageSelector.vue'
import { useSiteSettings } from '@/assets/composables/useSiteSettings'
import Footer from '@/components/WebFooter.vue'
import { watchEffect } from 'vue'
import ThemeToggle from '@/components/ThemeToggle.vue'
// 取得語言設定 顯示模式設定

const { hasChosenLanguage, theme } = useSiteSettings()

// 將目前主題同步到整個 HTML 網頁
watchEffect(() => {
  document.documentElement.dataset.theme = theme.value
})
</script>

<template>
  <!-- 尚未選擇語言時，顯示語言選擇畫面 -->
  <LanguageSelector v-if="!hasChosenLanguage" />

  <!-- 已經選擇語言，顯示網站 -->
  <template v-else>
    <!-- 全站共用功能頁 -->
    <Navbar />

    <main>
      <RouterView />
    </main>

    <!-- 全站共用頁腳 -->
    <Footer />

    <!-- 全站共用夜間模式按鈕 -->
    <ThemeToggle />
  </template>
</template>
<style>
main {
  width: 100%;
  min-height: calc(100vh - 70px);
}
</style>
