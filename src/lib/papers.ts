import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Paper = CollectionEntry<'papers'>;

/** 某語言的所有論文筆記（新到舊） */
export async function getPapers(lang: Lang): Promise<Paper[]> {
  const items = await getCollection(
    'papers',
    ({ id, data }) => id.startsWith(`${lang}/`) && !data.draft,
  );
  return items.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** 已完成、可以點進去的筆記 */
export async function getReadyPapers(lang: Lang): Promise<Paper[]> {
  return (await getPapers(lang)).filter((p) => p.data.ready);
}

export function paperSlug(paper: Paper): string {
  return paper.id.slice(paper.id.indexOf('/') + 1);
}
