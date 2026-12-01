
interface Review {
  text: string;
  rating: number;
  author: string;
  date?: string;
}

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <figure className="flex h-full min-w-0 flex-col rounded-xl border border-maroon/15 border-l-2 border-l-maroon bg-cream/50 p-5 [overflow-wrap:anywhere] sm:p-6">
      <div role="img" aria-label={`${review.rating} out of 5 stars`} className="mb-3 flex gap-1 text-flame-dark">
        {Array.from({ length: 5 }).map((_, i) => (
          <span aria-hidden="true" key={i} className="text-lg">
            {i < review.rating ? '★' : '☆'}
          </span>
        ))}
      </div>
      <blockquote className="mb-5 text-sm leading-relaxed text-main sm:text-base">
        &quot;{review.text}&quot;
      </blockquote>
      <figcaption className="mt-auto flex flex-col">
        <span className="font-manrope text-sm font-semibold text-main">
          {review.author}
        </span>
        {review.date && (
          <span className="mt-1 font-manrope text-xs text-main/75">
            {review.date}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
