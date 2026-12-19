"use client";

/**
 * Client component to render JSON-LD structured data.
 * Schemas are imported from @/lib/schemas (shared module).
 */

type JsonLdProps = {
  /** JSON-LD object to render */
  data: Record<string, unknown>;
};

/** Renders JSON-LD in a script tag. */
export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}