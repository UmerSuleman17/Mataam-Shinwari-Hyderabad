import { escapeHtml as e } from './admin-feedback.mjs';
import type { MenuCategory, MenuItem, MenuSnapshot } from './menu-catalog';

const styles = `
  :root { color-scheme: light; font: 16px/1.5 system-ui, sans-serif; color: #252321; background: #f7f1e5 }
  * { box-sizing: border-box }
  body { margin: 0 }
  header { background: #252321; color: #fffdf8 }
  .shell { width: min(100% - 2rem, 68rem); margin-inline: auto }
  .topbar, nav, .row { display: flex; align-items: center; gap: .75rem; flex-wrap: wrap }
  .topbar { padding-block: .65rem; justify-content: space-between }
  .topbar a { color: inherit; padding-block: .5rem }
  main { padding-block: clamp(1.5rem, 5vw, 3.5rem) }
  h1, h2, h3 { font-family: Georgia, serif; line-height: 1.2; margin: 0 0 .5rem }
  h1 { font-size: clamp(2rem, 5vw, 3.25rem) }
  p { margin: .25rem 0 }
  a { color: #8e2026; text-underline-offset: .2em }
  :focus-visible { outline: 2px solid #8e2026; outline-offset: 3px }
  header :focus-visible { outline-color: #fffdf8 }
  .muted, small { color: #66594f }
  .cards { display: grid; gap: 1rem; margin-block: 1.75rem }
  .card { min-width: 0; padding: clamp(1rem, 3vw, 1.5rem); background: #fffdf8; border: 1px solid #decdb2; border-radius: .75rem }
  .catalog h2 { margin-bottom: .75rem }
  .tabs { gap: .5rem; margin-bottom: 1.5rem }
  .tabs a { padding: .45rem .7rem; border: 1px solid #decdb2; border-radius: .5rem; text-decoration: none }
  .tabs a:hover { border-color: #8e2026 }
  .tabs a[aria-current] { background: #8e2026; color: #fffdf8; border-color: #8e2026 }
  .category-title { justify-content: space-between; margin-bottom: .75rem }
  .fields { display: grid; align-items: end; gap: .75rem; margin-block: .9rem .5rem }
  .fields label { min-width: 0; display: grid; gap: .3rem; font-weight: 600; font-size: .875rem }
  input, select, button { font: inherit; min-height: 2.75rem; padding: .5rem .65rem; border: 1px solid #a99682; border-radius: .4rem }
  input, select { width: 100%; min-width: 0; color: inherit; background: white }
  button { cursor: pointer; color: #fffdf8; background: #8e2026; border-color: #8e2026; font-weight: 600 }
  button:hover { background: #6a181d }
  details { overflow-wrap: anywhere }
  details[open] { padding-bottom: .75rem }
  summary { cursor: pointer; padding: .7rem .25rem; color: #8e2026 }
  .dish-list { margin-top: 1rem; border-top: 1px solid #decdb2 }
  .dish-list details { border-bottom: 1px solid #decdb2 }
  .dish-list summary { color: #252321 }
  .dish-list summary .name { font-weight: 650 }
  .price, .visibility { display: inline-block; margin-inline-start: .5rem; color: #66594f }
  .price { font-variant-numeric: tabular-nums }
  .visibility { font-size: .77rem; font-weight: 650 }
  .visibility.hidden { color: #8e2026 }
  .notice { margin-top: 1rem; padding: .75rem 1rem; background: #eaf3e8; border: 1px solid #9bba96; border-radius: .5rem }
  .notice.error { background: #fff0ed; border-color: #be776a; color: #6a181d }
  .photos { display: grid; grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr)); gap: 1rem; margin-top: 1rem }
  .photos figure { margin: 0 }
  .photos img { display: block; width: 100%; height: 12rem; object-fit: contain; background: #f7f1e5; border-radius: .4rem }
  .photos button { margin-top: .5rem }
  .catalog { margin-top: 1rem }
  @media (min-width: 42rem) {
    .cards, .item-fields { grid-template-columns: repeat(2, minmax(0, 1fr)) }
    .compact-fields { grid-template-columns: minmax(0, 1fr) auto }
    .hours-fields { grid-template-columns: repeat(2, minmax(0, 1fr)) }
    .hours-fields button, .item-fields button { justify-self: start }
  }
`;

function hidden(key: string, value: string) {
  return `<input type="hidden" name="${key}" value="${e(value)}">`;
}

function itemForm(version: string, categories: MenuCategory[], categoryId: string, item?: MenuItem) {
  const options = categories.map(category => `<option value="${e(category.id)}"${category.id === categoryId ? ' selected' : ''}>${e(category.name)}</option>`).join('');
  return `<form action="/admin/menu" method="post" class="fields item-fields">
    ${hidden('version', version)}
    ${hidden('action', item ? 'edit-item' : 'add-item')}
    ${item ? hidden('itemId', item.id) : ''}
    <label>Dish name <input name="name" required maxlength="120" value="${e(item?.name)}"></label>
    <label>Price in PKR <input name="price" required maxlength="120" value="${e(item?.price)}" placeholder="Half 850 · Full 1,600"></label>
    <label>Category <select name="categoryId">${options}</select></label>
    <label>Menu visibility
      <select name="visibility">
        <option value="visible">Show on priced menu</option>
        <option value="hidden"${item?.visible === false ? ' selected' : ''}>Hide from priced menu</option>
      </select>
    </label>
    <button type="submit">${item ? 'Save dish' : 'Add dish'}</button>
  </form>`;
}

