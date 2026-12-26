import { onRequestGet as visitsGet, onRequestPost as visitsPost } from './functions/api/visits';
import { onRequestGet as leetcodeGet } from './functions/api/leetcode';
import { onRequestGet as gitmapGet } from './functions/api/gitmap';

interface KVNamespaceLike {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
}

interface AssetsBinding {
  fetch(request: Request): Promise<Response>;
}

interface Env {
  ASSETS: AssetsBinding;
  VISITS_KV?: KVNamespaceLike;
  GITHUB_TOKEN?: string;
  GITHUB_USERNAME?: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);

    if (pathname === '/api/visits' || pathname === '/api/visits/') {
      if (request.method === 'GET') return visitsGet({ env });
      if (request.method === 'POST') return visitsPost({ env });
      return new Response('Method Not Allowed', {
        status: 405,
        headers: { Allow: 'GET, POST' },
      });
    }

    if (pathname === '/api/leetcode' || pathname === '/api/leetcode/') {
      if (request.method === 'GET') return leetcodeGet({ request });
      return new Response('Method Not Allowed', {
        status: 405,
        headers: { Allow: 'GET' },
      });
    }

    if (pathname === '/api/gitmap' || pathname === '/api/gitmap/') {
      if (request.method === 'GET') return gitmapGet({ env });
      return new Response('Method Not Allowed', {
        status: 405,
        headers: { Allow: 'GET' },
      });
    }

    return env.ASSETS.fetch(request);
  },
};
