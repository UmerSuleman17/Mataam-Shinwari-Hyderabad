import { readMenu } from '@/lib/menu-store';

export const dynamic = 'force-dynamic';

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const catalog = await readMenu().catch(() => null);
  const photo = catalog?.catalog.photos?.find(entry => entry.id === id);
  const match = photo?.src.match(/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/);
  if (!match) return new Response('Menu photo not found.', { status: 404 });
  return new Response(Buffer.from(match[2], 'base64'), { headers: {
    'Content-Type': `image/${match[1]}`,
    'Cache-Control': 'public, max-age=3600',
    'X-Content-Type-Options': 'nosniff',
  } });
}
