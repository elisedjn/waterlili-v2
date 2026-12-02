import type { APIRoute } from 'astro';
import { buildLlmsText } from '@utils/llms';

// Same as /llms.txt, plus the full workshop descriptions and articles.
export const GET: APIRoute = async ({ site }) =>
  new Response(await buildLlmsText(site, { full: true }), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
