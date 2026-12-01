import type { Metadata } from 'next';
import Image from 'next/image';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import MenuContent from '@/components/sections/MenuContent';
import { readMenu } from '@/lib/menu-store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Menu | Mataam Shinwari',
  description: 'Explore the Mataam Shinwari menu, from karahi and mandi to BBQ, drinks and desserts.',
};

export default async function MenuPage() {
  const menu = await readMenu().catch(() => null);
  return (
    <div className="bg-cream min-h-screen">
      <Navbar />
      
      <main id="main-content" tabIndex={-1}>
        <section className="relative isolate grid min-h-[20rem] place-items-center overflow-hidden bg-charcoal px-4 pt-[calc(var(--site-header-height)+2rem)] pb-8 sm:min-h-[24rem]">
          <div className="absolute inset-x-0 bottom-0 -z-10 aspect-[4/3] sm:inset-0 sm:aspect-auto">
            <Image src="/images/white-karahi.jpeg" alt="" fill preload sizes="100vw" className="food-photo opacity-45" />
            <div className="absolute inset-0 bg-linear-to-b from-charcoal/75 via-charcoal/40 to-charcoal" />
          </div>

          <div className="flex flex-col items-center text-center text-warm-white">
            <h1 className="flex flex-col items-center gap-1">
              <span lang="ur" dir="rtl" className="font-gulzar text-4xl leading-[1.45] sm:text-5xl">ہمارے خاص پکوان</span>
              <span className="font-playfair text-xl tracking-widest uppercase sm:text-2xl">Our Menu</span>
            </h1>
            <div aria-hidden="true" className="mt-5 h-px w-16 bg-flame-light" />
          </div>
        </section>

        <MenuContent catalog={menu?.catalog ?? null} />
      </main>

      <Footer />
    </div>
  );
}
