<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useTranslation } from '@/locales'
import profileImage from '@/assets/images/me.jpg'

const { t } = useTranslation()
const page = ref<HTMLElement | null>(null)
let observer: IntersectionObserver | undefined

// 區塊進入畫面時播放一次淡入動畫。
onMounted(() => {
  if (!page.value || !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('is-visible')
      observer?.unobserve(entry.target)
    })
  }, { threshold: 0.12 })

  page.value.querySelectorAll('.reveal').forEach((element) => {
    element.classList.add('will-reveal')
    observer?.observe(element)
  })
})

onUnmounted(() => observer?.disconnect())

// 技術名稱及圖示沿用通用名稱。
const technologies = [
  {
    icon: 'bi-code-slash',
    items: ['Angular', 'Vue 3', 'HTML', 'SCSS']
  },
  {
    icon: 'bi-server',
    items: ['Java', 'Spring Boot']
  },
  {
    icon: 'bi-database',
    items: ['MySQL', 'SQL']
  },
  {
    icon: 'bi-braces',
    items: ['JavaScript', 'TypeScript', 'Java', 'C++', 'Python', 'SQL']
  },
]
const personalityIcons = ['bi-search', 'bi-book', 'bi-diagram-3']
</script>

<template>
  <main ref="page" class="about-page">
    <!-- 個人介紹與照片 -->
    <section class="hero">
      <div class="hero-content">
        <p class="eyebrow">ABOUT ME</p>
        <h1>{{ t.about.title }}</h1>
        <p class="intro">{{ t.about.intro }}</p>
        <div class="tags">
          <span v-for="item in ['Angular', 'Vue', 'TypeScript', 'Java', 'Spring Boot', 'MySQL']" :key="item">{{ item
          }}</span>
        </div>
      </div>
      <img class="portrait" :src="profileImage" :alt="t.about.photoAlt" />
    </section>

    <!-- 個人自傳時間軸 -->
    <section class="section reveal">
      <p class="eyebrow">MY STORY</p>
      <h2>{{ t.about.storyTitle }}</h2>
      <div class="timeline">
        <article v-for="(story, index) in t.about.stories" :key="index" class="story">
          <span class="number">0{{ index + 1 }}</span>
          <div>
            <h3>{{ story.title }}</h3>
            <p>{{ story.description }}</p>
          </div>
        </article>
      </div>
    </section>

    <!-- 技術能力分類 -->
    <section class="section">
      <p class="eyebrow">TECHNOLOGIES</p>
      <h2>{{ t.about.techTitle }}</h2>
      <div class="card-grid tech-grid">
        <article v-for="(category, index) in technologies" :key="category.icon" class="info-card reveal">
          <i class="bi" :class="category.icon" aria-hidden="true"></i>
          <h3>{{ t.about.categories[index] }}</h3>
          <div class="tags">
            <span v-for="item in category.items" :key="item">{{ item }}</span>
          </div>
        </article>
      </div>
    </section>

    <!-- 個人特質 -->
    <section class="section">
      <p class="eyebrow">PERSONALITY</p>
      <h2>{{ t.about.personalityTitle }}</h2>
      <div class="card-grid">
        <article v-for="(trait, index) in t.about.traits" :key="index" class="info-card reveal">
          <i class="bi" :class="personalityIcons[index]" aria-hidden="true"></i>
          <h3>{{ trait.title }}</h3>
          <p>{{ trait.description }}</p>
        </article>
      </div>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.about-page {
  min-height: 100vh;
  padding: clamp(2rem, 6vw, 5rem) max(1.5rem, calc((100% - 1120px) / 2));
  color: var(--text-main);
  // 使用全站主題色，隨日夜模式調整漸層。
  background:
    radial-gradient(ellipse at 12% 0%, color-mix(in srgb, var(--primary) 12%, transparent), transparent 42%),
    radial-gradient(ellipse at 90% 55%, color-mix(in srgb, var(--primary) 7%, transparent), transparent 38%),
    var(--bg);
  transition: background-color 0.5s ease, color 0.5s ease;
}

// 個人介紹與直式照片
.hero {
  display: grid;
  grid-template-columns: 1fr minmax(0, 320px);
  align-items: center;
  gap: clamp(2rem, 7vw, 6rem);
  animation: appear 0.5s ease both;
}

.eyebrow {
  color: var(--primary);
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.16em;
}

h1,
h2,
h3 {
  line-height: 1.3;
  font-weight: 700;
}

h1 {
  margin: 0.6rem 0 1rem;
  font-size: clamp(2rem, 5vw, 3.5rem);
}

h2 {
  margin: 0.4rem 0 1.5rem;
  font-size: clamp(1.6rem, 3vw, 2.25rem);
}

h3 {
  font-size: 1.15rem;
}

p:not(.eyebrow) {
  color: var(--text-secondary);
  line-height: 1.75;
}

.intro {
  margin-bottom: 1.4rem;
  font-size: 1.1rem;
}

.portrait {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border: 1px solid var(--border);
  border-radius: 1.25rem;
  box-shadow: var(--shadow);
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;

  span {
    padding: 0.3rem 0.7rem;
    border: 1px solid var(--border);
    border-radius: 999px;
    background: var(--surface-hover);
    color: var(--text-main);
    font-size: 0.85rem;
  }
}

.section {
  margin-top: clamp(3rem, 7vw, 6rem);
}

// 細線串聯自傳段落
.timeline {
  display: grid;
  gap: 1.5rem;
  max-width: 760px;
}

.story {
  position: relative;
  display: grid;
  grid-template-columns: 3rem 1fr;
  gap: 1rem;

  // 每個編號之間的連接線
  &::before {
    position: absolute;
    top: 2rem;
    bottom: -1.5rem;
    left: 1.1rem;
    width: 1px;
    background: var(--border);
    content: '';
  }

  // 最後一個項目不需要延伸線段
  &:last-child::before {
    display: none;
  }

  p {
    margin-top: 0.4rem;
  }
}

.number {
  position: relative;
  z-index: 1;
  width: 2.2rem;
  text-align: center;
  color: var(--primary);
  font-size: 1.1rem;
  font-weight: 700;
}

// 技術與特質共用卡片樣式
.card-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.tech-grid {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.info-card {
  padding: clamp(1.1rem, 2vw, 1.6rem);
  border: 1px solid var(--border);
  border-radius: 1rem;
  background: var(--surface);
  box-shadow: var(--shadow);
  transition: transform 0.3s ease, background-color 0.5s ease, border-color 0.5s ease;

  i {
    color: var(--primary);
    font-size: 1.5rem;
  }

  h3 {
    margin: 0.6rem 0;
  }

  &:hover {
    transform: translateY(-4px);
  }
}

// 只有支援觀察器時才隱藏尚未進場的內容
.will-reveal {
  opacity: 0;
  translate: 0 14px;
  transition: opacity 0.45s ease, translate 0.45s ease, transform 0.3s ease, background-color 0.5s ease;

  &.is-visible {
    opacity: 1;
    translate: 0 0;
  }
}

@keyframes appear {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 900px) {
  .tech-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 760px) {
  .hero {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .portrait {
    width: min(100%, 280px);
  }

  .card-grid {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {

  .hero,
  .will-reveal,
  .info-card {
    animation: none;
    transition: none;
  }

  .will-reveal {
    opacity: 1;
    translate: none;
  }
}
</style>
