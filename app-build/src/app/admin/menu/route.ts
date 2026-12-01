import { authorize, authorizeSession, sameOrigin } from '@/lib/admin-feedback.mjs';
import { adminMenuPage } from '@/lib/admin-menu-view';
import { applyMenuEdit, type MenuSnapshot } from '@/lib/menu-catalog';
import { menuStore, readMenu } from '@/lib/menu-store';

export const dynamic = 'force-dynamic';

const headers = {
  'Cache-Control': 'no-store, private',
  'X-Robots-Tag': 'noindex, nofollow',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'same-origin',
  'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
};

function authenticate(request: Request) {
  const password = process.env.FEEDBACK_ADMIN_PASSWORD ?? '';
  if (password.length < 24) return new Response('Restaurant admin is not configured.', { status: 503, headers });
  if (!authorize(request.headers.get('authorization'), password) && !authorizeSession(request.headers.get('cookie'), password)) {
    return new Response(null, { status: 303, headers: { ...headers, Location: '/admin/login' } });
  }
}

function render(
  snapshot: MenuSnapshot,
  category: string | null,
  message?: { error?: string; saved?: boolean },
  status = 200,
) {
  return new Response(adminMenuPage(snapshot, category, message), {
    status,
    headers: { ...headers, 'Content-Type': 'text/html; charset=utf-8' },
  });
}

async function readForm(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let size = 0;
  let text = '';
  while (true) {
    const { done, value } = await reader.read();
    if (done) return new URLSearchParams(text + decoder.decode());
    size += value.byteLength;
    if (size > 8192) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
}

export async function GET(request: Request) {
  const denied = authenticate(request);
  if (denied) return denied;
  try {
    const store = menuStore();
    if (store) {
      const { searchParams } = new URL(request.url);
      return render(await readMenu(store), searchParams.get('category'), { saved: searchParams.get('saved') === '1' });
    }
  } catch (error) {
    console.error('Menu admin could not load catalog', error instanceof Error ? error.name : 'UnknownError');
  }
  return new Response('Menu storage is unavailable.', { status: 503, headers });
}

export async function POST(request: Request) {
  const denied = authenticate(request);
  if (denied) return denied;
  if (!sameOrigin(request)) {
    return new Response('Submit menu edits from the staff dashboard.', { status: 403, headers });
  }
  if (request.headers.get('content-type')?.split(';', 1)[0] !== 'application/x-www-form-urlencoded') {
    return new Response('Submit the menu form.', { status: 415, headers });
  }
  const form = await readForm(request).catch(() => null);
  if (!form) return new Response('The menu form could not be read.', { status: 400, headers });

  try {
    const store = menuStore();
    if (store) {
      const snapshot = await readMenu(store);
      const category = form.get('categoryId');
      const conflict = { error: 'Someone saved changes to the menu. Review the current values and apply your edit again.' };
      if (snapshot.version !== form.get('version')) return render(snapshot, category, conflict, 409);
      const result = applyMenuEdit(snapshot.catalog, form);
      if ('error' in result) return render(snapshot, category, result, 400);
      if (!await store.save(snapshot.version, result.catalog)) {
        return render(await readMenu(store), category, conflict, 409);
      }
      const next = new URLSearchParams({ saved: '1' });
      if (result.categoryId) next.set('category', result.categoryId);
      return new Response(null, { status: 303, headers: { ...headers, Location: `/admin/menu?${next}` } });
    }
  } catch (error) {
    console.error('Menu admin could not save catalog', error instanceof Error ? error.name : 'UnknownError');
  }
  return new Response('Menu storage is unavailable. Reload the dashboard before retrying.', { status: 503, headers });
}
