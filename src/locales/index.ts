import { computed } from 'vue'
import { useSiteSettings } from '@/assets/composables/useSiteSettings.ts'

// 繁體中文
const zhTW = {
  nav: {
    home: '首頁',
    projects: '作品集',
    experience: '個人經歷',
    resume: '關於我',
    contact: '聯絡我',
  },

  home: {
    subtitle: '嗨，我是',
    name: '張庭瀚',
    slogan: '這裡是我的個人網站',
    description: '我是一名正在持續精進技術的開發者，專注於全端與 AI 應用開發。',
    projectButton: '查看我的作品',
  },

  // 關於我
  // 聯絡彈窗
  contact: {
    title: '聯絡我',
    email: '電子郵件',
    copy: '複製',
    copied: '已複製',
    copyFailed: '複製失敗，請手動複製',
    hours: '聯絡時間',
    hoursValue: '週一至週五 10:00–20:00（台北時間）',
    close: '關閉',
  },

  about: {
    title: '你好，我是張庭瀚',
    intro: '從電商營運跨足軟體開發，持續探索技術與實務應用。',
    photoAlt: '張庭瀚的個人照片',
    storyTitle: '個人自傳',
    stories: [
      {
        title: '個人背景',
        description:
          '嗨！我是張庭瀚，來自高雄，畢業於正修科技大學資訊工程系。我是一個重視效率、喜歡研究事物並樂於學習的人，對於陌生的事物總是抱持著好奇心與熱忱，喜歡從接觸、學習到實際運用，並從中獲得成就感。過去半工半讀及軍職相關的經歷，也培養了我獨立處理事情的能力與抗壓性，讓我在面對問題時，能夠保持冷靜並積極尋找解決方法。',
      },
      {
        title: '工作經歷',
        description:
          '過去在直播公司的工作經歷，讓我接觸到許多不同領域的事物。無論是站在鏡頭前，面對數千名觀眾進行直播銷售，或是與不同部門協調合作所需要的溝通能力與待人處事，都成為我職涯中相當重要的養分。其中，讓我印象最深刻的是一次直播銷售事件。當時因為廠商作業疏失，導致有問題的商品售出，後續甚至引起媒體報導。透過這次事件，我深刻體會到不同部門各自肩負的責任，以及團隊合作的重要性，也了解到管理者不只是對自己的部門負責，更需要考量其他部門的需求與整體運作。唯有團隊中的每個人都能共同成長，整個組織才能持續進步。',
      },
      {
        title: '職涯轉換',
        description:
          '大學時期，我曾加入 ROTC 軍官儲備訓練團，並接受了一年的相關訓練。然而，在實際接觸軍旅生活後，我逐漸意識到這並不是自己真正想走的方向，因此決定離開，選擇投入更感興趣的資訊工程領域。畢業後，我參加了 2026 年第一梯次的產業新尖兵計畫，系統性地學習網頁全端開發技術，從前端網頁組成、後端程式設計到資料庫架構與系統整合，並運用 Angular、Java 及 MySQL 等技術，完成畢業專題《直播銷售分析系統》。課程結束後，我也持續透過 AI 輔助工具及網路資源自主學習，使用 Vue 開發個人履歷網站，從技術研究、程式撰寫到功能實作，持續累積實際開發經驗。未來希望能接觸更多不同技術，累積實務開發經驗，逐步成為自己期望成為的工程師。',
      },
    ],
    techTitle: '技術能力',
    categories: ['前端開發', '後端開發', '資料庫', '程式語言'],
    personalityTitle: '個人特質',
    traits: [
      {
        title: '問題解決與流程優化',
        description: '善於分析問題根源，思考改善方式，提升工作流程與執行效率。',
      },
      {
        title: '持續學習',
        description: '願意接觸新技術，並透過實際專案累積經驗。',
      },
      {
        title: '溝通合作',
        description: '重視團隊溝通與協調，能與不同角色合作，共同完成目標。',
      },
    ],
  },

  experience: {
    eyebrow: 'CAREER JOURNEY',
    title: '我的經歷',
    intro: '從電商與直播營運出發，累積全端開發技能，並透過專案實作探索 AI 應用。',
    technologiesLabel: '相關技術',
    goalEyebrow: 'NEXT CHAPTER',
    goalTitle: '對未來工作的期許',
    goalDescription:
      '期望投入全端軟體開發與 AI 應用相關工作，持續累積產品開發經驗，並以過往營運與溝通協作經驗，打造實用且貼近使用者需求的產品。',
    goalRoles: ['全端工程師', 'AI 應用開發工程師', '專案經理'],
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
        details: [
          '商品介紹、銷售互動與顧客需求應對',
          '廠商聯繫、跨部門協調、人員管理與工作安排',
          '蝦皮、MOMO 商品上下架及後台維護',
          '客服回覆、短影音企劃與拍攝',
        ],
        technologies: [],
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
        technologies: ['Java', 'TypeScript', 'Angular', 'Spring Boot', 'MySQL', 'Vue'],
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
        details: [
          '直播與團購商品組合定價決策系統',
          '問卷小站',
          'Vue 3 個人作品集',
          'AI 輔助程式開發與除錯',
        ],
        technologies: ['Vue 3', 'TypeScript', 'AI'],
      },
    ],
  },

  // 作品集頁面使用的繁體中文文案與模擬資料
  projects: {
    eyebrow: 'SELECTED WORK',
    title: '作品集',
    intro: '探索我在全端開發、產品設計與 AI 應用上的練習與成果。',
    previous: '上一個作品',
    next: '下一個作品',
    openDetails: '查看作品詳細資訊',
    position: '第',
    of: '件，共',
    item: '件',
    interfaceLabel: '介面',
    dateLabel: '開發日期',
    detailTitle: '作品介紹',
    githubLabel: 'Github',
    close: '關閉',
    imagePlaceholder: '作品縮圖預留位置',
    interfaceWeb: '網頁應用程式',
    // 每筆作品集中管理卡片摘要、詳細介紹、工具與 GitHub 網址
    items: [
      {
        id: 'bundle-pricing',
        title: '直播團購組合定價系統',
        overview: '協助直播營運者評估商品組合與定價策略，提升選品及促銷決策效率。',
        interface: 'Angular',
        date: '2026/07',
        githubUrl: 'https://github.com/example/live-group-pricing',
        description:
          '模擬整合商品資料、組合方案與價格分析的決策工具，讓營運者能快速比較不同方案並掌握促銷規劃。',
        technologies: ['Vue 3', 'TypeScript', 'Spring Boot', 'MySQL'],
      },
      {
        id: 'survey',
        title: '問卷小站',
        overview: '提供簡潔的問卷建立與填答流程，練習前後端資料整合。',
        interface: 'Angular',
        date: '2026/08',
        githubUrl: 'https://github.com/redteak/Questionnaire',
        description:
          '模擬問卷平台，包含問卷呈現、填答體驗與資料管理等功能，並兼顧桌面和窄螢幕瀏覽。',
        technologies: ['Angular', 'TypeScript', 'Java', 'MySQL'],
      },
      {
        id: 'portfolio',
        title: 'Vue 3 個人作品集',
        overview: '以個人網站呈現經歷、作品與技能，支援中英文及亮暗主題。',
        interface: 'Vue 3',
        date: '2026/12',
        githubUrl: 'https://github.com/example/vue-portfolio',
        description:
          '使用 Vue 3 與 TypeScript 建置的個人網站，包含可擴充的作品展示、經歷時間軸與共用的語言和主題設定。',
        technologies: ['Vue 3', 'TypeScript', 'SCSS', 'Vite'],
      },
      {
        id: 'ai-workflow',
        title: 'AI 輔助開發實驗',
        overview: '將生成式 AI 融入程式撰寫、問題分析與除錯流程。',
        interface: '開發工作流程',
        date: '2026/12',
        githubUrl: 'https://github.com/example/ai-dev-workflow',
        description:
          '整理 AI 協作開發的實作流程，透過明確需求描述、分步驗證與程式碼檢視，協助加快學習和除錯。',
        technologies: ['AI', 'TypeScript', 'Vue 3'],
      },
    ],
  },

  footer: {
    slogan: '持續學習，持續創造。',
    language: '網站語言',
    copyright: '版權所有',
  },
}

