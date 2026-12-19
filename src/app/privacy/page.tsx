import type { Metadata } from "next";
import ProsePage from "@/components/common/ProsePage";
import { siteConfig, metadataBase } from "@/lib/site";
import JsonLd from "@/components/seo/JsonLd";
import { websiteSchema } from "@/lib/schemas";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Inquisatile handles your data and protects your privacy. We aim to collect as little personal information as possible.",
  alternates: {
    canonical: new URL("/privacy", metadataBase).toString(),
  },
  openGraph: {
    title: "Privacy Policy | Inquisatile",
    description:
      "How Inquisatile handles your data and protects your privacy. We aim to collect as little personal information as possible.",
    url: new URL("/privacy", metadataBase).toString(),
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
    title: "Privacy Policy | Inquisatile",
    description:
      "How Inquisatile handles your data and protects your privacy. We aim to collect as little personal information as possible.",
    images: ["/opengraph-image.png"],
  },
  robots: { index: true, follow: true },
};

/* TODO: review before launch and update when analytics, newsletter or affiliate programs go live. */

const markdown = `
This policy explains what information Inquisatile collects and how we
use it. We aim to collect as little personal information as possible.

## What we collect

- Information you send us, such as your name and email address if you
  contact us.
- Basic technical information collected automatically, such as browser
  type, device type, pages visited and approximate location, through our
  hosting provider's logs.

## What we do not collect

We do not currently offer accounts or payments, and we do not sell
personal information.

## How we use information

To respond to messages, keep the site secure and working, and understand
how people use the site so we can improve it.

## Analytics and cookies

We may use privacy-conscious analytics to understand which pages are
useful. If we use cookies, we will explain them here and, where required,
ask for consent.

## Affiliate links and third parties

When you follow a link to another site, including affiliate links, that
site has its own privacy policy and may use cookies. We are not
responsible for their practices.

## Newsletter

If we offer a newsletter, we will collect your email address only with
your consent and you will be able to unsubscribe at any time.

## Data sharing and retention

We share data only with service providers that help us run the site
(such as hosting) and where required by law. We keep personal
information only as long as needed for the purposes above.

## Your rights

Depending on where you live, you may have rights to access, correct or
delete your personal information. Contact us to make a request.

## Children

The site is not directed at children under 13.

## Changes

We may update this policy and will change the date above when we do.

## Contact

See the [Contact page](${siteConfig.siteUrl}/contact).

---

*Last updated: ${siteConfig.policyLastUpdated}*
`;

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={websiteSchema(siteConfig.siteUrl, siteConfig.siteName)} />
      <ProsePage
        title="Privacy Policy"
        intro="This policy explains what information Inquisatile collects and how we use it. We aim to collect as little personal information as possible."
        markdown={markdown}
      />
    </>
  );
}