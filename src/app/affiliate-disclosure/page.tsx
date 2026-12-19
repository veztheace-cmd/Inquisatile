import type { Metadata } from "next";
import ProsePage from "@/components/common/ProsePage";
import { siteConfig, metadataBase } from "@/lib/site";
import JsonLd from "@/components/seo/JsonLd";
import { websiteSchema } from "@/lib/schemas";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description:
    "How Inquisatile handles affiliate links and keeps recommendations independent. Last updated " + siteConfig.policyLastUpdated + ".",
  alternates: {
    canonical: new URL("/affiliate-disclosure", metadataBase).toString(),
  },
  openGraph: {
    title: "Affiliate Disclosure | Inquisatile",
    description:
      "How Inquisatile handles affiliate links and keeps recommendations independent.",
    url: new URL("/affiliate-disclosure", metadataBase).toString(),
    siteName: siteConfig.siteName,
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: siteConfig.siteName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Affiliate Disclosure | Inquisatile",
    description:
      "How Inquisatile handles affiliate links and keeps recommendations independent.",
    images: ["/opengraph-image.png"],
  },
  robots: { index: true, follow: true },
};

/* TODO: review before launch and update when analytics, newsletter or affiliate programs go live. */

const markdown = `
Inquisatile is supported in part by affiliate links. If you click a link
to a product or store and make a purchase, we may earn a commission, at
no additional cost to you.

## How it works

Links that earn us a commission are marked and appear near product
recommendations and comparisons. A link being affiliated does not change
the price you pay.

## Our editorial approach

Affiliate relationships do not decide what we recommend. We choose and
describe products based on usefulness to our readers, and we state
downsides as well as strengths. Prices and availability can change, so
check the seller's page before you buy.

## Sponsored content

If we ever publish sponsored content, it will be clearly labelled as
sponsored.

## Programs

[Placeholder: list affiliate programs and add any statement those
programs require, once approved.]

## Questions

Contact us using the details on our [Contact page](${siteConfig.siteUrl}/contact).

---

*Last updated: ${siteConfig.policyLastUpdated}*
`;

export default function AffiliateDisclosurePage() {
  return (
    <>
      <JsonLd data={websiteSchema(siteConfig.siteUrl, siteConfig.siteName)} />
      <ProsePage
        title="Affiliate Disclosure"
        intro="Inquisatile is supported in part by affiliate links. If you click a link to a product or store and make a purchase, we may earn a commission, at no additional cost to you."
        markdown={markdown}
      />
    </>
  );
}