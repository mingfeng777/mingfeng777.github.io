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

export const collections = { projects, papers };
