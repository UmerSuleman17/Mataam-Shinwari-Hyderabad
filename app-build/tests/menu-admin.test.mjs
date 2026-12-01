import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { applyMenuEdit, formatHours, seedCatalog } from '../src/lib/menu-catalog.ts';
import { fileMenuStore } from '../src/lib/menu-file-store.ts';
import { adminMenuPage } from '../src/lib/admin-menu-view.ts';

const seed = () => seedCatalog([{ name: 'Karahi', items: [['Mutton Karahi', 'Half 2,280 · Full 4,480']] }], { opens: '20:00', closes: '02:00' });
const edit = (catalog, fields) => applyMenuEdit(catalog, new URLSearchParams(fields));

test('staff can add, price, move, and hide a dish without changing the seed', () => {
  const original = seed();
  assert.equal(original.categories[0].id, '0');
  assert.equal(formatHours(original.hours), '8:00 PM–2:00 AM');
  const { catalog: withCategory, categoryId } = edit(original, { action: 'add-category', name: 'Drinks' });
  const { catalog: withDish } = edit(withCategory, {
    action: 'add-item', categoryId, name: 'Lemonade', price: '250', visibility: 'visible',
  });
  assert.equal(withDish.categories[1].items.length, 1);
  const { id } = withDish.categories[1].items[0];
  const { catalog } = edit(withDish, {
    action: 'edit-item', categoryId: '0', itemId: id, name: 'Mint Lemonade', price: 'Glass 300 · Jug 1,000', visibility: 'hidden',
  });
  assert.equal(catalog.categories[1].items.length, 0);
  assert.deepEqual(catalog.categories[0].items[1], { id, name: 'Mint Lemonade', price: 'Glass 300 · Jug 1,000', visible: false });
  assert.equal(original.categories[0].items.length, 1);
});

test('categories and overnight hours can be edited and invalid input is rejected', () => {
  const original = seed();
  const { catalog } = edit(original, { action: 'rename-category', categoryId: '0', name: 'House Karahi' });
  assert.equal(catalog.categories[0].name, 'House Karahi');
  const { catalog: withHours } = edit(catalog, { action: 'edit-hours', opens: '21:30', closes: '01:45' });
  assert.equal(formatHours(withHours.hours), '9:30 PM–1:45 AM');
  assert.ok(edit(original, { action: 'edit-hours', opens: '25:00', closes: '02:00' }).error);
  assert.ok(edit(original, { action: 'add-category', name: ' karahi ' }).error);
  assert.ok(edit(original, { action: 'add-category', categoryId: '0', name: 'Karahi' }).error);
  assert.ok(edit(original, { action: 'add-item', categoryId: '0', name: 'Custard', price: '-200', visibility: 'visible' }).error);
  assert.ok(edit(original, { action: 'edit-item', categoryId: '0', itemId: 'missing', name: 'Custard', price: '200', visibility: 'visible' }).error);
});

test('the staff view encodes menu names and versions in HTML', () => {
  const { catalog } = edit(seed(), { action: 'rename-category', categoryId: '0', name: 'Karahi & <Sides>' });
  const html = adminMenuPage({ catalog, version: '"revision"' }, '0');
  assert.match(html, /Karahi &amp; &lt;Sides&gt;/);
  assert.match(html, /name="version" value="&quot;revision&quot;"/);
  assert.doesNotMatch(html, /<Sides>/);
});

test('menu photos can be added and removed without changing existing dishes', () => {
  const original = seed();
  const photo = { id: 'photo-1', src: 'data:image/jpeg;base64,/9j/' };
  const added = applyMenuEdit(original, new URLSearchParams({ action: 'add-photo' }), photo);
  assert.deepEqual(added.catalog.photos, [photo]);
  assert.equal(original.photos, undefined);
  const removed = edit(added.catalog, { action: 'remove-photo', photoId: photo.id });
  assert.deepEqual(removed.catalog.photos, []);
  assert.deepEqual(removed.catalog.categories, original.categories);
  assert.ok(edit(added.catalog, { action: 'remove-photo', photoId: 'missing' }).error);
});

test('local menu edits survive reopening and stale or simultaneous saves cannot overwrite them', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'mataam-menu-'));
  try {
    const store = fileMenuStore(directory);
    assert.equal(await store.read(), null);
    const results = await Promise.all([store.save('initial', seed()), fileMenuStore(directory).save('initial', seed())]);
    assert.deepEqual(results.sort(), [false, true]);
    const stored = await fileMenuStore(directory).read();
    assert.equal(stored.catalog.categories[0].items[0].price, 'Half 2,280 · Full 4,480');
    assert.equal(await store.save('initial', seed()), false);
    const { catalog } = edit(stored.catalog, { action: 'edit-hours', opens: '21:00', closes: '02:00' });
    assert.equal(await store.save(stored.version, catalog), true);
    assert.equal((await fileMenuStore(directory).read()).catalog.hours.opens, '21:00');
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
