import SectionHeading from '@/components/ui/SectionHeading';
import { restaurantInfo } from '@/data/restaurant';
import { formatHours, type OpeningHours } from '@/lib/menu-catalog';
import { ArrowUpRight, Clock, MapPin, Phone } from 'lucide-react';

export default function VisitUs({ hours }: { hours: OpeningHours | null }) {
  return (
    <section id="visit" className="site-anchor site-section border-b border-warm-white/10 bg-charcoal">
      <div className="site-shell">
        <SectionHeading urduTitle="ہم سے ملیں" englishTitle="COME. SIT. EXPERIENCE." light />

        <div className="section-gap mx-auto max-w-4xl rounded-xl border border-warm-white/15 p-5 sm:p-8 lg:p-10">
          <h3 className="text-center font-playfair text-2xl text-warm-white sm:text-3xl">
            {restaurantInfo.name}
            <span className="mt-1 block font-gulzar text-xl leading-[1.45] text-flame-light" lang="ur" dir="rtl">
              {restaurantInfo.urduName}
            </span>
          </h3>

          <div className="mt-6 grid gap-5 border-y border-warm-white/15 py-6 text-sm leading-relaxed text-warm-white/80 sm:mt-8 sm:grid-cols-3 sm:gap-6">
            <div className="flex items-start gap-3 sm:flex-col sm:items-center sm:text-center">
              <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-flame-light" />
              <p>{restaurantInfo.address}</p>
            </div>
            <div className="flex items-start gap-3 sm:flex-col sm:items-center sm:text-center">
              <Clock aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-flame-light" />
              <div>
                {hours ? (
                  <>
                    <p className="font-semibold text-warm-white">Open daily</p>
                    <p>{formatHours(hours)}</p>
                  </>
                ) : <p>Call for opening hours.</p>}
              </div>
            </div>
            <div className="flex items-start gap-3 sm:flex-col sm:items-center sm:text-center">
              <Phone aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-flame-light" />
              <a
                href={`tel:${restaurantInfo.phone.replace(/[^0-9+]/g, '')}`}
                className="underline decoration-warm-white/40 underline-offset-4 hover:text-warm-white"
              >
                {restaurantInfo.phone}
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center gap-4 sm:mt-8">
            <a
              href={restaurantInfo.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-3 bg-flame-light px-5 font-manrope text-xs font-bold tracking-widest uppercase text-charcoal transition-colors hover:bg-warm-white"
            >
              Get directions
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
            <div className="flex flex-wrap justify-center gap-x-5">
              <a href={restaurantInfo.social.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm text-warm-white/80 underline decoration-warm-white/40 underline-offset-4 hover:text-warm-white">
                Instagram
              </a>
              <a href={restaurantInfo.social.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm text-warm-white/80 underline decoration-warm-white/40 underline-offset-4 hover:text-warm-white">
                Facebook
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
