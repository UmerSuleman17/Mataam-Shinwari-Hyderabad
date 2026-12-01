import { sameOrigin } from '@/lib/admin-feedback.mjs';

export async function POST(request: Request) {
  if (!sameOrigin(request)) return new Response('Invalid request.', { status: 403 });
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  return new Response(null, { status: 303, headers: {
    Location: '/admin/login',
    'Cache-Control': 'no-store',
    'Set-Cookie': `mataam_staff=; Path=/admin; HttpOnly; SameSite=Strict; Max-Age=0${secure}`,
  } });
}
