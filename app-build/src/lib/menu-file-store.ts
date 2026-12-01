import { randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { MenuSnapshot, MenuStore } from './menu-catalog';

const processState = globalThis as typeof globalThis & { mataamMenusWriting?: Set<string> };
const writes = processState.mataamMenusWriting ??= new Set();

export function fileMenuStore(directory: string): MenuStore {
  const path = join(directory, 'menu.json');
  async function read(): Promise<MenuSnapshot | null> {
    try {
      return JSON.parse(await readFile(path, 'utf8'));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null;
      throw error;
    }
  }

  return {
    read,
    async save(version, catalog) {
      // shortcut: the local store assumes one Next.js dev server per checkout; use shared storage for multiple processes.
      if (writes.has(path)) return false;
      writes.add(path);
      const nextVersion = randomUUID();
      const temporaryPath = join(directory, `menu-${nextVersion}.tmp`);
      try {
        if (((await read())?.version ?? 'initial') !== version) return false;
        await mkdir(directory, { recursive: true });
        await writeFile(temporaryPath, JSON.stringify({ version: nextVersion, catalog }), { flag: 'wx' });
        await rename(temporaryPath, path);
        return true;
      } finally {
        writes.delete(path);
        await rm(temporaryPath, { force: true });
      }
    },
  };
}
