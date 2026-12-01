import Image from 'next/image';
import SectionHeading from '@/components/ui/SectionHeading';

const galleryItems = [
  { src: '/images/dum-pukht.jpeg', name: 'Dum Pukht' },
  { src: '/images/peshawari-karahi.jpeg', name: 'Peshawari Karahi' },
  { src: '/images/gola-kabab.jpeg', name: 'Gola Kabab' },
  { src: '/images/white-karahi.jpeg', name: 'White Karahi' },
  { src: '/images/chicken-bihari.jpeg', name: 'Chicken Bihari' },
];

export default function FireToTable() {
  return (
    <section id="gallery" className="site-anchor site-section bg-charcoal">
      <div className="site-shell">
        <SectionHeading urduTitle="آگ سے دسترخوان تک" englishTitle="FROM FIRE TO TABLE" light />

        <div className="section-gap grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {galleryItems.map((item, index) => (
            <figure
              key={item.src}
              className={`group relative min-w-0 overflow-hidden rounded-lg bg-charcoal sm:rounded-xl ${
                index === 0 ? 'col-span-2 aspect-[16/10] lg:row-span-2 lg:aspect-auto' : 'aspect-[4/3]'
              }`}
            >
              <Image
                src={item.src}
                alt=""
                fill
                sizes={index === 0
                  ? '(min-width: 1280px) 600px, (min-width: 1024px) 47vw, 94vw'
                  : '(min-width: 1280px) 295px, (min-width: 1024px) 23vw, 46vw'}
                className="food-photo motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-charcoal to-transparent px-2.5 pt-6 pb-2.5 font-manrope text-xs font-semibold leading-tight text-warm-white sm:px-4 sm:pb-4 sm:text-sm">
                {item.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
