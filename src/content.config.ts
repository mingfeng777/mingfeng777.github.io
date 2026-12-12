import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 每個作品是一個 Markdown 檔：
//   src/content/projects/zh-tw/<slug>.md  （中文）
//   src/content/projects/en/<slug>.md     （英文，檔名要和中文相同）
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      category: z.enum(['web', 'ai', 'iot', 'tools', 'data', 'mobile']),
      tags: z.array(z.string()).default([]),
      cover: image().optional(), // 封面圖，例如 ./images/xxx.png
      github: z.url().optional(),
      demo: z.url().optional(),
      featured: z.boolean().default(false), // 是否顯示在首頁
      ready: z.boolean().default(false), // true = 可以點進詳細頁；false = 顯示「準備中」
      draft: z.boolean().default(false), // true = 不發佈
    }),
});

// AI 論文筆記：src/content/papers/zh-tw/<slug>.md 與 en/<slug>.md
const papers = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/papers' }),
  schema: z.object({
    title: z.string(), // 論文標題（通常保留英文原名）
    authors: z.string(),
    year: z.number(),
    venue: z.string().optional(), // 發表的會議或期刊，例如 NeurIPS
    paperUrl: z.url().optional(), // 論文連結（arXiv 等）
    summary: z.string(), // 一兩句話的重點
    date: z.coerce.date(), // 寫筆記的日期
    tags: z.array(z.string()).default([]),
    ready: z.boolean().default(false), // true = 可以點進筆記頁
    draft: z.boolean().default(false),
  }),
});

// 指令速查：每個 src/content/cheatsheet/<主題>.yaml 是一個獨立頁面 /cheatsheet/<主題>/
// 頁面最上面列出所有段落（例如各種壓縮格式），每段再列出「用途：指令」
const localized = z.object({ 'zh-tw': z.string(), en: z.string() });
const cheatsheet = defineCollection({
  loader: glob({ pattern: '**/*.{yaml,yml}', base: './src/content/cheatsheet' }),
  schema: z.object({
    title: localized,
    description: localized.optional(), // 顯示在目錄卡片與頁面開頭
    order: z.number().default(99), // 數字越小排越前面
    sections: z.array(
      z.object({
        title: z.union([z.string(), localized]), // 例如 .tar.gz，或中英文不同的標題
        package: z.string().optional(), // 需要的套件名稱
        note: localized.optional(), // 段落補充說明
        commands: z.array(
          z.object({
            label: localized, // 用途，例如「壓縮」「解壓縮」
            cmd: z.string(),
            note: localized.optional(),
          }),
        ),
      }),
    ),
  }),
});

export const collections = { projects, papers, cheatsheet };
