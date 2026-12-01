import { randomUUID } from 'node:crypto';

export type OpeningHours = { opens: string; closes: string };
export type MenuItem = { id: string; name: string; price: string; visible: boolean };
export type MenuCategory = { id: string; name: string; items: MenuItem[] };
export type MenuPhoto = { id: string; src: string };
export type MenuCatalog = { categories: MenuCategory[]; hours: OpeningHours; photos?: MenuPhoto[] };
export type MenuSnapshot = { catalog: MenuCatalog; version: string };
export type MenuStore = {
  read: () => Promise<MenuSnapshot | null>;
  save: (version: string, catalog: MenuCatalog) => Promise<boolean>;
};

export function seedCatalog(
  categories: readonly { name: string; items: readonly (readonly string[])[] }[],
  hours: OpeningHours,
): MenuCatalog {
  return {
    hours: { ...hours },
    categories: categories.map(({ name, items }, i) => ({
      id: String(i),
      name,
      items: items.map(([name, price], j) => ({ id: `${i}-${j}`, name, price, visible: true })),
    })),
  };
}

export function formatHours({ opens, closes }: OpeningHours) {
  const display = (time: string) => {
    const hour = Number(time.slice(0, 2));
    return `${hour % 12 || 12}:${time.slice(3)} ${hour < 12 ? 'AM' : 'PM'}`;
  };
  return `${display(opens)}–${display(closes)}`;
}

const clockTime = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
const pricePart = /^(?:[\p{L}\p{N}][\p{L}\p{N} .()'’/]*\s)?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d{1,2})?$/u;

type EditResult = { catalog: MenuCatalog; categoryId?: string } | { error: string };

export function applyMenuEdit(current: MenuCatalog, form: URLSearchParams, photo?: MenuPhoto): EditResult {
  const action = form.get('action');
  const categoryId = form.get('categoryId');
  const catalog = structuredClone(current);
  const category = catalog.categories.find(entry => entry.id === categoryId);
  const name = form.get('name')?.trim() ?? '';

  if (action === 'add-photo') {
    if (!photo) return { error: 'Choose a menu photo.' };
    if ((catalog.photos?.length ?? 0) >= 6) return { error: 'You can add up to six menu photos.' };
    catalog.photos = [...(catalog.photos ?? []), photo];
    return { catalog, categoryId: category?.id };
  }

  if (action === 'remove-photo') {
    const photos = catalog.photos ?? [];
    if (!photos.some(entry => entry.id === form.get('photoId'))) return { error: 'That photo could not be found.' };
    catalog.photos = photos.filter(entry => entry.id !== form.get('photoId'));
    return { catalog, categoryId: category?.id };
  }

  if (action === 'edit-hours') {
    const opens = form.get('opens') ?? '';
    const closes = form.get('closes') ?? '';
    if (!clockTime.test(opens) || !clockTime.test(closes) || opens === closes) {
      return { error: 'Choose different, valid opening and closing times.' };
    }
    catalog.hours = { opens, closes };
    return { catalog, categoryId: category?.id };
  }

  if (action === 'add-category' || action === 'rename-category') {
    if (!name || name.length > 80) return { error: 'Enter a category name with up to 80 characters.' };
    const duplicate = catalog.categories.find(entry => entry.name.toLowerCase() === name.toLowerCase());
    if (duplicate && (action === 'add-category' || duplicate !== category)) {
      return { error: 'A category with that name already exists.' };
    }
    if (action === 'add-category') {
      const id = randomUUID();
      catalog.categories.push({ id, name, items: [] });
      return { catalog, categoryId: id };
    }
    if (!category) return { error: 'That category could not be found.' };
    category.name = name;
    return { catalog, categoryId: category.id };
  }

  if (action !== 'add-item' && action !== 'edit-item') return { error: 'Choose a menu action.' };
  if (!category) return { error: 'Choose an existing category.' };
  const price = form.get('price')?.trim() ?? '';
  const visibility = form.get('visibility');
  if (!name || name.length > 120) return { error: 'Enter a dish name with up to 120 characters.' };
  if (!price || price.length > 120 || !price.split('·').every(part => pricePart.test(part.trim()))) {
    return { error: 'Enter a price such as 850 or Half 850 · Full 1,600.' };
  }
  if (visibility !== 'visible' && visibility !== 'hidden') return { error: 'Choose whether to show this dish.' };

  const itemId = action === 'edit-item' ? form.get('itemId') : randomUUID();
  if (!itemId) return { error: 'That dish could not be found.' };
  if (category.items.some(item => item.id !== itemId && item.name.toLowerCase() === name.toLowerCase())) {
    return { error: 'A dish with that name is already in this category.' };
  }
  const item = { id: itemId, name, price, visible: visibility === 'visible' };
  if (action === 'add-item') {
    category.items.push(item);
  } else {
    const previousCategory = catalog.categories.find(entry => entry.items.some(dish => dish.id === itemId));
    if (!previousCategory) return { error: 'That dish could not be found.' };
    const index = previousCategory.items.findIndex(dish => dish.id === itemId);
    if (previousCategory === category) {
      category.items[index] = item;
    } else {
      previousCategory.items.splice(index, 1);
      category.items.push(item);
    }
  }
  return { catalog, categoryId: category.id };
}
