import { getCollection } from 'astro:content';
import { business } from '@config/business';
import { contactLinks } from '@config/contact';
import { locationInfo } from '@config/locations';
import { printFormats, type PrintFormatId } from '@config/print-formats';
import { languageNames, locales, type Locale } from '@i18n/config';
import { artworkPath, localizedRoutes } from '@i18n/routes';
import { getWorkshopPath } from '@i18n/workshops';
import { atHomeDetails, siteName, workshopContent } from '@i18n/ui';
import { getArtworks } from '@utils/artworks';
import { absoluteUrl } from '@utils/schema';
import { blogPostPath } from '@utils/translations';
import { isWorkshopActive } from '@utils/workshops';

/**
 * Builds /llms.txt (and /llms-full.txt): a plain-text summary of the site for AI assistants
 * (ChatGPT, Claude, Perplexity, Gemini…), following https://llmstxt.org.
 * Everything comes from the content collections, so it stays up to date at each build.
 */
export async function buildLlmsText(site: URL | undefined, { full = false } = {}): Promise<string> {
  const url = (path: string) => absoluteUrl(path, site);
  const otherLocales = locales.filter((locale) => locale !== 'en');
  const lines: string[] = [];
  const push = (...items: string[]) => lines.push(...items);

  push(`# ${siteName}`, '', `> ${business.description.en}`, '');
  push(
    'Key facts:',
    '',
    `- What: watercolor workshops and other creative workshops (macrame, dreamcatchers, kintsugi, painting 3D printed statues), private at-home workshops, and watercolor prints.`,
    `- Where: Ericeira and Santa Cruz (municipality of Torres Vedras), on the Atlantic coast of Portugal, about 45 minutes to an hour north of Lisbon. At-home workshops are brought to homes, holiday rentals, gardens, parks or beaches in the area.`,
    `- Artist: workshops are led by ${business.artist.name}, the watercolor artist behind ${siteName}, who also paints the watercolors and writes the articles. About her: ${url('/')}#about`,
    `- Who: beginners and all levels, no drawing experience needed. Travelers, families, groups of friends and locals. Kids from 6 years old for private workshops.`,
    `- Format: small groups, materials included, relaxed atmosphere. You leave with what you made.`,
    `- Booking and contact: WhatsApp ${contactLinks.whatsapp}, email ${business.email}, Instagram ${contactLinks.instagram}`,
    `- Website languages: ${locales.map((locale) => languageNames[locale]).join(', ')}.`,
    `- Updated: ${new Date().toISOString().slice(0, 10)}`,
    '',
  );

  // Workshops currently on offer.
  const workshops = (
    await getCollection('workshops', ({ data }) => data.lang === 'en' && !data.draft && isWorkshopActive(data))
  ).sort((a, b) => (a.data.startDate?.valueOf() ?? 0) - (b.data.startDate?.valueOf() ?? 0));

  push('## Workshops currently scheduled', '');
  push(`All workshops: ${url(localizedRoutes.workshops.en)}`, '');

  if (workshops.length === 0) {
    push('No public workshop is scheduled right now. Private at-home workshops are available all year.', '');
  }

  for (const { data, body } of workshops) {
    const location = locationInfo[data.location].label;

    push(`### ${data.title} (${location})`, '');
    push(`${data.description}`, '');
    push(
      ...[
        `- Location: ${[data.place, data.address?.trim(), data.address?.includes(location) ? 'Portugal' : `${location}, Portugal`].filter(Boolean).join(', ')}`,
        `- When: ${[data.date, data.time].filter(Boolean).join(', ')}`,
        data.endDate ? `- Until: ${data.endDate.toISOString().slice(0, 10)}` : '',
        data.duration ? `- Duration: ${data.duration}${data.durationDetails ? ` (${data.durationDetails})` : ''}` : '',
        data.price ? `- Price: ${data.price}${data.priceDetails ? ` (${data.priceDetails})` : ''}` : '',
        `- Booking: ${data.bookingUrl ?? contactLinks.whatsapp}`,
        `- Details: ${url(getWorkshopPath('en', data.slug))}`,
      ].filter(Boolean),
      '',
    );

    if (full && body) {
      push(body.trim(), '');
    }
  }

  // Private workshops.
  const atHome = atHomeDetails.en;

  push('## Private at-home workshops', '');
  push(`${workshopContent.atHome.en.seoDescription}`, '');
  push(`Details: ${url(localizedRoutes.atHome.en)}`, '');
  push(`Workshops available: ${atHome.workshops.map((workshop) => workshop.name).join(', ')}.`, '');

  for (const item of atHome.faqItems) {
    push(`- ${item.question} ${item.answer}`);
  }

  push('');

  // Prints.
  const artworks = await getArtworks();
  const formatIds = Object.keys(printFormats) as PrintFormatId[];

  push('## Watercolor prints', '');
  push(
    `Original watercolors by ${siteName}, printed on 200 g/m² matte paper. Ordered by message (no online checkout).`,
    '',
    `Shop: ${url(localizedRoutes.shop.en)}`,
    '',
    'Formats and prices:',
    '',
    ...formatIds.map((id) => `- ${printFormats[id].label.en} (${printFormats[id].size}): ${printFormats[id].price} €`),
    '',
  );

  if (full) {
    push(...artworks.map((artwork) => `- [${artwork.data.title.en}](${url(artworkPath('en', artwork.slug))}): ${artwork.data.alt.en}`), '');
  }

  // Articles.
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  const postsIn = (lang: Locale) => posts.filter(({ data }) => data.lang === lang);

  push('## Articles: creative things to do around Ericeira and Santa Cruz', '');

  for (const post of postsIn('en')) {
    push(`- [${post.data.title}](${url(blogPostPath('en', post.data.slug))}): ${post.data.description}`);
  }

  push('');

  if (full) {
    for (const post of postsIn('en')) {
      push(`### ${post.data.title}`, '', `Source: ${url(blogPostPath('en', post.data.slug))}`, '', (post.body ?? '').trim(), '');
    }
  }

  // Translations.
  push('## Other languages', '');

  for (const lang of otherLocales) {
    push(`### ${languageNames[lang]}`, '');
    push(
      `- [${workshopContent.workshops[lang].seoTitle}](${url(localizedRoutes.workshops[lang])})`,
      `- [${workshopContent.atHome[lang].seoTitle}](${url(localizedRoutes.atHome[lang])})`,
      ...postsIn(lang).map((post) => `- [${post.data.title}](${url(blogPostPath(lang, post.data.slug))}): ${post.data.description}`),
      '',
    );
  }

  if (!full) {
    push('## Optional', '', `- [Full version with complete articles](${url('/llms-full.txt')})`, '');
  }

  return lines.join('\n');
}
