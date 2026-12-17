<script setup lang="ts">
import { useTranslation } from '@/locales'
import workImage from '@/assets/images/live.jpg'
import learningImage from '@/assets/images/angular.jpg'
import projectImage from '@/assets/images/pexels-googledeepmind-25630344.jpg'

const { t } = useTranslation()

const experienceImages: Record<string, string> = {
  commerce: workImage,
  training: learningImage,
  projects: projectImage
}
</script>

<template>
  <main class="experience-page">
    <section class="experience-section" aria-labelledby="experience-title">
      <header class="section-heading">
        <p class="eyebrow">{{ t.experience.eyebrow }}</p>
        <h1 id="experience-title">{{ t.experience.title }}</h1>
        <p class="intro">{{ t.experience.intro }}</p>
      </header>

      <div class="timeline">
        <article v-for="(item, index) in t.experience.items" :key="item.id" class="timeline-item"
          :class="`timeline-item--${item.type}`">
          <div class="timeline-marker" aria-hidden="true">
            <span>{{ String(index + 1).padStart(2, '0') }}</span>
          </div>

          <div class="experience-card">
            <div class="card-content">
            <div class="card-topline">
              <span class="category">{{ item.category }}</span>
              <time class="period">{{ item.period }}</time>
            </div>

            <h2>{{ item.title }}</h2>
            <p v-if="item.organization" class="organization">{{ item.organization }}</p>
            <p class="description">{{ item.description }}</p>

            <ul v-if="item.details.length" class="detail-list">
              <li v-for="detail in item.details" :key="detail">{{ detail }}</li>
            </ul>

            <div v-if="item.technologies.length" class="technology-list" :aria-label="t.experience.technologiesLabel">
              <span v-for="technology in item.technologies" :key="technology">{{ technology }}</span>
            </div>

            </div>
            <div class="experience-image-frame">
              <img :src="experienceImages[item.id]" :alt="item.imageAlt" class="experience-image" />
            </div>
          </div>
        </article>
      </div>

      <section class="career-goal" aria-labelledby="career-goal-title">
        <p class="eyebrow">{{ t.experience.goalEyebrow }}</p>
        <h2 id="career-goal-title">{{ t.experience.goalTitle }}</h2>
        <p>{{ t.experience.goalDescription }}</p>
        <div class="goal-roles">
          <span v-for="role in t.experience.goalRoles" :key="role">{{ role }}</span>
        </div>
      </section>
    </section>
  </main>
</template>

<style lang="scss" scoped>
.experience-page {
  min-height: 100vh;
  padding: clamp(3.5rem, 8vw, 7rem) 1.25rem;
  background:
    radial-gradient(ellipse at 12% 8%, color-mix(in srgb, var(--primary) 9%, transparent), transparent 32rem),
    var(--bg);
  transition: background-color 0.5s ease, color 0.5s ease;
}

.experience-section {
  width: min(100%, 980px);
  margin: 0 auto;
}

.section-heading {
  max-width: 680px;
  margin: 0 auto clamp(3rem, 7vw, 5rem);
  text-align: center;
}

.eyebrow {
  margin-bottom: 0.75rem;
  color: var(--primary);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

h1 {
  color: var(--text-main);
  font-size: clamp(2.25rem, 5vw, 3.5rem);
  font-weight: 750;
  letter-spacing: -0.04em;
  line-height: 1.15;
}

.intro {
  margin-top: 1rem;
  color: var(--text-secondary);
  font-size: clamp(1rem, 2vw, 1.125rem);
  line-height: 1.8;
}

.timeline {
  position: relative;
  display: grid;
  gap: 2rem;

  &::before {
    position: absolute;
    top: 1.75rem;
    bottom: 1.75rem;
    left: 1.45rem;
    width: 2px;
    background: linear-gradient(to bottom, var(--primary), color-mix(in srgb, var(--primary) 20%, var(--border)));
    content: '';
  }
}

.timeline-item {
  position: relative;
  display: grid;
  grid-template-columns: 3rem minmax(0, 1fr);
  gap: 1.25rem;
  align-items: start;
}

.timeline-marker {
  z-index: 1;
  display: grid;
  width: 3rem;
  height: 3rem;
  place-items: center;
  border: 1px solid color-mix(in srgb, var(--primary) 35%, var(--border));
  border-radius: 50%;
  background: var(--surface);
  box-shadow: 0 0 0 6px var(--bg);
  color: var(--primary);
  font-size: 0.72rem;
  font-weight: 750;
  transition: background-color 0.5s ease, border-color 0.5s ease, color 0.5s ease, box-shadow 0.5s ease;
}

.experience-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 220px;
  gap: clamp(1rem, 3vw, 2rem);
  align-items: center;
  min-width: 0;
  padding: clamp(1.25rem, 3vw, 2rem);
  border: 1px solid var(--border);
  border-radius: 1.25rem;
  background: var(--surface);
  box-shadow: var(--shadow);
  transition:
    background-color 0.5s ease,
    border-color 0.5s ease,
    color 0.5s ease,
    box-shadow 0.5s ease,
    transform 180ms ease;

  &:hover {
    transform: translateY(-3px);
    border-color: color-mix(in srgb, var(--primary) 50%, var(--border));
  }
}

