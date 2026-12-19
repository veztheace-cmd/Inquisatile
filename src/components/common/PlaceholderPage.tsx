import Link from "next/link";
import Container from "@/components/common/Container";

type PlaceholderPageProps = {
  title: string;
  intro: string;
};

/**
 * Shared "coming soon" page shell for routes that exist so navigation does
 * not 404, but whose real content is built in a later step.
 */
export default function PlaceholderPage({ title, intro }: PlaceholderPageProps) {
  return (
    <main className="flex-1">
      <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="font-heading text-xs font-semibold uppercase tracking-[0.25em] text-sage">
          Coming soon
        </p>
        <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-charcoal/70">
          {intro}
        </p>
        <Link
          href="/"
          className="focus-ring mt-10 inline-flex items-center rounded-full bg-charcoal px-6 py-3 font-heading text-sm font-semibold text-ivory transition-colors hover:bg-sage"
        >
          Back to the homepage
        </Link>
      </Container>
    </main>
  );
}
