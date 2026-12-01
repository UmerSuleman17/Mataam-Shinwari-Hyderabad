import SectionHeading from '@/components/ui/SectionHeading';
import ReviewCard from '@/components/ui/ReviewCard';
import GuestFeedback from '@/components/feedback/GuestFeedback';
import { reviews } from '@/data/reviews';
import { Star, StarHalf } from 'lucide-react';

export default function Reviews() {
  const displayedReviews = reviews.slice(0, 5);

  return (
    <section className="site-section bg-warm-white">
      <div className="site-shell">
        <SectionHeading
          urduTitle="ہمارے مہمان"
          englishTitle="WHAT OUR GUESTS SAY"
        />

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <span className="font-playfair text-4xl leading-none text-charcoal sm:text-5xl">4.3 <span className="font-manrope text-base text-main/70">/ 5</span></span>
          <div aria-hidden="true" className="flex gap-0.5 text-flame-dark">
            <Star className="size-5 fill-current" />
            <Star className="size-5 fill-current" />
            <Star className="size-5 fill-current" />
            <Star className="size-5 fill-current" />
            <StarHalf className="size-5 fill-current" />
          </div>
          <span className="text-sm text-main/75">100+ reviews</span>
        </div>

        <div className="section-gap grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6 lg:[&>:nth-child(4)]:col-start-2">
          {displayedReviews.map((review) => (
            <div key={review.id} className="min-w-0 lg:col-span-2">
              <ReviewCard review={review} />
            </div>
          ))}
        </div>
        <GuestFeedback />
      </div>
    </section>
  );
}
