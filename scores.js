// Cloudflare Pages Function, available at /api/scores
// The API key lives in the CRICKET_API_KEY secret, never in the page.
export async function onRequestGet(context) {
  const headers = { 'content-type': 'application/json', 'cache-control': 'public, max-age=30' };
  const key = context.env.CRICKET_API_KEY;
  if (!key) {
    return new Response(JSON.stringify({ error: 'CRICKET_API_KEY is not set' }), { headers });
  }
  try {
    const r = await fetch('https://api.cricapi.com/v1/currentMatches?apikey=' + encodeURIComponent(key) + '&offset=0');
    const j = await r.json();
    // pass on only what the page needs, so nothing about the key or plan leaks out
    return new Response(JSON.stringify({ status: j.status, reason: j.reason, data: j.data || [] }), { headers });
  } catch (e) {
    return new Response(JSON.stringify({ error: 'Could not reach the cricket data provider' }), { status: 502, headers });
  }
}
