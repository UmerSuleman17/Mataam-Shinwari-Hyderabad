interface SectionHeadingProps {
  urduTitle: string;
  englishTitle: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeading({
  urduTitle,
  englishTitle,
  centered = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={`flex flex-col ${centered ? 'items-center text-center' : 'items-start text-left'}`}
    >
      <h2 className="flex flex-col gap-1">
        <span
          lang="ur"
          dir="rtl"
          className={`font-gulzar text-3xl leading-[1.45] sm:text-4xl ${light ? 'text-flame-light' : 'text-maroon'}`}
        >
          {urduTitle}
        </span>
        <span
          className={`max-w-[25ch] text-balance font-playfair text-xl leading-tight tracking-wide sm:text-3xl ${light ? 'text-warm-white' : 'text-charcoal'}`}
        >
          {englishTitle}
        </span>
      </h2>
      <div aria-hidden="true" className="mt-4 h-px w-14 bg-flame/65 sm:w-20" />
    </div>
  );
}
