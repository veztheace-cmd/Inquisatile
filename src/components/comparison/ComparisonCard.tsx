import Link from "next/link";
import ImagePlaceholder from "@/components/common/ImagePlaceholder";

type ComparisonCardProps = {
  title: string;
  href: string;
  summary?: string;
  optionLabels: [string, string];
  className?: string;
};

export default function ComparisonCard({
  title,
  href,
  summary,
  optionLabels,
  className = "",
}: ComparisonCardProps) {
  const [optionA, optionB] = optionLabels;

  return (
    <article
      className={`focus-ring group flex h-full flex-col rounded-2xl border border-charcoal/10 bg-white p-6 transition-shadow duration-200 hover:shadow-lg ${className}`}
    >
      <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-amber-dark">
        Comparison
      </p>
      <h3 className="mt-2 font-heading text-lg font-bold leading-snug text-charcoal">
        <Link href={href} className="focus-ring rounded transition-colors hover:text-sage-dark">
          {title}
        </Link>
      </h3>
      {summary ? (
        <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{summary}</p>
      ) : null}

      <div className="mt-6 flex items-stretch gap-3">
        <div className="flex flex-1 items-center justify-center rounded-xl bg-ivory px-4 py-5 text-center">
          <ImagePlaceholder label={optionA} className="min-h-14 rounded-lg bg-transparent" />
        </div>
        <span
          aria-hidden="true"
          className="self-center font-heading text-sm font-bold uppercase text-charcoal/40"
        >
          vs
        </span>
        <div className="flex flex-1 items-center justify-center rounded-xl bg-ivory px-4 py-5 text-center">
          <ImagePlaceholder label={optionB} className="min-h-14 rounded-lg bg-transparent" />
        </div>
      </div>

      <Link
        href={href}
        className="focus-ring mt-auto inline-flex items-center gap-2 self-start rounded pt-6 font-heading text-sm font-semibold text-sage-dark transition-colors hover:text-charcoal"
      >
        See the comparison
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
          →
        </span>
      </Link>
    </article>
  );
}
