import Image from 'next/image';
import { signatureDishes } from '@/data/dishes';
import { menuCategories } from '@/data/categories';
import { restaurantInfo } from '@/data/restaurant';
import type { MenuCatalog } from '@/lib/menu-catalog';

export default function MenuContent({ catalog }: { catalog: MenuCatalog | null }) {
  const categories = (catalog?.categories ?? [])
    .map(category => ({ ...category, items: category.items.filter(item => item.visible) }))
    .filter(category => category.items.length > 0);

  return (
    <div className="site-shell site-section max-w-6xl">
      {!!catalog?.photos?.length && (
        <section aria-labelledby="picture-menu-heading" className="mb-12">
          <h2 id="picture-menu-heading" className="text-center font-playfair text-3xl text-charcoal">Picture Menu</h2>
          <p className="mt-2 text-center text-sm text-main/75">Select a photo to view it at full size.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {catalog.photos.map((photo, index) => (
              <a key={photo.id} href={`/menu/photo/${photo.id}`} target="_blank" rel="noopener noreferrer" aria-label={`Open menu photo ${index + 1} at full size`} className="overflow-hidden rounded-xl border border-maroon/15 bg-warm-white p-2">
                {/* Uploaded menu pages have varying dimensions and must remain fully legible. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/menu/photo/${photo.id}`} alt={`Printed menu page ${index + 1}`} className="h-auto w-full rounded-lg" />
              </a>
            ))}
          </div>
        </section>
      )}
      <section aria-labelledby="full-menu-heading">
        <h2 id="full-menu-heading" className="sr-only">Menu and prices</h2>
        {categories.length ? (
          <>
            <p className="text-center text-sm text-main/75 sm:text-base">Prices in PKR, excluding tax.</p>
            <nav aria-label="Menu categories" className="mt-5 flex flex-wrap justify-center gap-2 sm:mt-6">
              {categories.map(category => (
                <a key={category.id} href={`#menu-category-${category.id}`} className="inline-flex min-h-11 items-center rounded-full border border-maroon/30 px-3 text-sm font-medium text-maroon transition-colors hover:bg-maroon hover:text-warm-white sm:px-4">
                  {category.name}
                </a>
              ))}
            </nav>
            <div className="section-gap gap-12 lg:columns-2">
              {categories.map(category => (
                <section key={category.id} id={`menu-category-${category.id}`} className="mb-8 break-inside-avoid scroll-mt-[calc(var(--site-header-height)+1rem)] sm:mb-10">
                  <h3 className="border-b border-maroon/25 pb-3 font-playfair text-2xl text-maroon">{category.name}</h3>
                  <ul className="divide-y divide-charcoal/10">
                    {category.items.map(item => (
                      <li key={item.id} className="flex items-baseline justify-between gap-3 py-3 text-sm leading-snug sm:gap-5 sm:text-base">
                        <span className="min-w-0 text-charcoal">{item.name}</span>
                        <span className="max-w-[54%] shrink-0 text-right font-medium text-maroon tabular-nums">{item.price}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </>
        ) : (
          <p className="text-center text-main/80">
            <a className="text-maroon underline underline-offset-4" href={`tel:${restaurantInfo.phone.replace(/[^0-9+]/g, '')}`}>Call us</a> for current dishes and prices.
          </p>
        )}
      </section>
      <section aria-labelledby="signature-selection-heading" className="mt-8 border-t border-maroon/20 pt-10 sm:mt-12 sm:pt-14">
        <h2 id="signature-selection-heading" className="text-center font-playfair text-3xl text-charcoal">Signature Selection</h2>
        <div className="section-gap grid gap-9 sm:gap-12 lg:gap-16">
          {signatureDishes.map((dish, index) => (
            <article key={dish.id} className="group grid items-center gap-4 md:grid-cols-2 md:gap-9 lg:gap-14">
              <div className={`relative aspect-[4/3] overflow-hidden rounded-xl bg-charcoal ${index % 2 ? 'md:order-2' : ''}`}>
                <Image
                  src={dish.image}
                  alt={dish.englishName}
                  fill
                  sizes="(min-width: 1152px) 520px, (min-width: 768px) 45vw, 94vw"
                  className="food-photo motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
                  quality={85}
                />
              </div>
              <div className="space-y-3">
                <h3 className="flex flex-col">
                  <span className="self-start font-gulzar text-2xl leading-[1.45] text-maroon md:text-3xl" lang="ur" dir="rtl">
                    {dish.urduName}
                  </span>
                  <span className="font-playfair text-xl font-semibold text-charcoal md:text-2xl">{dish.englishName}</span>
                </h3>
                <p className="text-sm leading-relaxed text-main/80 sm:text-base">{dish.description}</p>
                <p className="w-fit rounded-full border border-maroon/15 bg-maroon/5 px-3 py-1 font-manrope text-xs font-semibold tracking-wider uppercase text-maroon">
                  {menuCategories.find(category => category.id === dish.category)?.englishName || dish.category}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
