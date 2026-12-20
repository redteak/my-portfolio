<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useTranslation } from '@/locales'

const { t } = useTranslation()
const contactDialog = ref<HTMLDialogElement | null>(null)
const copyStatus = ref('')

// 在此填入個人聯絡資料。
const contactDetails = {
  instagram: 'https://www.instagram.com/z.t.h_123/',
  github: 'https://github.com/redteak',
  email: 'zxc5643123@gmail.com',
}

function openContact() {
  copyStatus.value = ''
  contactDialog.value?.showModal()
}

async function copyEmail() {
  if (!contactDetails.email) return
  try {
    await navigator.clipboard.writeText(contactDetails.email)
    copyStatus.value = t.value.contact.copied
  } catch {
    copyStatus.value = t.value.contact.copyFailed
  }
}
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

        <button type="button" class="contact-btn" @click="openContact">{{ t.nav.contact }}</button>
      </div>

    </div>
  </header>
    <!-- 聯絡資訊彈窗 -->
    <dialog ref="contactDialog" class="contact-dialog" @click.self="contactDialog?.close()">
      <button class="dialog-close" type="button" :aria-label="t.contact.close" @click="contactDialog?.close()">×</button>
      <h2>{{ t.contact.title }}</h2>
      <div class="social-links">
        <a v-if="contactDetails.instagram" :href="contactDetails.instagram" target="_blank" rel="noopener noreferrer">Instagram</a>
        <button v-else type="button" disabled>Instagram</button>
        <a v-if="contactDetails.github" :href="contactDetails.github" target="_blank" rel="noopener noreferrer">GitHub</a>
        <button v-else type="button" disabled>GitHub</button>
      </div>
      <div class="contact-row">
        <strong>{{ t.contact.email }}</strong>
        <span>{{ contactDetails.email || '—' }}</span>
        <button type="button" :disabled="!contactDetails.email" @click="copyEmail">{{ t.contact.copy }}</button>
      </div>
      <p v-if="copyStatus" role="status">{{ copyStatus }}</p>
      <div class="contact-row">
        <strong>{{ t.contact.hours }}</strong>
        <span>{{ t.contact.hoursValue }}</span>
      </div>
    </dialog>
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

/* 聯絡彈窗沿用全站主題色 */
.contact-dialog {
  position: fixed;
  width: min(90vw, 420px);
  margin: auto;
  padding: 1.75rem;
  border: 1px solid var(--border);
  border-radius: 1rem;
  background: var(--surface);
  color: var(--text-main);
  box-shadow: var(--shadow);

  &::backdrop {
    background: rgb(15 23 42 / 55%);
  }

  h2 {
    margin-bottom: 1.25rem;
    font-size: 1.5rem;
    font-weight: 700;
  }

  button, a {
    cursor: pointer;
  }

  button:disabled {
    opacity: 0.5;
    cursor: default;
  }
}

.dialog-close {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  border: 0;
  background: transparent;
  color: var(--text-main);
  font-size: 1.5rem;
}

.social-links, .contact-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  margin-top: 1rem;
}

.social-links > *, .contact-row button {
  padding: 0.4rem 0.75rem;
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  background: var(--surface-hover);
  color: var(--text-main);
}

.contact-row span {
  overflow-wrap: anywhere;
  color: var(--text-secondary);
}

</style>
