import { withBase } from '@i18n/routes';

/** Absolute URL of a site path (base path included). */
export function absoluteUrl(path: string, site: URL | undefined): string {
  return new URL(withBase(path), site).toString();
}

/** Stable @id of the business, so every page's JSON-LD points to the same entity. */
export function organizationId(site: URL | undefined): string {
  return `${absoluteUrl('/', site)}#organization`;
}

/** Stable @id of the artist (WaterLili), described in the About section of the home page. */
export function artistId(site: URL | undefined): string {
  return `${absoluteUrl('/', site)}#artist`;
}

/** Short reference to the artist, for author / performer / creator fields. */
export function artistRef(site: URL | undefined) {
  return { '@type': 'Person', '@id': artistId(site), name: 'WaterLili', url: `${absoluteUrl('/', site)}#about` };
}

export function websiteId(site: URL | undefined): string {
  return `${absoluteUrl('/', site)}#website`;
}

/** BreadcrumbList from [name, path] pairs, home first. */
export function breadcrumbSchema(items: [name: string, path: string][], site: URL | undefined) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: absoluteUrl(path, site),
    })),
  };
}
