<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useTranslation } from '@/locales'

import pricingImage from '@/assets/images/LiveCommercePricingWeb.png'
import surveyImage from '@/assets/images/Questionnaire.png'
import portfolioImage from '@/assets/images/my-portfolio.png'
import aiImage from '@/assets/images/Ai.jpg'

// 依作品 ID 對應縮圖，新增作品時可在此加入圖片。
const projectImages: Record<string, string> = {
  'bundle-pricing': pricingImage,
  survey: surveyImage,
  portfolio: portfolioImage,
  'ai-workflow': aiImage,
}

const { t } = useTranslation()
// 使用連續索引讓作品可循環排列，五個位置包含兩側預覽與中間三張卡片。
const centerCursor = ref(2)
const selectedProjectId = ref<string | null>(null)
const imageExpanded = ref(false)
const slideDirection = ref(1)


const projects = computed(() => t.value.projects.items)

// 以取餘數循環取得資料；offset 為 ±2 的兩張卡片只作淡化預覽。
const visibleProjects = computed(() =>
  [-2, -1, 0, 1, 2].map((offset) => {
    const logicalIndex = centerCursor.value + offset
    const projectIndex = ((logicalIndex % projects.value.length) + projects.value.length) % projects.value.length
    return { project: projects.value[projectIndex]!, logicalIndex, offset }
  })
)
const selectedProject = computed(() =>
  projects.value.find((project) => project.id === selectedProjectId.value) ?? null
)

function move(direction: number) {
  if (!projects.value.length) return
  // 保留按鈕功能，反轉索引更新方向，讓卡片移動方向符合目前設計。
  slideDirection.value = -direction
  centerCursor.value += direction
}

function goTo(index: number) {
  const count = projects.value.length
  if (!count) return
  const currentIndex = ((centerCursor.value % count) + count) % count
  if (currentIndex === index) return
  // 選擇較短的循環路徑，讓圓點切換方向與動畫一致。
  const forwardDistance = (index - currentIndex + count) % count
  if (forwardDistance <= count / 2) {
    slideDirection.value = -1
    centerCursor.value += forwardDistance
  } else {
    slideDirection.value = 1
    centerCursor.value -= count - forwardDistance
  }
}

let dragStart = 0
let scrollStart = 0
let dragged = false

function startImageDrag(event: PointerEvent) {
  dragged = false
  if (event.pointerType !== 'mouse' || event.button !== 0) return
  const layer = event.currentTarget as HTMLElement
  dragStart = event.clientY
  scrollStart = layer.scrollTop
  layer.setPointerCapture(event.pointerId)
}

function moveImageDrag(event: PointerEvent) {
  const layer = event.currentTarget as HTMLElement
  if (!layer.hasPointerCapture(event.pointerId)) return
  const distance = event.clientY - dragStart
  if (Math.abs(distance) > 4) dragged = true
  if (dragged) layer.scrollTop = scrollStart - distance
}

function closeExpandedImage() {
  if (!dragged) imageExpanded.value = false
  dragged = false
}
// 彈窗開啟時鎖定頁面捲動，關閉時恢復原設定。
let previousOverflow: string | null = null

function unlockPageScroll() {
  if (previousOverflow === null) return
  document.documentElement.style.overflow = previousOverflow
  previousOverflow = null
}

watch(selectedProjectId, (id) => {
  if (id && previousOverflow === null) {
    previousOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
  } else if (!id) {
    unlockPageScroll()
  }
})

function onKeydown(event: KeyboardEvent) {
  // 按 Escape 關閉作品詳細視窗。
  if (event.key === 'Escape') {
    if (imageExpanded.value) imageExpanded.value = false
    else selectedProjectId.value = null
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  unlockPageScroll()
})
</script>

