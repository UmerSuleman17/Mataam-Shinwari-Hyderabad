import Image from 'next/image';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate grid min-h-[min(44rem,100svh)] place-items-center overflow-hidden bg-charcoal px-4 pt-[calc(var(--site-header-height)+2.5rem)] pb-[clamp(11rem,52vw,17rem)] sm:min-h-[min(52rem,100svh)] sm:py-[calc(var(--site-header-height)+2rem)]"
    >
      <div className="absolute inset-x-0 bottom-0 -z-10 aspect-[4/3] sm:aspect-[16/10] lg:inset-0 lg:aspect-auto">
        <Image
          src="/images/dum-pukht.jpeg"
          alt=""
          fill
          preload
          sizes="100vw"
          quality={85}
          className="food-photo"
        />
        <div className="absolute inset-0 bg-linear-to-b from-charcoal via-charcoal/35 to-charcoal/60 lg:from-charcoal/80 lg:via-charcoal/55 lg:to-charcoal/80" />
      </div>

      <div className="hero-copy flex max-w-3xl flex-col items-center text-center text-warm-white">
        <p className="font-manrope text-xs font-medium tracking-[0.2em] uppercase text-warm-white/85">
          Authentic Shinwari Cuisine
        </p>
        <h1 lang="ur" dir="rtl" className="mt-3 font-gulzar text-[clamp(2.5rem,8vw,5.5rem)] leading-[1.35]">
          ذائقہ روایت کا
        </h1>
        <p className="font-cormorant text-2xl italic leading-tight text-warm-white/90 sm:text-3xl">
          The Taste of Tradition
        </p>
        <a
          href="#story"
          className="mt-6 inline-flex min-h-12 items-center justify-center gap-3 border border-warm-white/55 bg-charcoal/45 px-5 text-xs font-semibold tracking-widest uppercase transition-colors hover:bg-warm-white hover:text-charcoal"
        >
          Discover Mataam <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