export function adminMenuPage(snapshot: MenuSnapshot, categoryId: string | null, message?: { error?: string; saved?: boolean }) {
  const { catalog, version } = snapshot;
  const { categories, hours } = catalog;
  const active = categories.find(category => category.id === categoryId) ?? categories[0];

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Restaurant admin | Mataam Shinwari</title>
  <style>${styles}</style>
</head>
<body>
  <header>
    <div class="shell topbar">
      <strong>Mataam Shinwari</strong>
      <nav aria-label="Staff links"><a href="/admin/feedback">Guest feedback</a><a href="/menu">View public menu</a><form action="/admin/logout" method="post"><button type="submit">Sign out</button></form></nav>
    </div>
  </header>
  <main class="shell">
    <h1>Restaurant admin</h1>
    <p class="muted">Manage the public menu, prices and opening hours.</p>
    ${message?.error ? `<p role="alert" class="notice error">${e(message.error)}</p>` : ''}
    ${message?.saved ? '<p role="status" class="notice">Changes saved to the website.</p>' : ''}
    <div class="cards">
      <section class="card" aria-labelledby="hours-title">
        <h2 id="hours-title">Daily opening hours</h2>
        <p class="muted">Use local time. A closing time before opening is the following day.</p>
        <form action="/admin/menu" method="post" class="fields hours-fields">
          ${hidden('version', version)}${hidden('action', 'edit-hours')}
          ${active ? hidden('categoryId', active.id) : ''}
          <label>Opens <input type="time" name="opens" value="${e(hours.opens)}" required></label>
          <label>Closes <input type="time" name="closes" value="${e(hours.closes)}" required></label>
          <button type="submit">Save hours</button>
        </form>
      </section>
      <section class="card" aria-labelledby="category-title">
        <h2 id="category-title">Add a category</h2>
        <p class="muted">Categories appear on the public menu when they have visible dishes.</p>
        <form action="/admin/menu" method="post" class="fields compact-fields">
          ${hidden('version', version)}${hidden('action', 'add-category')}
          <label>Category name <input name="name" required maxlength="80"></label>
          <button type="submit">Add category</button>
        </form>
      </section>
    </div>
    <section class="card" aria-labelledby="photos-title">
      <h2 id="photos-title">Picture menu</h2>
      <p class="muted">Upload up to six photographs of the printed menu. JPEG, PNG or WebP, up to 1 MB each.</p>
      <form action="/admin/menu" method="post" enctype="multipart/form-data" class="fields compact-fields">
        ${hidden('version', version)}${hidden('action', 'add-photo')}
        ${active ? hidden('categoryId', active.id) : ''}
        <label>Menu photo <input type="file" name="photo" accept="image/jpeg,image/png,image/webp" required></label>
        <button type="submit">Upload photo</button>
      </form>
      <div class="photos">
        ${(catalog.photos ?? []).map((photo, index) => `<figure><img src="/menu/photo/${e(photo.id)}" alt="Menu photo ${index + 1}"><form action="/admin/menu" method="post">${hidden('version', version)}${hidden('action', 'remove-photo')}${hidden('photoId', photo.id)}${active ? hidden('categoryId', active.id) : ''}<button type="submit">Remove photo ${index + 1}</button></form></figure>`).join('')}
      </div>
    </section>
    <section id="menu-editor" class="card catalog" aria-labelledby="menu-title">
      <h2 id="menu-title">Menu editor</h2>
      <nav class="tabs" aria-label="Edit a menu category">
        ${categories.map(category => `<a href="/admin/menu?category=${encodeURIComponent(category.id)}#menu-editor"${category === active ? ' aria-current="true"' : ''}>${e(category.name)}</a>`).join('')}
      </nav>
      ${active ? `
        <div class="row category-title">
          <h3>${e(active.name)}</h3>
          <small>${active.items.length} dishes · ${active.items.filter(item => item.visible).length} visible</small>
        </div>
        <details>
          <summary>Rename category</summary>
          <form action="/admin/menu" method="post" class="fields compact-fields">
            ${hidden('version', version)}${hidden('action', 'rename-category')}${hidden('categoryId', active.id)}
            <label>Category name <input name="name" required maxlength="80" value="${e(active.name)}"></label>
            <button type="submit">Save name</button>
          </form>
        </details>
        <details${active.items.length === 0 ? ' open' : ''}>
          <summary>Add a dish</summary>
          ${itemForm(version, categories, active.id)}
        </details>
        ${active.items.length ? `<div class="dish-list">${active.items.map(item => `
          <details>
            <summary><span class="name">${e(item.name)}</span><span class="price">${e(item.price)}</span><span class="visibility${item.visible ? '' : ' hidden'}">${item.visible ? 'Visible' : 'Hidden'}</span></summary>
            ${itemForm(version, categories, active.id, item)}
          </details>
        `).join('')}</div>` : ''}
      ` : '<p class="muted">Add a category to get started.</p>'}
    </section>
  </main>
</body>
</html>`;
}