<template>
  <main class="projects-page">
    <section class="projects-section" aria-labelledby="projects-title">
      <!-- 頁面標題與簡介 -->
      <header class="projects-heading">
        <p class="eyebrow">{{ t.projects.eyebrow }}</p>
        <h1 id="projects-title">{{ t.projects.title }}</h1>
        <p>{{ t.projects.intro }}</p>
      </header>

      <div class="carousel" :class="`carousel--${slideDirection > 0 ? 'right' : 'left'}`"
        :aria-label="t.projects.title">
        <!-- 左箭頭：循環切換至前一個作品 -->
        <button class="carousel-arrow carousel-arrow--previous" type="button" :aria-label="t.projects.previous"
          @click="move(-1)">
          <span aria-hidden="true">‹</span>
        </button>

        <!-- 五格循環看板：兩側預覽，中間三張卡片可開啟詳情 -->
        <Transition name="card-shift">
          <div :key="centerCursor" class="project-row" aria-live="polite">
            <article v-for="{ project, logicalIndex, offset } in visibleProjects" :key="logicalIndex"
              class="project-slot" :class="{ 'project-slot--edge': Math.abs(offset) === 2 }">
              <button class="project-card" type="button" :disabled="Math.abs(offset) === 2"
                :aria-label="`${t.projects.openDetails}: ${project.title}`" @click="selectedProjectId = project.id">
                <span class="thumbnail"><img :src="projectImages[project.id]" :alt="project.title" /></span>
                <span class="project-copy">
                  <span class="project-title">{{ project.title }}</span>
                  <span class="project-overview">{{ project.overview }}</span>
                  <span class="project-meta">
                    <span class="meta-item"><b>{{ t.projects.interfaceLabel }}</b><span>{{ project.interface
                        }}</span></span>
                    <span class="meta-item"><b>{{ t.projects.dateLabel }}</b><span>{{ project.date }}</span></span>
                  </span>
                </span>
              </button>
            </article>
          </div>
        </Transition>

        <!-- 右箭頭：循環切換至下一個作品 -->
        <button class="carousel-arrow carousel-arrow--next" type="button" :aria-label="t.projects.next"
          @click="move(1)">
          <span aria-hidden="true">›</span>
        </button>
      </div>

      <!-- 圓點可直接跳至指定作品 -->
      <div class="carousel-status" role="group" :aria-label="t.projects.title">
        <button v-for="(_, index) in projects" :key="index" class="status-dot"
          :class="{ active: index === ((centerCursor % projects.length) + projects.length) % projects.length }"
          type="button" :aria-label="`${t.projects.position} ${index + 1}`"
          :aria-current="index === ((centerCursor % projects.length) + projects.length) % projects.length ? 'true' : undefined"
          @click="goTo(index)"></button>
      </div>
    </section>

    <!-- 點擊卡片後顯示作品詳細資訊 -->
    <Transition name="modal">
      <div v-if="selectedProject" class="modal-backdrop" @click.self="selectedProjectId = null">
        <section class="project-modal" role="dialog" aria-modal="true" :aria-label="selectedProject.title">
          <button class="modal-close" type="button" :aria-label="t.projects.close"
            @click="selectedProjectId = null">×</button>
          <button class="modal-thumbnail" type="button" @click="imageExpanded = true">
            <img :src="projectImages[selectedProject.id]" :alt="selectedProject.title" />
          </button>
          <!-- 點擊圖片放大，再點一下縮回 -->
          <button v-if="imageExpanded" class="image-expanded" type="button" @pointerdown="startImageDrag"
            @pointermove="moveImageDrag" @click="closeExpandedImage">
            <img draggable="false" :src="projectImages[selectedProject.id]" :alt="selectedProject.title" />
          </button>
          <div class="modal-content">
            <p class="eyebrow">{{ t.projects.detailTitle }}</p>
            <h2>{{ selectedProject.title }}</h2>
            <p class="modal-description">{{ selectedProject.description }}</p>
            <!-- 使用工具標籤 -->
            <div class="technology-list">
              <span v-for="technology in selectedProject.technologies" :key="technology">{{ technology }}</span>
            </div>
            <!-- GitHub 原始碼連結 -->
            <a v-if='selectedProject.githubUrl' class="github-link" :href="selectedProject.githubUrl" target="_blank"
              rel="noopener noreferrer">
              <i class="bi bi-github" aria-hidden="true"></i>
              <span>{{ t.projects.githubLabel }}</span>
              <span class="github-url">{{ selectedProject.githubUrl }}</span>
            </a>
            <a v-else class="github-link">
              <i class="bi bi-github" aria-hidden="true"></i>
              <span>{{ t.projects.githubLabel }}</span>
              <span class="github-url">尚無連結</span>
            </a>
            <!-- 作品介面與開發日期 -->
            <dl class="modal-facts">
              <div>
                <dt>{{ t.projects.interfaceLabel }}</dt>
                <dd>{{ selectedProject.interface }}</dd>
              </div>
              <div>
                <dt>{{ t.projects.dateLabel }}</dt>
                <dd>{{ selectedProject.date }}</dd>
              </div>
            </dl>
          </div>
        </section>
      </div>
    </Transition>
  </main>
