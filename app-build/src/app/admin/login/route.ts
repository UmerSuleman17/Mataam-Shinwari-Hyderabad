import { authorize, createSession, sameOrigin } from '@/lib/admin-feedback.mjs';

export const dynamic = 'force-dynamic';

const headers = {
  'Cache-Control': 'no-store, private',
  'X-Robots-Tag': 'noindex, nofollow',
  'X-Content-Type-Options': 'nosniff',
  'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
  'Content-Type': 'text/html; charset=utf-8',
};

function page(error = false) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Staff sign in | Mataam Shinwari</title><style>
    *{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f7f1e5;color:#252321;font:16px/1.5 system-ui,sans-serif;padding:1rem}main{width:min(100%,28rem);background:#fffdf8;border:1px solid #decdb2;border-radius:.75rem;padding:clamp(1.5rem,5vw,2.5rem)}h1{font:2rem Georgia,serif;margin:.4rem 0}p{color:#66594f}label{display:grid;gap:.4rem;font-weight:600;margin:1.25rem 0}input,button{font:inherit;min-height:2.75rem;border-radius:.4rem;padding:.6rem}input{border:1px solid #a99682;width:100%}button{width:100%;background:#8e2026;border:0;color:white;font-weight:600;cursor:pointer}:focus-visible{outline:2px solid #8e2026;outline-offset:3px}.error{color:#8e2026}
  </style></head><body><main><p>MATAAM SHINWARI · STAFF</p><h1>Sign in</h1><p>Enter your staff password to manage the restaurant website.</p>${error ? '<p class="error" role="alert">Incorrect password. Please try again.</p>' : ''}<form action="/admin/login" method="post"><label>Staff password<input type="password" name="password" autocomplete="current-password" required maxlength="512"></label><button type="submit">Sign in</button></form></main></body></html>`;
}

export async function GET() {
  if ((process.env.FEEDBACK_ADMIN_PASSWORD ?? '').length < 24) {
    return new Response('Restaurant admin is not configured.', { status: 503, headers });
  }
  return new Response(page(), { headers });
}

export async function POST(request: Request) {
  const password = process.env.FEEDBACK_ADMIN_PASSWORD ?? '';
  if (password.length < 24) return new Response('Restaurant admin is not configured.', { status: 503, headers });
  if (!sameOrigin(request)) return new Response('Invalid request.', { status: 403, headers });
  if (request.headers.get('content-type')?.split(';', 1)[0] !== 'application/x-www-form-urlencoded') return new Response('Invalid request.', { status: 415, headers });
  const reader = request.body?.getReader();
  if (!reader) return new Response('Invalid request.', { status: 400, headers });
  const decoder = new TextDecoder();
  let size = 0;
  let text = '';
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 8192) {
      await reader.cancel();
      return new Response('Request too large.', { status: 413, headers });
    }
    text += decoder.decode(value, { stream: true });
  }
  text += decoder.decode();
  const supplied = new URLSearchParams(text).get('password') ?? '';
  const credential = `Basic ${Buffer.from(`admin:${supplied}`).toString('base64')}`;
  if (!authorize(credential, password)) return new Response(page(true), { status: 401, headers });
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  return new Response(null, { status: 303, headers: { ...headers, Location: '/admin/menu', 'Set-Cookie': `mataam_staff=${createSession(password)}; Path=/admin; HttpOnly; SameSite=Strict; Max-Age=28800${secure}` } });
}
