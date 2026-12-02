import { getCollection } from 'astro:content';
import type { Locale } from '@i18n/config';
import { localizedRoutes } from '@i18n/routes';
import { getWorkshopPath } from '@i18n/workshops';

export function blogPostPath(lang: Locale, slug: string): string {
  return `${localizedRoutes.blog[lang]}${slug}/`;
}

/**
 * URLs of every published translation of a blog post or workshop, found by `translationKey`.
 * Used for hreflang links and for the language switcher.
 */
export async function getTranslationPaths(
  collection: 'blog' | 'workshops',
  translationKey: string | undefined,
): Promise<Partial<Record<Locale, string>>> {
  if (!translationKey) {
    return {};
  }

  const entries = await getCollection(
    collection,
    ({ data }) => data.translationKey === translationKey && !data.draft,
  );
  const toPath = collection === 'blog' ? blogPostPath : getWorkshopPath;

  return Object.fromEntries(
    entries.map(({ data }) => [data.lang, toPath(data.lang as Locale, data.slug)]),
  );
}