.card-content {
  min-width: 0;
}

.card-topline {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.category {
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
  background: var(--primary-light);
  color: var(--primary);
  font-size: 0.75rem;
  font-weight: 700;
  transition: background-color 0.5s ease, color 0.5s ease;
}

.period {
  color: var(--text-secondary);
  font-size: 0.85rem;
  font-variant-numeric: tabular-nums;
  transition: color 0.5s ease;
}

h2 {
  color: var(--text-main);
  font-size: clamp(1.2rem, 2.5vw, 1.55rem);
  font-weight: 700;
  line-height: 1.4;
  transition: color 0.5s ease;
}

.organization {
  margin-top: 0.25rem;
  color: var(--primary);
  font-size: 0.95rem;
  font-weight: 600;
  transition: color 0.5s ease;
}

.description {
  margin-top: 0.75rem;
  color: var(--text-secondary);
  line-height: 1.8;
  transition: color 0.5s ease;
}

.detail-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.55rem 1.5rem;
  margin: 1rem 0 0;
  padding: 0;
  color: var(--text-main);
  list-style: none;
  transition: color 0.5s ease;

  li {
    position: relative;
    padding-left: 1rem;
    color: var(--text-secondary);
    font-size: 0.9rem;
    line-height: 1.6;
    transition: color 0.5s ease;

    &::before {
      position: absolute;
      top: 0.65em;
      left: 0;
      width: 0.35rem;
      height: 0.35rem;
      border-radius: 50%;
      background: var(--primary);
      content: '';
    }
  }
}

.technology-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1.25rem;

  span {
    transition: background-color 0.5s ease, border-color 0.5s ease, color 0.5s ease;
  }

  span {
    padding: 0.35rem 0.65rem;
    border: 1px solid var(--border);
    border-radius: 0.5rem;
    background: var(--surface-hover);
    color: var(--text-main);
    font-size: 0.78rem;
    font-weight: 600;
  }
}

.experience-image-frame {
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--border) 75%, transparent);
  border-radius: 0.9rem;
  background: var(--surface-hover);
  transition: background-color 0.5s ease, border-color 0.5s ease;
}

.experience-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.career-goal {
  margin: clamp(3rem, 7vw, 5rem) 0 0 4.25rem;
  padding: clamp(1.5rem, 4vw, 2.5rem);
  border: 1px solid var(--border);
  border-radius: 1.25rem;
  background: linear-gradient(135deg, var(--surface), var(--primary-light));
  box-shadow: var(--shadow);
  transition: background 0.5s ease, border-color 0.5s ease, box-shadow 0.5s ease;

  h2 {
    color: var(--text-main);
    font-size: clamp(1.4rem, 3vw, 2rem);
    font-weight: 700;
    transition: color 0.5s ease;
  }

  > p:not(.eyebrow) {
    max-width: 680px;
    margin-top: 0.75rem;
    color: var(--text-secondary);
    line-height: 1.8;
    transition: color 0.5s ease;
  }
}

.goal-roles {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 1.25rem;

  span {
    transition: background-color 0.5s ease, border-color 0.5s ease, color 0.5s ease;
  }

  span {
    padding: 0.5rem 0.8rem;
    border: 1px solid color-mix(in srgb, var(--primary) 25%, var(--border));
    border-radius: 999px;
    background: var(--surface);
    color: var(--primary);
    font-size: 0.85rem;
    font-weight: 650;
  }
}

@media (max-width: 600px) {
  .experience-page {
    padding-inline: 1rem;
  }

  .timeline {
    gap: 1.25rem;

    &::before {
      left: 1.1rem;
    }
  }

  .timeline-item {
    grid-template-columns: 2.25rem minmax(0, 1fr);
    gap: 0.75rem;
  }

  .timeline-marker {
    width: 2.25rem;
    height: 2.25rem;
    font-size: 0.65rem;
  }

  .detail-list {
    grid-template-columns: 1fr;
  }

  .experience-card {
    grid-template-columns: 1fr;
  }

  .experience-image-frame {
    max-height: 220px;
  }

  .career-goal {
    margin-left: 3rem;
  }
}
</style>