</template>

<style lang="scss" scoped>
.projects-page {
  display: grid;
  min-height: calc(100vh - 70px);
  padding: clamp(2rem, 5vh, 4rem) clamp(3rem, 6vw, 6rem);
  place-items: center;
  background:
    radial-gradient(ellipse at 50% 0%, color-mix(in srgb, var(--primary) 9%, transparent), transparent 35rem),
    var(--bg);
  transition: background-color 0.5s ease, color 0.5s ease;
}

.projects-section {
  width: min(100%, 1440px);
}

.projects-heading {
  max-width: 680px;
  margin: 0 auto clamp(1.5rem, 4vh, 2.75rem);
  text-align: center;

  .eyebrow {
    margin-bottom: 0.6rem;
  }

  h1 {
    color: var(--text-main);
    font-size: clamp(2.25rem, 5vw, 3.5rem);
    font-weight: 750;
    letter-spacing: -0.04em;
    line-height: 1.15;
    transition: color 0.5s ease;
  }

  >p:last-child {
    margin-top: 0.85rem;
    color: var(--text-secondary);
    font-size: 1.05rem;
    line-height: 1.7;
    transition: color 0.5s ease;
  }
}

.eyebrow {
  color: var(--primary);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.2em;
}

.carousel {
  position: relative;
}

.project-row {
  // 左右窄欄呈現虛化預覽，中間三欄是可操作作品卡片。
  position: relative;
  display: grid;
  width: 100%;
  height: clamp(420px, 59vh, 540px);
  grid-template-columns: minmax(100px, 0.58fr) repeat(3, minmax(0, 1fr)) minmax(100px, 0.58fr);
  align-items: stretch;
  gap: clamp(0.45rem, 1.2vw, 1rem);

}

.project-slot {
  z-index: 1;
  min-width: 0;

  transition: filter 500ms ease, opacity 500ms ease;

  &:nth-child(2),
  &:nth-child(3),
  &:nth-child(4) {
    z-index: 2;
  }

  &--edge {
    // 降低透明度並加上模糊，區分兩側的非互動預覽。
    opacity: 0.42;
    filter: blur(1.2px) saturate(0.6);
  }
}

.project-card {
  display: flex;
  width: 100%;
  height: 100%;
  flex-direction: column;
  padding: clamp(0.8rem, 1.5vw, 1.4rem);
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 1.1rem;
  background: var(--surface);
  box-shadow: var(--shadow);
  color: var(--text-main);
  cursor: pointer;
  text-align: left;
  transition: transform 350ms ease, background-color 0.5s ease, border-color 0.5s ease, box-shadow 350ms ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 18px 40px rgb(15 23 42 / 14%);
  }

  &:focus-visible {
    outline: 2px solid var(--primary);
    outline-offset: 3px;
  }

  &:disabled {
    cursor: default;
  }

  &:disabled:hover {
    transform: none;
    box-shadow: var(--shadow);
  }
}

.thumbnail,
.modal-thumbnail {
  display: flex;
  min-height: 125px;
  flex: 0 0 46%;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  border: 1px dashed color-mix(in srgb, var(--primary) 35%, var(--border));
  border-radius: 0.75rem;
  background: color-mix(in srgb, var(--primary-light) 45%, var(--surface));
  color: var(--text-secondary);
  font-size: 0.7rem;
  text-align: center;
  transition: background-color 0.5s ease, border-color 0.5s ease, color 0.5s ease;
}

.project-copy {
  display: flex;
  min-height: 0;
  flex: 1 1 54%;
  flex-direction: column;
  padding-top: 0.85rem;
}

.project-title {
  display: -webkit-box;
  overflow: hidden;
  color: var(--text-main);
  font-size: clamp(0.85rem, 1.2vw, 1.1rem);
  font-weight: 700;
  line-height: 1.4;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
}

.project-overview {
  display: -webkit-box;
  min-height: calc(1.55em * 3);
  overflow: hidden;
  margin-top: 0.4rem;
  color: var(--text-secondary);
  font-size: clamp(0.72rem, 0.9vw, 0.84rem);
  line-height: 1.55;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  line-clamp: 3;
}

