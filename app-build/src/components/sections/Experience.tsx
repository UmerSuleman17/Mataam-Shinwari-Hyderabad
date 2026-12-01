import Image from 'next/image';
import SectionHeading from '@/components/ui/SectionHeading';

const experienceImages = [
  { src: '/images/chicken-tikka.jpeg', name: 'Chicken Tikka' },
  { src: '/images/malai-kabab.jpeg', name: 'Malai Kabab' },
  { src: '/images/chicken-cheese-handi.jpeg', name: 'Chicken Cheese Handi' },
  { src: '/images/peshawari-karahi.jpeg', name: 'Peshawari Karahi' },
];

export default function Experience() {
  return (
    <section className="site-section bg-cream paper-texture">
      <div className="site-shell">
        <SectionHeading urduTitle="صرف کھانا نہیں" englishTitle="MORE THAN A MEAL" />

        <div className="section-gap grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {experienceImages.map((image) => (
            <figure key={image.src} className="group relative aspect-[4/3] min-w-0 overflow-hidden rounded-lg bg-charcoal sm:rounded-xl">
              <Image
                src={image.src}
                alt=""
                fill
                sizes="(min-width: 1280px) 295px, (min-width: 1024px) 23vw, 46vw"
                className="food-photo motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-charcoal to-transparent px-2.5 pt-6 pb-2.5 text-center font-manrope text-xs font-semibold leading-tight text-warm-white sm:px-4 sm:pb-4 sm:text-sm">
                {image.name}
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="section-gap mx-auto max-w-2xl text-center font-cormorant text-2xl leading-snug text-main/85 italic sm:text-3xl">
          &quot;A place where families gather, conversations flow, and every meal becomes a memory worth keeping.&quot;
        </p>
      </div>
    </section>
  );
}
