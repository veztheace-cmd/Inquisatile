import type { Metadata } from "next";
import ProsePage from "@/components/common/ProsePage";
import { siteConfig, metadataBase } from "@/lib/site";
import JsonLd from "@/components/seo/JsonLd";
import { websiteSchema } from "@/lib/schemas";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Inquisatile — questions, corrections, topic suggestions and feedback are welcome.",
  alternates: {
    canonical: new URL("/contact", metadataBase).toString(),
  },
  openGraph: {
    title: "Contact | Inquisatile",
    description:
      "Get in touch with Inquisatile — questions, corrections, topic suggestions and feedback are welcome.",
    url: new URL("/contact", metadataBase).toString(),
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
    title: "Contact | Inquisatile",
    description:
      "Get in touch with Inquisatile — questions, corrections, topic suggestions and feedback are welcome.",
    images: ["/opengraph-image.png"],
  },
  robots: { index: true, follow: true },
};

const markdown = `
We would love to hear from you: questions, corrections, suggestions for
topics, or feedback on the site.

**Email:** [${siteConfig.contactEmail}](mailto:${siteConfig.contactEmail})

We read every message and aim to reply within a few working days. If you
spot an error in a guide or comparison, please tell us which page it is
on so we can fix it quickly. We do not review products in exchange for
payment, and sponsored content is always clearly labelled.
`;

export default function ContactPage() {
  return (
    <>
      <JsonLd data={websiteSchema(siteConfig.siteUrl, siteConfig.siteName)} />
      <ProsePage
        title="Contact"
        intro="We would love to hear from you: questions, corrections, suggestions for topics, or feedback on the site."
        markdown={markdown}
      />
    </>
  );
}