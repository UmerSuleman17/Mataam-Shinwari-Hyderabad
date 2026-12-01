import Image from 'next/image';
import SectionHeading from '@/components/ui/SectionHeading';

export default function BrandIntro() {
  return (
    <section id="story" className="site-anchor site-section bg-cream paper-texture">
      <div className="site-shell">
        <SectionHeading 
          urduTitle="ہماری کہانی" 
          englishTitle="A TASTE ROOTED IN TRADITION" 
        />

        <div className="section-gap mx-auto grid max-w-5xl items-center gap-6 md:grid-cols-2 md:gap-12 lg:gap-16">
          <div className="space-y-4">
            <p className="font-cormorant text-2xl leading-snug text-main md:text-3xl">
              At Mataam Shinwari, every dish tells a story of tradition. Rooted in the rich culinary heritage of Shinwari cuisine, we bring the authentic flavours of the frontier to the heart of Hyderabad.
            </p>
            <p className="text-sm leading-relaxed text-main/80 sm:text-base">
              From our signature Peshawari Karahi prepared over open flames to our slow-cooked Dum Pukht, every recipe is a tribute to generations of culinary mastery. We don&apos;t just serve food &mdash; we serve an experience.
            </p>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-charcoal">
            <Image
              src="/images/peshawari-karahi.jpeg"
              alt="Peshawari Karahi"
              fill
              sizes="(min-width: 1120px) 480px, (min-width: 768px) 45vw, 94vw"
              quality={85}
              className="food-photo"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
