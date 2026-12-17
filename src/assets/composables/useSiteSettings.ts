
import { ref, watch } from 'vue'

//定義語言跟顏色
export type Language = 'zh-TW' | 'en'
export type Theme = 'light' | 'dark'

// 讀取之前保存的設定
const savedLanguage = localStorage.getItem('site-language')
const savedTheme = localStorage.getItem('site-theme')

// 全站共用語言
const language = ref<Language>(
  savedLanguage === 'en' ? 'en' : 'zh-TW'
)

// 全站共用主題
const theme = ref<Theme>(
  savedTheme === 'dark' ? 'dark' : 'light'
)

// 是否已經選擇語言
const hasChosenLanguage = ref(
  savedLanguage === 'zh-TW' || savedLanguage === 'en'
)

// 切換語言
function setLanguage(value: Language) {
  language.value = value
  localStorage.setItem('site-language', value)
  hasChosenLanguage.value = true
}

// 切換亮色與夜間模式
function toggleTheme() {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}

// 監聽主題變化
watch(
  theme,
  (newTheme) => {
    // 將主題設定在 HTML 根元素上
    document.documentElement.dataset.theme = newTheme

    // 儲存使用者選擇
    localStorage.setItem('site-theme', newTheme)
  },
  { immediate: true }
)

export function useSiteSettings() {
  return {
    language,
    theme,
    hasChosenLanguage,
    setLanguage,
    toggleTheme
  }
}
