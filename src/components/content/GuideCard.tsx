import Link from "next/link";
import Image from "next/image";
import ImagePlaceholder from "@/components/common/ImagePlaceholder";
import type { GuideMeta } from "@/lib/guides";

type GuideCardProps = {
  guide: GuideMeta;
  className?: string;
};

export default function GuideCard({ guide, className = "" }: GuideCardProps) {
  return (
    <article
      className={`focus-ring group flex h-full flex-col overflow-hidden rounded-2xl border border-charcoal/10 bg-white transition-shadow duration-200 hover:shadow-lg ${className}`}
    >
      <Link href={`/guides/${guide.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-sage/15">
          {guide.featuredImage ? (
            <Image
              src={guide.featuredImage}
              alt=""
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <ImagePlaceholder label={guide.title} />
          )}
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-amber-dark">
            Guide
          </p>
          <h3 className="mt-2 font-heading text-lg font-bold leading-snug text-charcoal transition-colors group-hover:text-sage-dark">
            {guide.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
            {guide.excerpt}
          </p>
          <p className="mt-auto pt-4 text-xs text-charcoal/50">
            {guide.readingTimeMinutes} min read
          </p>
        </div>
      </Link>
    </article>
  );
}