.project-meta {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 0.45rem;
  margin-top: auto;
  padding-top: 0.6rem;
  color: var(--text-secondary);
  font-size: 0.68rem;
}

.meta-item {
  display: grid;
  align-content: start;
  gap: 0.25rem;
  min-width: 0;
}

.meta-item b {
  color: var(--text-secondary);
  font-size: 0.65rem;
  font-weight: 600;
}

.meta-item>span {
  overflow: hidden;
  color: var(--text-main);
  text-overflow: ellipsis;
  white-space: nowrap;
}

// 讓新舊卡片列短距離滑動並交替淡入淡出，維持縮圖尺寸。
.card-shift-enter-active,
.card-shift-leave-active {
  transition: opacity 220ms ease, transform 220ms ease;
}

.card-shift-enter-from {
  opacity: 0;
  transform: translateX(calc(var(--slide-dir, 1) * -12px));
}

.card-shift-leave-to {
  opacity: 0;
  transform: translateX(calc(var(--slide-dir, 1) * 12px));
}

.card-shift-leave-active {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.carousel--right {
  --slide-dir: 1;
}

.carousel--left {
  --slide-dir: -1;
}

.carousel-arrow {
  position: absolute;
  z-index: 5;
  top: 50%;
  display: grid;
  width: 2.8rem;
  height: 2.8rem;
  place-items: center;
  border: 1px solid var(--border);
  border-radius: 50%;
  background: var(--surface);
  box-shadow: var(--shadow);
  color: var(--primary);
  cursor: pointer;
  transform: translateY(-50%);
  transition: background-color 0.5s ease, border-color 0.5s ease, color 0.5s ease, transform 0.2s ease;

  span {
    margin-top: -4px;
    font-size: 2rem;
    line-height: 1;
  }

  &:hover {
    transform: translateY(-50%) scale(1.08);
    background: var(--primary-light);
  }

  &:focus-visible {
    outline: 2px solid var(--primary);
    outline-offset: 3px;
  }

  &--previous {
    left: -3.5rem;
  }

  &--next {
    right: -3.5rem;
  }
}

.carousel-status {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  margin-top: 1.25rem;
}

.status-dot {
  width: 9px;
  height: 9px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--border);
  cursor: pointer;
  transition: width 0.25s ease, border-radius 0.25s ease, background-color 0.25s ease, transform 0.25s ease;
}

.status-dot:hover {
  transform: scale(1.2);
}

.status-dot:focus-visible {
  outline: 2px solid var(--primary);
  outline-offset: 4px;
}

.status-dot.active {
  width: 24px;
  border-radius: 999px;
  background: var(--primary);
}

.modal-backdrop {
  // 遮罩固定覆蓋頁面，避免視窗受頁面排版影響。
  position: fixed;
  z-index: 20;
  inset: 0;
  display: grid;
  padding: 1.25rem;
  place-items: center;
  background: rgb(15 23 42 / 55%);
  backdrop-filter: blur(5px);
}

.project-modal {
  position: relative;
  display: grid;
  width: min(100%, 900px);
  max-height: min(680px, 90vh);
  grid-template-columns: 0.9fr 1.1fr;
  gap: clamp(1.25rem, 3vw, 2.5rem);
  overflow: auto;
  padding: clamp(1.25rem, 4vw, 2.5rem);
  border: 1px solid var(--border);
  border-radius: 1.25rem;
  background: var(--surface);
  box-shadow: 0 24px 80px rgb(0 0 0 / 25%);
  transition: background-color 0.5s ease, border-color 0.5s ease;
}

.modal-close {
  position: absolute;
  z-index: 1;
  top: 0.75rem;
  right: 0.75rem;
  width: 2.5rem;
  height: 2.5rem;
  border: 1px solid var(--border);
  border-radius: 50%;
  background: var(--surface);
  color: var(--text-main);
  cursor: pointer;
  font-size: 1.5rem;
}

.modal-thumbnail {
  min-height: 280px;
  align-self: stretch;
}

.modal-content {
  align-self: center;
  padding-right: 1rem;
}

.modal-content .eyebrow {
  margin-bottom: 0.65rem;
}

.modal-content h2 {
  color: var(--text-main);
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 700;
  line-height: 1.35;
}

.modal-description {
  margin-top: 1rem;
  color: var(--text-secondary);
  line-height: 1.8;
}

