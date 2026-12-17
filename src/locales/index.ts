
import { computed } from 'vue'
import { useSiteSettings } from '@/assets/composables/useSiteSettings.ts'

// 繁體中文
const zhTW = {
  nav: {
    home: '首頁',
    projects: '作品集',
    experience:'個人經歷',
    resume: '關於我',
    contact: '聯絡我'
  },

  home: {
    subtitle: '嗨，我是',
    name: '張庭瀚',
    slogan: '這裡是我的個人網站',
    description: '我是一名正在持續精進技術的開發者，專注於全端與 AI 應用開發。',
    projectButton: '查看我的作品'
  },

  experience: {
    eyebrow: 'CAREER JOURNEY',
    title: '我的經歷',
    intro: '從電商與直播營運出發，累積全端開發技能，並透過專案實作探索 AI 應用。',
    technologiesLabel: '相關技術',
    goalEyebrow: 'NEXT CHAPTER',
    goalTitle: '對未來工作的期許',
    goalDescription: '期望投入全端軟體開發與 AI 應用相關工作，持續累積產品開發經驗，並以過往營運與溝通協作經驗，打造實用且貼近使用者需求的產品。',
    goalRoles: ['全端工程師', '前端工程師', 'AI 應用開發工程師'],
    items: [
      {
        id: 'commerce',
        type: 'work',
        category: '工作經歷',
        period: '2024/09 – 2026/06',
        title: '直播銷售業務（兼任儲備主管）',
        imageAlt: '直播銷售工作情境',
        organization: '新鵬物聯網有限公司（瘋狂賣客）',
        description: '負責直播銷售與商品推廣，並參與電商平台營運及團隊協作。',
        details: ['商品介紹、銷售互動與顧客需求應對', '廠商聯繫、跨部門協調、人員管理與工作安排', '蝦皮、MOMO 商品上下架及後台維護', '客服回覆、短影音企劃與拍攝'],
        technologies: []
      },
      {
        id: 'training',
        type: 'learning',
        category: '技術學習',
        period: '2026/07 – 2026/12',
        title: '產業新尖兵｜AI 賦能：Java & Angular 全端整合開發實戰養成班',
        imageAlt: 'Angular 全端開發學習情境',
        organization: '',
        description: '透過系統化訓練累積全端開發基礎，並持續自學 Vue，打造個人全端網站。',
        details: ['前後端整合與資料庫設計', '目前持續學習 Vue 並實作個人網站'],
        technologies: ['Java', 'TypeScript', 'Angular', 'Spring Boot', 'MySQL', 'Vue']
      },
      {
        id: 'projects',
        type: 'project',
        category: '專案實作',
        period: '2026/07 – 至今',
        title: '從實作中累積開發經驗',
        imageAlt: 'AI 輔助專案開發情境',
        organization: '',
        description: '以實際需求練習產品規劃與開發，並運用 AI 輔助程式撰寫及除錯。',
        details: ['直播與團購商品組合定價決策系統', '問卷小站', 'Vue 3 個人作品集', 'AI 輔助程式開發與除錯'],
        technologies: ['Vue 3', 'TypeScript', 'AI']
      }
    ]
  },

  footer: {
    slogan: '持續學習，持續創造。',
    language: '網站語言',
    copyright: '版權所有'
  }
}

// English
const en = {
  nav: {
    home: 'Home',
    projects: 'Projects',
    experience:'Experience',
    resume: 'Resume',
    contact: 'Contact'
  },

  home: {
    subtitle: "Hi, I'am",
    name: 'Ting-Han Chang',
    slogan: 'Welcome to my portfolio',
    description: 'I am a developer continuously improving my skills, focusing on full-stack and AI application development.',
    projectButton: 'View My Projects'
  },

  experience: {
    eyebrow: 'CAREER JOURNEY',
    title: 'Experience',
    intro: 'Starting in e-commerce and livestream operations, I have built full-stack skills through hands-on projects and continue exploring AI applications.',
    technologiesLabel: 'Technologies',
    goalEyebrow: 'NEXT CHAPTER',
    goalTitle: 'Career Aspirations',
    goalDescription: 'I hope to contribute to full-stack software development and AI applications, grow through product development, and combine my operations and communication experience to build useful products that meet user needs.',
    goalRoles: ['Full-Stack Engineer', 'Frontend Engineer', 'AI Application Developer'],
    items: [
      {
        id: 'commerce',
        type: 'work',
        category: 'Work',
        period: 'Sep 2024 – Jun 2026',
        title: 'Livestream Sales Associate (Management Trainee)',
        imageAlt: 'Livestream sales work',
        organization: 'New Peng IoT Co., Ltd. (Crazy Market)',
        description: 'Handled livestream sales and product promotion while supporting e-commerce operations and team coordination.',
        details: ['Product presentation, sales engagement, and customer needs', 'Vendor communication, cross-team coordination, staff management, and scheduling', 'Shopee and MOMO listings and store backend maintenance', 'Customer support and short-form video planning and filming'],
        technologies: []
      },
      {
        id: 'training',
        type: 'learning',
        category: 'Learning',
        period: 'Jul 2026 – Dec 2026',
        title: 'Industry Talent Development Program | AI-Enabled Java & Angular Full-Stack Development',
        imageAlt: 'Angular full-stack development training',
        organization: '',
        description: 'Built a foundation in full-stack development through structured training while independently learning Vue and building a personal full-stack website.',
        details: ['Frontend and backend integration and database design', 'Currently learning Vue and developing a personal website'],
        technologies: ['Java', 'TypeScript', 'Angular', 'Spring Boot', 'MySQL', 'Vue']
      },
      {
        id: 'projects',
        type: 'project',
        category: 'Projects',
        period: 'Jul 2026 – Present',
        title: 'Building Through Projects',
        imageAlt: 'AI-assisted project development',
        organization: '',
        description: 'Practicing product planning and development through real project needs, with AI assistance for coding and debugging.',
        details: ['Livestream and group-buying product bundle pricing decision system', 'Survey mini-site', 'Vue 3 personal portfolio', 'AI-assisted development and debugging'],
        technologies: ['Vue 3', 'TypeScript', 'AI']
      }
    ]
  },

  footer: {
    slogan: 'Keep learning. Keep creating.',
    language: 'Language',
    copyright: 'All rights reserved'
  }
}

// 全站共用翻譯功能
export function useTranslation() {
  const { language } = useSiteSettings()

  // 根據目前語言，自動取得對應翻譯
  const t = computed(() => {
    return language.value === 'zh-TW' ? zhTW : en
  })

  return { t }
}
