/**
 * Optional Cloudflare Pages Function: GET /api/gitmap
 *
 * Caches real GitHub public events at the edge for 15 minutes so visitors
 * don't hit client-side GitHub API rate limits. If you optionally set a
 * read-only GITHUB_TOKEN secret in Cloudflare Pages -> Settings -> Variables,
 * it is used strictly server-side and NEVER exposed to the browser.
 *
 * Note: The static client component (`src/components/GitMap.astro`) works
 * directly against GitHub's public REST API out of the box. You can point
 * it to `/api/gitmap` after deploying to Cloudflare Pages.
 */

interface Env {
  GITHUB_TOKEN?: string;
  GITHUB_USERNAME?: string;
}

export async function onRequestGet(context: { env: Env }): Promise<Response> {
  const username = context.env.GITHUB_USERNAME || 'savit0r';
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'rohit-satre-portfolio-gitmap',
  };

  if (context.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${context.env.GITHUB_TOKEN}`;
  }

  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=30`,
      { headers },
    );

    if (!res.ok) {
      return new Response(
        JSON.stringify({ error: 'GitHub API unavailable', status: res.status }),
        {
          status: 503,
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'public, max-age=120',
          },
        },
      );
    }

    const events = await res.json();
    return new Response(JSON.stringify(events), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, s-maxage=900, max-age=300',
      },
    });
  } catch {
    return new Response(
      JSON.stringify({ error: 'Failed to reach GitHub API' }),
      {
        status: 503,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Cache-Control': 'public, max-age=60',
        },
      },
    );
  }
}
