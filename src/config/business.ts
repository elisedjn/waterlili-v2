import type { Locale } from '../i18n/config';

/**
 * Facts about the business, shared by the structured data (JSON-LD) of every page and by /llms.txt.
 * Search engines and AI assistants read these: keep them short, factual and up to date.
 */
export const business = {
  // The artist behind Waterlili Creation: leads the workshops, paints the watercolors, writes the articles.
  artist: {
    name: 'WaterLili',
    jobTitle: {
      en: 'Watercolor artist and creative workshop facilitator',
      fr: 'Artiste aquarelliste et animatrice d’ateliers créatifs',
      pt: 'Artista de aguarela e facilitadora de workshops criativos',
    } satisfies Record<Locale, string>,
    image: '/images/waterlili-creation-founder-watercolor-workshop-portugal.jpg',
  },
  email: 'waterlilicreations@gmail.com',
  description: {
    en: 'Waterlili Creation is a watercolor artist offering relaxed, beginner-friendly watercolor and creative workshops in Ericeira and Santa Cruz (Torres Vedras), on the west coast of Portugal, as well as private at-home workshops and original watercolor prints.',
    fr: "Waterlili Creation est une artiste aquarelliste qui propose des ateliers d'aquarelle et des ateliers créatifs accessibles aux débutants à Ericeira et Santa Cruz (Torres Vedras), sur la côte ouest du Portugal, ainsi que des ateliers privés à domicile et des tirages d'aquarelles originales.",
    pt: 'A Waterlili Creation é uma artista de aguarela que oferece workshops de aguarela e workshops criativos descontraídos e acessíveis a principiantes na Ericeira e em Santa Cruz (Torres Vedras), na costa oeste de Portugal, bem como workshops privados em casa e impressões de aguarelas originais.',
  } satisfies Record<Locale, string>,
  // Places where workshops happen or where the at-home workshops can be brought.
  areaServed: ['Ericeira', 'Santa Cruz', 'Torres Vedras', 'Mafra', 'Lisbon District'],
  country: 'PT',
  region: 'Lisboa',
  languages: ['English', 'French', 'Portuguese'],
  knowsAbout: [
    'Watercolor painting',
    'Watercolor workshops for beginners',
    'Creative workshops',
    'Macrame',
    'Dreamcatchers',
    'Kintsugi',
    'Creative activities in Ericeira',
    'Creative activities in Santa Cruz, Portugal',
  ],
};
