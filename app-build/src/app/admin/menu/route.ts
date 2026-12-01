import { authorize, authorizeSession, sameOrigin } from '@/lib/admin-feedback.mjs';
import { adminMenuPage } from '@/lib/admin-menu-view';
import { applyMenuEdit, type MenuSnapshot } from '@/lib/menu-catalog';
import { menuStore, readMenu } from '@/lib/menu-store';
import { randomUUID } from 'node:crypto';

export const dynamic = 'force-dynamic';

const headers = {
  'Cache-Control': 'no-store, private',
  'X-Robots-Tag': 'noindex, nofollow',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'same-origin',
  'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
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
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 1100000) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const body = Buffer.concat(chunks);
  const type = request.headers.get('content-type') ?? '';
  if (type.startsWith('multipart/form-data;')) {
    const form = await new Request(request.url, { method: 'POST', headers: { 'Content-Type': type }, body }).formData();
    const fields = new URLSearchParams();
    for (const [key, value] of form) if (typeof value === 'string') fields.append(key, value);
    return { fields, photo: form.get('photo') };
  }
  if (type.split(';', 1)[0] === 'application/x-www-form-urlencoded' && size <= 8192) {
    return { fields: new URLSearchParams(body.toString('utf8')), photo: null };
  }
  return null;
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
  const submission = await readForm(request).catch(() => null);
  if (!submission) return new Response('The form could not be read. Menu photos must be under 1 MB.', { status: 400, headers });
  const { fields: form } = submission;

  try {
    const store = menuStore();
    if (store) {
      const snapshot = await readMenu(store);
      const category = form.get('categoryId');
      const conflict = { error: 'Someone saved changes to the menu. Review the current values and apply your edit again.' };
      if (snapshot.version !== form.get('version')) return render(snapshot, category, conflict, 409);
      let photo;
      if (form.get('action') === 'add-photo') {
        const file = submission.photo;
        if (!(file instanceof File) || file.size === 0 || file.size > 1048576) {
          return render(snapshot, category, { error: 'Choose a menu photo under 1 MB.' }, 400);
        }
        const bytes = Buffer.from(await file.arrayBuffer());
        const jpeg = bytes.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]));
        const png = bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
        const webp = bytes.subarray(0, 4).toString() === 'RIFF' && bytes.subarray(8, 12).toString() === 'WEBP';
        if (!jpeg && !png && !webp) return render(snapshot, category, { error: 'Choose a JPEG, PNG or WebP photo.' }, 400);
        const type = jpeg ? 'jpeg' : png ? 'png' : 'webp';
        photo = { id: randomUUID(), src: `data:image/${type};base64,${bytes.toString('base64')}` };
      }
      const result = applyMenuEdit(snapshot.catalog, form, photo);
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
