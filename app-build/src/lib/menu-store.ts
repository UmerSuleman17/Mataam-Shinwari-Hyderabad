import { join } from 'node:path';
import { getStore } from '@netlify/blobs';
import { fullMenu } from '@/data/full-menu';
import { restaurantInfo } from '@/data/restaurant';
import { seedCatalog, type MenuSnapshot, type MenuStore } from './menu-catalog';
import { fileMenuStore } from './menu-file-store';

export function menuStore(): MenuStore | null {
  const storeName = process.env.MENU_STORE_NAME;
  if (!storeName) {
    return process.env.NODE_ENV === 'development' ? fileMenuStore(join(process.cwd(), '.mataam')) : null;
  }
  if (!/^[a-zA-Z0-9_-]{1,64}$/.test(storeName)) throw new Error('Invalid menu store name');
  const store = getStore(storeName);

  return {
    async read() {
      const record = await store.getWithMetadata('catalog', { type: 'json', consistency: 'strong' });
      if (!record) return null;
      if (!record.etag) throw new Error('Menu version is missing');
      return { version: record.etag, catalog: record.data };
    },
    async save(version, catalog) {
      const conditions = version === 'initial' ? { onlyIfNew: true } : { onlyIfMatch: version };
      return (await store.setJSON('catalog', catalog, conditions)).modified;
    },
  };
}

export async function readMenu(store = menuStore()): Promise<MenuSnapshot> {
  return (await store?.read()) ?? {
    version: 'initial',
    catalog: seedCatalog(fullMenu, restaurantInfo.hours),
  };
}
