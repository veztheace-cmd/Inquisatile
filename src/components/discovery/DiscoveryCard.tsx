import Link from "next/link";
import Image from "next/image";
import ImagePlaceholder from "@/components/common/ImagePlaceholder";

type DiscoveryCardProps = {
  title: string;
  href: string;
  description?: string;
  imageUrl?: string;
  tag?: string;
  contentType?: string;
  className?: string;
};

export default function DiscoveryCard({
  title,
  href,
  description,
  imageUrl,
  tag,
  contentType,
  className = "",
}: DiscoveryCardProps) {
  return (
    <article
      className={`focus-ring group flex h-full flex-col overflow-hidden rounded-2xl border border-charcoal/10 bg-white transition-shadow duration-200 hover:shadow-lg ${className}`}
    >
      <Link href={href} className="flex h-full flex-col">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-sage/15">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt=""
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <ImagePlaceholder label={title} />
          )}
          {tag ? (
            <span className="absolute left-4 top-4 rounded-full bg-charcoal/85 px-3 py-1 font-heading text-xs font-semibold text-ivory backdrop-blur">
              {tag}
            </span>
          ) : null}
        </div>
        <div className="flex flex-1 flex-col p-6">
          {contentType ? (
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-amber-dark">
              {contentType}
            </p>
          ) : null}
          <h3 className="mt-2 font-heading text-lg font-bold leading-snug text-charcoal transition-colors group-hover:text-sage">
            {title}
          </h3>
          {description ? (
            <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
              {description}
            </p>
          ) : null}
        </div>
      </Link>
    </article>
  );
}
