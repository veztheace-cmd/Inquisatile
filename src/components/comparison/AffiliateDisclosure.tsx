import Link from "next/link";

/**
 * Affiliate disclosure note (PRD 9.4): shown near purchase links so
 * readers always know how outbound links work before clicking.
 */
export default function AffiliateDisclosure({ className = "" }: { className?: string }) {
  return (
    <p className={`text-xs leading-relaxed text-charcoal/60 ${className}`}>
      Some links may be affiliate links — if you buy through them, we may earn
      a small commission at no extra cost to you. This never affects our
      recommendations.{" "}
      <Link
        href="/affiliate-disclosure"
        className="focus-ring rounded font-semibold text-sage-dark underline-offset-2 hover:underline"
      >
        Read the full disclosure
      </Link>
      .
    </p>
  );
}
