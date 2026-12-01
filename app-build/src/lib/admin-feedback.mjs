import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

export function authorize(header, password) {
  if (!password || !header?.startsWith('Basic ')) return false;
  const decoded = Buffer.from(header.slice(6), 'base64').toString('utf8');
  const expected = Buffer.from(`admin:${password}`);
  const actual = Buffer.from(decoded);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

export function createSession(password, now = Date.now()) {
  const payload = `${now + 8 * 60 * 60 * 1000}.${randomBytes(16).toString('hex')}`;
  const signature = createHmac('sha256', password).update(payload).digest('hex');
  return `${payload}.${signature}`;
}

export function authorizeSession(cookies, password, now = Date.now()) {
  if (password.length < 24 || !cookies) return false;
  const token = cookies.split(';').map(part => part.trim()).find(part => part.startsWith('mataam_staff='))?.slice(13);
  if (!token || !/^\d{13}\.[a-f0-9]{32}\.[a-f0-9]{64}$/.test(token)) return false;
  const [expires, nonce, signature] = token.split('.');
  if (Number(expires) <= now) return false;
  const expected = createHmac('sha256', password).update(`${expires}.${nonce}`).digest();
  const actual = Buffer.from(signature, 'hex');
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export function sameOrigin(request) {
  const url = new URL(request.url);
  const host = request.headers.get('host') ?? url.host;
  const protocol = process.env.NODE_ENV === 'development' ? url.protocol : 'https:';
  return request.headers.get('origin') === `${protocol}//${host}`;
}
