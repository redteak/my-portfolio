<script setup lang="ts">
import profileImage from '@/assets/images/profile.jpg'
import { useTranslation } from '@/locales'

const { t } = useTranslation()
</script>

<template>
  <section class="hero">
    <!-- 左側：個人介紹與技術資訊 -->

    <div class="hero-content">
      <p class="subtitle">{{ t.home.subtitle }}</p>

      <h1>
        {{ t.home.name }}<br />
        <span>{{ t.home.slogan }}</span>
      </h1>

      <p class="description">
        {{ t.home.description }}
      </p>

      <!-- 技術名稱不需要翻譯 -->
      <div class="tech-list">
        <span>Vue</span>
        <span>Angular</span>
        <span>Spring Boot</span>
        <span>MySQL</span>
        <span>TypeScript</span>
        <span>Bootstrap</span>
      </div>

      <RouterLink to="/projects" class="project-btn">
        {{ t.home.projectButton }}
      </RouterLink>
    </div>


    <!-- 右側：個人照片與社群連結 -->
    <div class="hero-profile">

      <!-- 個人照片 -->
      <div class="hero-image">
        <div class="image-border border-outer">
          <div class="image-border border-middle">
            <div class="image-border border-inner">
              <img :src="profileImage" alt="個人形象照" />
            </div>
          </div>
        </div>
      </div>

      <!-- 社群 Icon -->
      <div class="social-links">

        <!-- GitHub -->
        <a href="https://github.com/redteak" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <i class="bi bi-github"></i>
        </a>

        <!-- Instagram -->
        <a href="https://www.instagram.com/z.t.h_123/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <i class="bi bi-instagram"></i>
        </a>

      </div>

    </div>
  </section>
</template>

<style lang="scss" scoped>
.hero {
  width: 100%;
  max-width: 1200px;
  min-height: calc(100vh - 70px);
  margin: 0 auto;
  padding: 60px 40px;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 60px;
}

// 左側文字區域
.hero-content {
  flex: 1;
  max-width: 650px;
}

.subtitle {
  color: #2563eb;
  letter-spacing: 3px;
  font-size: 20px;
  font-weight: 600;
  margin-left: 4px;
}

h1 {
  font-size: 56px;
  line-height: 1.3;
  margin: 1px 0;

  span {
    color: #2563eb;
  }
}

.description {
  color: #64748b;
  font-size: 18px;
  line-height: 1.8;
}

// 技術標籤
.tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin: 30px 0;

  span {
    padding: 9px 16px;
    background: #eff6ff;
    border: 1px solid #bfdbfe;
    border-radius: 20px;
    color: #1d4ed8;
    font-size: 14px;
    font-weight: 600;
    transition: 0.2s ease;

    &:hover {
      background: #dbeafe;
      transform: translateY(-3px);
    }
  }
}

// 作品按鈕
.project-btn {
  display: inline-block;
  padding: 12px 24px;
  background: #2563eb;
  color: white;
  border-radius: 6px;
  font-weight: 600;
  text-decoration: none;
  transition: 0.2s ease;

  &:hover {
    background: #1d4ed8;
    transform: translateY(-2px);
  }
}

// 右側照片與社群區域
.hero-profile {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

// 照片外框
.hero-image {
  width: 400px;
  height: 400px;
  aspect-ratio: 1 / 1;
  flex-shrink: 0;

  // 外層漸層框
  .border-outer {
    width: 100%;
    height: 100%;
    padding: 8px;
    background: linear-gradient(135deg, #2563eb, #38bdf8, #818cf8);
    border-radius: 50%;
  }

  // 中間漸層框
  .border-middle {
    width: 100%;
    height: 100%;
    padding: 7px;
    background: linear-gradient(135deg, #93c5fd, #e0f2fe, #c4b5fd);
    border-radius: 50%;
  }

  // 最內層漸層框
  .border-inner {
    width: 100%;
    height: 100%;
    padding: 5px;
    background: linear-gradient(135deg, #1d4ed8, #38bdf8);
    border-radius: 50%;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center 30%;
      border-radius: 50%;
      display: block;
    }
  }
}

// 社群 Icon
.social-links {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 28px;

  a {
    width: 46px;
    height: 46px;
    display: flex;
    align-items: center;
    justify-content: center;

    background: #ffffff;
    border: 1px solid #dbeafe;
    border-radius: 50%;

    color: #475569;
    font-size: 22px;
    transition: all 0.25s ease;

    &:hover {
      background: #2563eb;
      color: #ffffff;
      border-color: #2563eb;
      transform: translateY(-4px);
      box-shadow: 0 6px 16px rgba(37, 99, 235, 0.2);
    }
  }
}
// 手機版改為上下排列，保留桌面版樣式。
@media (max-width: 768px) {
  .hero {
    min-height: auto;
    flex-direction: column;
    align-items: stretch;
    gap: 2.5rem;
    padding: 2.5rem 1.5rem;
  }

  .hero-content {
    min-width: 0;
  }

  h1 {
    font-size: clamp(2rem, 7vw, 3rem);
    overflow-wrap: anywhere;
  }

  .subtitle {
    font-size: 1rem;
  }

  .description {
    font-size: 1rem;
  }

  .tech-list {
    gap: 0.5rem;
    margin: 1.25rem 0;

    span {
      padding: 0.4rem 0.8rem;
    }
  }

  .hero-image {
    width: min(78vw, 320px);
    height: min(78vw, 320px);
  }

  .social-links {
    gap: 1.25rem;
  }
}
</style>
