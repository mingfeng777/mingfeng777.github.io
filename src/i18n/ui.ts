export const languages = {
  'zh-tw': '中文',
  en: 'EN',
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'zh-tw';

export const ui = {
  'zh-tw': {
    'site.name': 'Mingfeng',
    'site.description': 'Mingfeng 的作品集：網頁、AI、物聯網與各種技術專案。',
    'nav.home': '首頁',
    'nav.projects': '作品',
    'nav.papers': '論文筆記',
    'nav.cheatsheet': '指令速查',
    'nav.about': '關於我',
    'home.kicker': '// 開發者・創作者',
    'home.greeting': '你好，我是鍾名峰',
    'home.tagline': '我喜歡把想法做成能用的東西：從網頁、AI 應用到硬體裝置。這裡收錄了我做過的技術專案。',
    'home.cta.projects': '看作品',
    'home.cta.contact': '聯絡我',
    'home.cta.papers': 'AI 論文筆記',
    'papers.title': 'AI 論文筆記',
    'papers.intro': '我讀過的 AI 論文，用自己的話整理重點與想法。',
    'papers.back': '← 回到論文筆記',
    'papers.read': '閱讀原文',
    'papers.notedOn': '筆記日期',
    'home.cta.cheatsheet': '指令速查',
    'cheatsheet.title': '指令速查',
    'cheatsheet.intro': '我常用的指令整理，依主題分類。',
    'cheatsheet.count': '個指令',
    'cheatsheet.back': '← 回到指令速查',
    'cheatsheet.contents': '目錄',
    'cheatsheet.package': '套件名稱',
    'cheatsheet.copy': '複製',
    'cheatsheet.copied': '已複製',
    'home.featured': '精選作品',
    'home.viewAll': '查看全部作品 →',
    'projects.title': '作品',
    'projects.intro': '我做過的專案，涵蓋不同領域。點選類別可以篩選。',
    'projects.all': '全部',
    'project.back': '← 回到作品列表',
    'project.github': '原始碼',
    'project.demo': '線上展示',
    'project.date': '日期',
    'project.category': '類別',
    'project.tech': '技術',
    'project.comingSoon': '準備中',
    'about.title': '關於我',
    'footer.built': '以 Astro 建置',
    'theme.toggle': '切換深淺色',
    'lang.switch': 'Switch to English',
    'category.web': '網頁',
    'category.ai': 'AI',
    'category.iot': '物聯網',
    'category.tools': '工具',
    'category.data': '資料',
    'category.mobile': '行動應用',
  },
  en: {
    'site.name': 'Mingfeng',
    'site.description': "Mingfeng's portfolio: web, AI, IoT and other tech projects.",
    'nav.home': 'Home',
    'nav.projects': 'Projects',
    'nav.papers': 'Papers',
    'nav.cheatsheet': 'Cheatsheet',
    'nav.about': 'About',
    'home.kicker': '// developer · maker',
    'home.greeting': "Hi, I'm Mingfeng",
    'home.tagline': 'I like turning ideas into things that work — from web apps and AI tools to hardware devices. Here are some of the tech projects I have built.',
    'home.cta.projects': 'View projects',
    'home.cta.contact': 'Contact me',
    'home.cta.papers': 'AI Paper Notes',
    'papers.title': 'AI Paper Notes',
    'papers.intro': 'AI papers I have read, with key ideas and thoughts in my own words.',
    'papers.back': '← Back to paper notes',
    'papers.read': 'Read the paper',
    'papers.notedOn': 'Noted on',
    'home.cta.cheatsheet': 'Cheatsheet',
    'cheatsheet.title': 'Cheatsheet',
    'cheatsheet.intro': 'Commands I use often, organized by topic.',
    'cheatsheet.count': 'commands',
    'cheatsheet.back': '← Back to cheatsheet',
    'cheatsheet.contents': 'Contents',
    'cheatsheet.package': 'Package',
    'cheatsheet.copy': 'Copy',
    'cheatsheet.copied': 'Copied',
    'home.featured': 'Featured projects',
    'home.viewAll': 'View all projects →',
    'projects.title': 'Projects',
    'projects.intro': 'Things I have built across different fields. Pick a category to filter.',
    'projects.all': 'All',
    'project.back': '← Back to projects',
    'project.github': 'Source',
    'project.demo': 'Live demo',
    'project.date': 'Date',
    'project.category': 'Category',
    'project.tech': 'Tech',
    'project.comingSoon': 'Coming soon',
    'about.title': 'About',
    'footer.built': 'Built with Astro',
    'theme.toggle': 'Toggle theme',
    'lang.switch': '切換成中文',
    'category.web': 'Web',
    'category.ai': 'AI',
    'category.iot': 'IoT',
    'category.tools': 'Tools',
    'category.data': 'Data',
    'category.mobile': 'Mobile',
  },
} as const;

export type UiKey = keyof (typeof ui)['zh-tw'];

export function useTranslations(lang: Lang) {
  return (key: UiKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

/** 取得某語言下的路徑，例如 localizePath('en', '/about') → '/en/about' */
export function localizePath(lang: Lang, path: string): string {
  const p = path.startsWith('/') ? path : `/${path}`;
  return lang === defaultLang ? p : `/${lang}${p}`;
}

/** 從網址判斷目前語言 */
export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  return first in languages ? (first as Lang) : defaultLang;
}

/** 去掉語言前綴，得到「語言無關」的路徑 */
export function stripLang(pathname: string): string {
  const [, first, ...rest] = pathname.split('/');
  if (first in languages && first !== defaultLang) return `/${rest.join('/')}`;
  return pathname;
}

export function formatDate(date: Date, lang: Lang): string {
  return date.toLocaleDateString(lang === 'en' ? 'en-US' : 'zh-TW', {
    year: 'numeric',
    month: lang === 'en' ? 'short' : 'long',
  });
}
