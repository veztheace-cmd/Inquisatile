import type { Metadata } from "next";
import ProsePage from "@/components/common/ProsePage";
import { siteConfig, metadataBase } from "@/lib/site";
import JsonLd from "@/components/seo/JsonLd";
import { websiteSchema } from "@/lib/schemas";

export const metadata: Metadata = {
  title: "About Inquisatile",
  description:
    "Inquisatile helps curious people discover hobbies, books, games and gear they might not have found on their own, with honest guides and comparisons.",
  alternates: {
    canonical: new URL("/about", metadataBase).toString(),
  },
  openGraph: {
    title: "About Inquisatile | Inquisatile",
    description:
      "Inquisatile helps curious people discover hobbies, books, games and gear they might not have found on their own, with honest guides and comparisons.",
    url: new URL("/about", metadataBase).toString(),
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
    title: "About Inquisatile | Inquisatile",
    description:
      "Inquisatile helps curious people discover hobbies, books, games and gear they might not have found on their own, with honest guides and comparisons.",
    images: ["/opengraph-image.png"],
  },
  robots: { index: true, follow: true },
};

const markdown = `
Inquisatile is a place to explore. We help curious people discover
hobbies, books, games and gear they might not have found on their own,
and make clearer decisions when they are ready to buy.

## What we do

We publish discoveries, guides and side-by-side comparisons across three
areas: Create & Capture (photography, art and design), Read & Discover
(books, e-readers and reading habits) and Play & Explore (games and
gaming gear). We add new topics only when the existing ones have enough
useful content.

## How we work

We write for beginners and curious people, in plain language. We separate
facts, like specifications, from opinion, which we label as our take. We
update articles when information changes, and we show prices only with a
currency and the date we checked them.

## Independence

Some pages contain affiliate links, which means we may earn a commission
if you buy through them, at no extra cost to you. This never decides what
we recommend. Read our [Affiliate Disclosure](${siteConfig.siteUrl}/affiliate-disclosure) for details.

## Get in touch

Questions, corrections and suggestions are welcome. See the [Contact page](${siteConfig.siteUrl}/contact).
`;

export default function AboutPage() {
  return (
    <>
      <JsonLd data={websiteSchema(siteConfig.siteUrl, siteConfig.siteName)} />
      <ProsePage
        title="About Inquisatile"
        intro="Inquisatile is a place to explore. We help curious people discover hobbies, books, games and gear they might not have found on their own, and make clearer decisions when they are ready to buy."
        markdown={markdown}
      />
    </>
  );
}