import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Topic = CollectionEntry<'cheatsheet'>;

/** 所有指令主題，依 order 排序 */
export async function getTopics(): Promise<Topic[]> {
  return (await getCollection('cheatsheet')).sort(
    (a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id),
  );
}

/** 字串或 { 'zh-tw', en } 物件 → 目前語言的文字 */
export function tr(value: string | Record<Lang, string>, lang: Lang): string {
  return typeof value === 'string' ? value : value[lang];
}

/** 段落標題 → 網址錨點，例如 '.tar.gz' → 'tar-gz' */
export function anchor(title: string): string {
  return (
    title
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, '-')
      .replace(/^-|-$/g, '') || 'section'
  );
}

export function countCommands(topic: Topic): number {
  return topic.data.sections.reduce((n, s) => n + s.commands.length, 0);
}
