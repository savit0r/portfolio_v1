/**
 * Cloudflare Pages Function: GET /api/leetcode
 *
 * Proxies LeetCode's public GraphQL userProfileCalendar endpoint server-side
 * to avoid browser CORS blocks and edge-cache responses for 1 hour.
 *
 * Optionally accepts ?username=<handle>; defaults to dRw3QJZTqg.
 */

const DEFAULT_USERNAME = 'dRw3QJZTqg';
const QUERY = `query userProfileCalendar($username: String!) {
  matchedUser(username: $username) {
    username
    userCalendar {
      activeYears
      streak
      totalActiveDays
      submissionCalendar
    }
  }
}`;

export async function onRequestGet(context: { request: Request }): Promise<Response> {
  const url = new URL(context.request.url);
  const username = (url.searchParams.get('username') || DEFAULT_USERNAME).trim();

  if (!/^[a-zA-Z0-9_-]{1,40}$/.test(username)) {
    return new Response(JSON.stringify({ error: 'Invalid username' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }

  try {
    const res = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Referer: 'https://leetcode.com',
        'User-Agent': 'rohit-satre-portfolio-leetcode',
      },
      body: JSON.stringify({ query: QUERY, variables: { username } }),
    });

    if (!res.ok) {
      return new Response(
        JSON.stringify({ error: 'LeetCode API unavailable', status: res.status }),
        {
          status: 503,
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'public, max-age=120',
          },
        },
      );
    }

    const raw = (await res.json()) as {
      data?: {
        matchedUser?: {
          username: string;
          userCalendar: {
            activeYears: number[];
            streak: number;
            totalActiveDays: number;
            submissionCalendar: string;
          };
        } | null;
      };
    };

    const user = raw?.data?.matchedUser;
    if (!user?.userCalendar) {
      return new Response(JSON.stringify({ error: 'User not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      });
    }

    const parsedMap = JSON.parse(user.userCalendar.submissionCalendar || '{}');
    const payload = {
      username: user.username,
      activeYears: user.userCalendar.activeYears,
      streak: user.userCalendar.streak,
      totalActiveDays: user.userCalendar.totalActiveDays,
      snapshotDate: new Date().toISOString().slice(0, 10),
      submissionCalendar: parsedMap,
    };

    return new Response(JSON.stringify(payload), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, s-maxage=3600, max-age=600',
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Failed to reach LeetCode API' }), {
      status: 503,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=60',
      },
    });
  }
}
