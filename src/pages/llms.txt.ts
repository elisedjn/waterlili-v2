import type { APIRoute } from 'astro';
import { buildLlmsText } from '@utils/llms';

// Summary of the site for AI assistants: https://waterlili.eu/llms.txt
export const GET: APIRoute = async ({ site }) =>
  new Response(await buildLlmsText(site), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
