import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { authorize, escapeHtml, createSession, authorizeSession } from '../src/lib/admin-feedback.mjs';

test('admin access fails closed and requires the correct separate password', () => {
  const auth = (password) => `Basic ${Buffer.from(`admin:${password}`).toString('base64')}`;
  assert.equal(authorize(auth('secret'), ''), false);
  assert.equal(authorize(null, 'secret'), false);
  assert.equal(authorize(auth('wrong'), 'secret'), false);
  assert.equal(authorize(auth('secret'), 'secret'), true);
  assert.equal(escapeHtml('<script>"&'), '&lt;script&gt;&quot;&amp;');
});

test('staff sessions expire, reject tampering and are invalidated by password changes', () => {
  const password = 'a secure password of at least 24 characters';
  const now = 1700000000000;
  const token = createSession(password, now);
  assert.equal(authorizeSession(`mataam_staff=${token}`, password, now), true);
  assert.equal(authorizeSession(`mataam_staff=${token}`, password, now + 8 * 60 * 60 * 1000), false);
  assert.equal(authorizeSession(`mataam_staff=${token}x`, password, now), false);
  assert.equal(authorizeSession(`mataam_staff=${token}`, password + 'changed', now), false);
  assert.equal(authorizeSession(null, password, now), false);
});