// English
const en = {
  nav: {
    home: 'Home',
    projects: 'Projects',
    experience: 'Experience',
    resume: 'Resume',
    contact: 'Contact',
  },

  home: {
    subtitle: "Hi, I'am",
    name: 'Ting-Han Chang',
    slogan: 'Welcome to my portfolio',
    description:
      'I am a developer continuously improving my skills, focusing on full-stack and AI application development.',
    projectButton: 'View My Projects',
  },

  // About
  // Contact dialog
  contact: {
    title: 'Contact me',
    email: 'Email',
    copy: 'Copy',
    copied: 'Copied',
    copyFailed: 'Copy failed. Please copy manually.',
    hours: 'Contact hours',
    hoursValue: 'Monday–Friday 10:00–20:00 (Taipei time)',
    close: 'Close',
  },

  about: {
    title: 'Hello, I’m Ting-Han Chang',
    intro:
      'I moved from e-commerce operations into software development and continue to explore technology through practical applications.',
    photoAlt: 'Portrait of Ting-Han Chang',
    storyTitle: 'My Story',
    stories: [
      {
        title: 'Personal Background',
        description:
          'Hi! I’m Zhang Ting-Han, from Kaohsiung, Taiwan. I graduated from the Department of Computer Science and Information Engineering at Cheng Shiu University. I am someone who values efficiency, enjoys exploring new things, and is always eager to learn. I approach unfamiliar subjects with curiosity and enthusiasm, finding a sense of achievement in learning new skills and putting them into practice. My experiences working while studying, as well as my military training, have helped me develop independence, resilience, and the ability to stay calm and solve problems efficiently.',
      },
      {
        title: 'Work Experience',
        description:
          'My previous experience working in a livestreaming company exposed me to many different aspects of business operations. Whether it was presenting products in front of thousands of viewers or coordinating with different departments, these experiences helped me develop communication, teamwork, and interpersonal skills. One particularly memorable experience involved a product being sold due to a supplier’s mistake, which eventually attracted media attention. Although I was not the person publicly addressing the issue, witnessing the situation from behind the scenes gave me a deeper understanding of the responsibilities each department carries and the importance of teamwork. It also taught me that leadership is not simply about managing one’s own department, but also about understanding and supporting the needs of the entire organization. I believe that when everyone grows together, the whole team can move forward.',
      },
      {
        title: 'Career Transition',
        description:
          'During university, I joined the Reserve Officers’ Training Corps (ROTC) and completed one year of training. However, after experiencing military life, I realized that it was not the career path I wanted to pursue. I made the decision to leave and focus on the field I was genuinely interested in: computer science. After graduation, I joined the first 2026 cohort of the Industry New Talent Program, where I systematically learned full-stack web development. I gained knowledge of frontend development, backend programming, database architecture, and system integration. Using Angular, Java, and MySQL, I developed my graduation project, the Livestream Sales Analysis System. After completing the program, I continued learning independently through AI-assisted tools and online resources. I also used Vue to develop this personal portfolio website, gaining hands-on experience in researching technologies, writing code, and implementing features. Looking ahead, I hope to continue exploring new technologies, strengthening my development skills, and growing into the software engineer I have always aspired to become.',
      },
    ],
    techTitle: 'Technologies',
    categories: [
      'Frontend Development',
      'Backend Development',
      'Database',
      'Programming Languages',
    ],
    personalityTitle: 'Personality',
    traits: [
      {
        title: 'Problem Solving & Process Optimization',
        description:
          'Skilled at identifying the root causes of problems and finding ways to improve workflows and efficiency.',
      },
      {
        title: 'Continuous Learning',
        description:
          'Willing to explore new technologies and gain experience through hands-on projects.',
      },
      {
        title: 'Communication & Collaboration',
        description:
          'Value clear communication and teamwork, working effectively with others to achieve shared goals.',
      },
    ],
  },

  experience: {
    eyebrow: 'CAREER JOURNEY',
    title: 'Experience',
    intro:
      'Starting in e-commerce and livestream operations, I have built full-stack skills through hands-on projects and continue exploring AI applications.',
    technologiesLabel: 'Technologies',
    goalEyebrow: 'NEXT CHAPTER',
    goalTitle: 'Career Aspirations',
    goalDescription:
      'I hope to contribute to full-stack software development and AI applications, grow through product development, and combine my operations and communication experience to build useful products that meet user needs.',
    goalRoles: ['Full-Stack Engineer', 'AI Application Developer', 'Project Manager'],
    items: [
      {
        id: 'commerce',
        type: 'work',
        category: 'Work',
        period: 'Sep 2024 – Jun 2026',
        title: 'Livestream Sales Associate (Management Trainee)',
        imageAlt: 'Livestream sales work',
        organization: 'New Peng IoT Co., Ltd. (Crazy Market)',
        description:
          'Handled livestream sales and product promotion while supporting e-commerce operations and team coordination.',
        details: [
          'Product presentation, sales engagement, and customer needs',
          'Vendor communication, cross-team coordination, staff management, and scheduling',
          'Shopee and MOMO listings and store backend maintenance',
          'Customer support and short-form video planning and filming',
        ],
        technologies: [],
      },
      {
        id: 'training',
        type: 'learning',
        category: 'Learning',
        period: 'Jul 2026 – Dec 2026',
        title:
          'Industry Talent Development Program | AI-Enabled Java & Angular Full-Stack Development',
        imageAlt: 'Angular full-stack development training',
        organization: '',
        description:
          'Built a foundation in full-stack development through structured training while independently learning Vue and building a personal full-stack website.',
        details: [
          'Frontend and backend integration and database design',
          'Currently learning Vue and developing a personal website',
        ],
        technologies: ['Java', 'TypeScript', 'Angular', 'Spring Boot', 'MySQL', 'Vue'],
      },
      {
        id: 'projects',
        type: 'project',
        category: 'Projects',
        period: 'Jul 2026 – Present',
        title: 'Building Through Projects',
        imageAlt: 'AI-assisted project development',
        organization: '',
        description:
          'Practicing product planning and development through real project needs, with AI assistance for coding and debugging.',
        details: [
          'Livestream and group-buying product bundle pricing decision system',
          'Survey mini-site',
          'Vue 3 personal portfolio',
          'AI-assisted development and debugging',
        ],
        technologies: ['Vue 3', 'TypeScript', 'AI'],
      },
    ],
  },

  // English labels and sample data for the projects page
  projects: {
    eyebrow: 'SELECTED WORK',
    title: 'Projects',
    intro: 'A selection of my work in full-stack development, product design, and AI applications.',
    previous: 'Previous project',
    next: 'Next project',
    openDetails: 'View project details',
    position: 'Project',
    of: 'of',
    item: '',
    interfaceLabel: 'Interface',
    dateLabel: 'Development date',
    detailTitle: 'About this project',
    githubLabel: 'Github',
    close: 'Close',
    imagePlaceholder: 'Project thumbnail placeholder',
    interfaceWeb: 'Web application',
    // Keep each project's card copy and detail view data together
    items: [
      {
        id: 'bundle-pricing',
        title: 'Livestream Group-Buy Pricing Tool',
        overview:
          'Helps livestream operators evaluate product bundles and pricing strategies for promotions.',
        interface: 'Angular',
        date: 'Jul 2026',
        githubUrl: 'https://github.com/example/live-group-pricing',
        description:
          'A concept decision tool combining product data, bundle options, and price analysis so operators can compare plans and prepare promotions efficiently.',
        technologies: ['Vue 3', 'TypeScript', 'Spring Boot', 'MySQL'],
      },
      {
        id: 'survey',
        title: 'Survey Mini-Site',
        overview:
          'A simple survey creation and response flow for practicing full-stack data integration.',
        interface: 'Angular',
        date: 'Aug 2026',
        githubUrl: 'https://github.com/redteak/Questionnaire',
        description:
          'A concept survey platform covering survey presentation, response experience, and data management for desktop and mobile screens.',
        technologies: ['Angular', 'TypeScript', 'Java', 'MySQL'],
      },
      {
        id: 'portfolio',
        title: 'Vue 3 Portfolio',
        overview:
          'A personal website for experience, projects, and skills with bilingual and theme support.',
        interface: 'Vue 3',
        date: 'Dec 2026',
        githubUrl: 'https://github.com/example/vue-portfolio',
        description:
          'A personal website built with Vue 3 and TypeScript, featuring expandable project entries, an experience timeline, and shared language and theme settings.',
        technologies: ['Vue 3', 'TypeScript', 'SCSS', 'Vite'],
      },
      {
        id: 'ai-workflow',
        title: 'AI-Assisted Development Experiments',
        overview: 'Exploring generative AI for coding, problem analysis, and debugging.',
        interface: 'Development workflow',
        date: 'Dec 2026',
        githubUrl: 'https://github.com/example/ai-dev-workflow',
        description:
          'A practical workflow for AI-assisted development using clear requirements, incremental validation, and code review to support learning and debugging.',
        technologies: ['AI', 'TypeScript', 'Vue 3'],
      },
    ],
  },

  footer: {
    slogan: 'Keep learning. Keep creating.',
    language: 'Language',
    copyright: 'All rights reserved',
  },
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
