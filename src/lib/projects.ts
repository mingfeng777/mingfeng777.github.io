import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Project = CollectionEntry<'projects'>;

/** 取得某語言的所有作品（新到舊） */
export async function getProjects(lang: Lang): Promise<Project[]> {
  const items = await getCollection(
    'projects',
    ({ id, data }) => id.startsWith(`${lang}/`) && !data.draft,
  );
  return items.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** 'zh-tw/smart-home' → 'smart-home' */
export function projectSlug(project: Project): string {
  return project.id.slice(project.id.indexOf('/') + 1);
}

/** 已完成、可以點進詳細頁的作品 */
export async function getReadyProjects(lang: Lang): Promise<Project[]> {
  return (await getProjects(lang)).filter((p) => p.data.ready);
}
