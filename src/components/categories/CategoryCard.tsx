import Link from "next/link";
import Image from "next/image";
import ImagePlaceholder from "@/components/common/ImagePlaceholder";

type CategoryCardProps = {
  name: string;
  href: string;
  description?: string;
  imageUrl?: string;
  className?: string;
};

export default function CategoryCard({
  name,
  href,
  description,
  imageUrl,
  className = "",
}: CategoryCardProps) {
  return (
    <Link
      href={href}
      className={`focus-ring group block overflow-hidden rounded-2xl border border-charcoal/10 bg-white transition-shadow duration-200 hover:shadow-lg ${className}`}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-sage/15 rounded-t-2xl">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <ImagePlaceholder label={name} />
        )}
      </div>
      <div className="border-t border-charcoal/10 px-6 py-6">
        <h3 className="font-heading text-lg font-bold text-charcoal transition-colors group-hover:text-sage">
          {name}
        </h3>
        {description ? (
          <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
            {description}
          </p>
        ) : null}
      </div>
    </Link>
  );
}