.modal-facts {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-top: 1.5rem;
}

.modal-facts dt {
  color: var(--text-secondary);
  font-size: 0.78rem;
}

.modal-facts dd {
  margin-top: 0.25rem;
  color: var(--text-main);
  font-size: 0.9rem;
  font-weight: 600;
}

.technology-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1.5rem;
}

.technology-list span {
  padding: 0.35rem 0.65rem;
  border: 1px solid var(--border);
  border-radius: 0.5rem;
  background: var(--surface-hover);
  color: var(--text-main);
  font-size: 0.78rem;
}

.github-link {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  width: fit-content;
  max-width: 100%;
  margin-top: 1.25rem;
  color: var(--primary);
  font-weight: 650;

  i {
    font-size: 1.15rem;
  }

  &:hover .github-url {
    text-decoration: underline;
  }

  &:focus-visible {
    outline: 2px solid var(--primary);
    outline-offset: 3px;
  }
}

.github-url {
  overflow: hidden;
  color: var(--text-secondary);
  font-size: 0.82rem;
  font-weight: 400;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

@media (max-width: 900px) {

  // 平板縮小兩側預覽欄並收窄卡片間距。
  .projects-page {
    padding-inline: 3.25rem;
  }

  .project-row {
    height: 490px;
    grid-template-columns: minmax(55px, 0.38fr) repeat(3, minmax(0, 1fr)) minmax(55px, 0.38fr);
    gap: 0.45rem;
  }

  .project-card {
    padding: 0.8rem;
  }

  .carousel-arrow--previous {
    left: -2.8rem;
  }

  .carousel-arrow--next {
    right: -2.8rem;
  }
}

@media (max-width: 600px) {

  // 手機保留五格結構，縮小側邊預覽與卡片文字。
  .projects-page {
    min-height: calc(100vh - 60px);
    padding: 2rem 2.5rem;
  }

  .projects-heading {
    margin-bottom: 1.5rem;
  }

  .projects-heading>p:last-child {
    font-size: 0.92rem;
  }

  .project-row {
    height: min(62vh, 470px);
    min-height: 400px;
    grid-template-columns: 28px repeat(3, minmax(0, 1fr)) 28px;
    gap: 0.3rem;
  }

  .project-card {
    padding: 0.55rem;
    border-radius: 0.8rem;
  }

  .project-slot--edge {
    opacity: 0.3;
    filter: blur(1.5px) saturate(0.5);
  }

  .thumbnail {
    min-height: 100px;
    flex-basis: 42%;
    font-size: 0.55rem;
  }

  .project-copy {
    padding-top: 0.55rem;
  }

  .project-title {
    font-size: 0.68rem;
  }

  .project-overview {
    min-height: calc(1.35em * 3);
    font-size: 0.58rem;
    line-height: 1.35;
  }

  .project-meta {
    gap: 0.2rem;
    padding-top: 0.35rem;
    font-size: 0.52rem;
  }

  .meta-item {
    gap: 0.15rem;
  }

  .meta-item b {
    font-size: 0.5rem;
  }

  .carousel-arrow {
    width: 2.2rem;
    height: 2.2rem;
  }

  .carousel-arrow--previous {
    left: -2.35rem;
  }

  .carousel-arrow--next {
    right: -2.35rem;
  }

  .project-modal {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }

  .modal-thumbnail {
    min-height: 180px;
  }

  .modal-content {
    padding-right: 0;
  }
}

@media (prefers-reduced-motion: reduce) {

  .card-shift-enter-active,
  .card-shift-leave-active {
    transition-duration: 1ms;
  }
}

.thumbnail,
.modal-thumbnail {
  overflow: hidden;
}

.thumbnail img,
.modal-thumbnail img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: inherit;
}

.modal-thumbnail img {
  object-fit: contain;
}

.modal-thumbnail {
  cursor: zoom-in;
}

.image-expanded {
  position: fixed;
  inset: 0;
  z-index: 30;
  display: block;
  width: 100%;
  height: 100%;
  padding: 1rem;
  border: 0;
  overflow-y: auto;
  background: rgb(15 23 42 / 85%);
  cursor: grab;
  user-select: none;
}

.image-expanded:active {
  cursor: grabbing;
}

.image-expanded img {
  display: block;
  width: 100%;
  max-width: 1400px;
  height: auto;
  margin: 0 auto;
}
</style>
