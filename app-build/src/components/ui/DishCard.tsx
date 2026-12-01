import Image from 'next/image';

interface Dish {
  urduName: string;
  englishName: string;
  description: string;
  image: string;
}

interface DishCardProps {
  dish: Dish;
}

export default function DishCard({ dish }: DishCardProps) {
  return (
    <article className="group flex h-full min-w-0 flex-col border-b border-maroon/20 pb-5">
      <div className="relative mb-3 aspect-[4/3] w-full overflow-hidden rounded-xl bg-charcoal">
        <Image
          src={dish.image}
          alt={dish.englishName}
          fill
          sizes="(min-width: 1280px) 390px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 94vw"
          quality={85}
          className="food-photo motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
        />
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="flex flex-col gap-0.5">
          <span className="self-start font-gulzar text-xl leading-[1.45] text-maroon" lang="ur" dir="rtl">{dish.urduName}</span>
          <span className="font-playfair text-lg font-semibold text-charcoal">{dish.englishName}</span>
        </h3>
        <p className="text-sm leading-relaxed text-main/80">
          {dish.description}
        </p>
      </div>
    </article>
  );
}
