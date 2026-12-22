/**
 * Cloudflare Pages Function: /api/visits
 *
 * First-party, privacy-respecting visitor counter backed by Cloudflare KV.
 * Setup after deploying to Cloudflare Pages:
 *   1. Create a KV namespace (e.g. "VISITS_KV") in Cloudflare Dashboard -> Storage & Databases -> KV.
 *   2. Bind it under Pages Project -> Settings -> Functions -> KV Namespace Bindings
 *      with Variable name: VISITS_KV
 *
 * GET  /api/visits  -> returns current count without incrementing
 * POST /api/visits  -> increments count by 1 and returns updated count
 *
 * Never fabricates counts: returns 503 with { count: null } if VISITS_KV is not bound yet.
 */

interface KVNamespaceLike {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
}

interface Env {
  VISITS_KV?: KVNamespaceLike;
}

const KEY = 'portfolio_visits_total';

function json(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export async function onRequestGet(context: { env: Env }): Promise<Response> {
  const kv = context.env.VISITS_KV;
  if (!kv) {
    return json({ count: null, error: 'VISITS_KV binding not configured' }, 503);
  }
  const raw = await kv.get(KEY);
  const count = raw ? parseInt(raw, 10) || 0 : 0;
  return json({ count });
}

export async function onRequestPost(context: { env: Env }): Promise<Response> {
  const kv = context.env.VISITS_KV;
  if (!kv) {
    return json({ count: null, error: 'VISITS_KV binding not configured' }, 503);
  }
  const raw = await kv.get(KEY);
  const next = (raw ? parseInt(raw, 10) || 0 : 0) + 1;
  await kv.put(KEY, String(next));
  return json({ count: next });
}
