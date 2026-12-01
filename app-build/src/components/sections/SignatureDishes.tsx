import Link from 'next/link';
import SectionHeading from '@/components/ui/SectionHeading';
import DishCard from '@/components/ui/DishCard';
import { signatureDishes } from '@/data/dishes';

export default function SignatureDishes() {
  const displayedDishes = signatureDishes.slice(0, 6);

  return (
    <section className="site-section bg-beige/30">
      <div className="site-shell">
        <SectionHeading
          urduTitle="ہمارے خاص پکوان"
          englishTitle="SIGNATURE DISHES"
        />
        
        <div className="section-gap grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
          {displayedDishes.map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>

        <div className="section-gap text-center">
          <Link
            href="/menu"
            className="inline-flex min-h-11 items-center border-b border-maroon/30 font-manrope text-sm font-semibold tracking-widest uppercase text-maroon transition-colors hover:border-maroon hover:text-maroon-dark"
          >
            View Full Menu →
          </Link>
        </div>
      </div>
    </section>
  );
}
