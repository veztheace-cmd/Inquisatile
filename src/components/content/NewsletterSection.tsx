import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import NewsletterForm from "@/components/content/NewsletterForm";

/**
 * "The Curious List" newsletter section (PRD section 9.6).
 * UI only for now — no submission backend until the newsletter lands in MVP.
 */
export default function NewsletterSection() {
  return (
    <section aria-labelledby="newsletter-heading" className="bg-charcoal">
      <Container className="py-20 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.25em] text-amber">
            The Curious List
          </p>
          <h2
            id="newsletter-heading"
            className="mt-3 font-heading text-3xl font-bold tracking-tight text-ivory sm:text-4xl"
          >
            One email, now and then.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ivory/70">
            New discoveries and honest comparisons, delivered quietly. No
            noise, no spam — unsubscribe any time.
          </p>
          <NewsletterForm className="mx-auto mt-8 max-w-xl" />
        </div>
      </Container>
    </section>
  );
}
