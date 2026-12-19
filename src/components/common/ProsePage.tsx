"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/layout/Footer";
import Container from "@/components/common/Container";
import { siteConfig } from "@/lib/site";

type ProsePageProps = {
  /** Page title for <h1> and breadcrumb */
  title: string;
  /** Optional short intro before the main content */
  intro?: string;
  /** Markdown body content */
  markdown: string;
  /** Optional extra components after the main content */
  children?: React.ReactNode;
};

/**
 * Shared prose/article layout (reuses guide typography).
 * Breadcrumbs: Home > current page title.
 */
export default function ProsePage({ title, intro, markdown, children }: ProsePageProps) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Header with breadcrumb and title */}
        <header className="bg-ivory">
          <Container className="py-16 sm:py-20">
            <nav aria-label="Breadcrumb" className="text-sm text-charcoal/60">
              <Link href="/" className="focus-ring rounded hover:text-sage-dark">
                Home
              </Link>
              <span aria-hidden="true" className="mx-2">/</span>
              <span className="text-charcoal/80">{title}</span>
            </nav>

            {intro ? (
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-charcoal/70">
                {intro}
              </p>
            ) : null}

            <h1 className="mt-8 max-w-3xl font-heading text-4xl font-bold tracking-tight text-charcoal sm:text-5xl">
              {title}
            </h1>
          </Container>
        </header>

        {/* Markdown body */}
        <Container className="py-12 sm:py-16">
          <div className="guide-prose max-w-[65ch] space-y-6 text-base leading-relaxed text-charcoal/80 [&_a]:font-medium [&_a]:text-sage-dark [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-charcoal [&_blockquote]:border-l-4 [&_blockquote]:border-sage [&_blockquote]:bg-ivory [&_blockquote]:px-5 [&_blockquote]:py-4 [&_blockquote]:text-charcoal/80 [&_blockquote]:italic [&_h2]:mt-10 [&_h2]:font-heading [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-charcoal [&_h3]:mt-8 [&_h3]:font-heading [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-charcoal [&_li]:mt-1 [&_ol]:list-decimal [&_ol]:space-y-1 [&_ol]:pl-5 [&_p]:mt-0 [&_strong]:text-charcoal [&_table]:w-full [&_table]:border-collapse [&_table]:text-sm [&_td]:border [&_td]:border-charcoal/10 [&_td]:px-3 [&_td]:py-2 [&_th]:border [&_th]:border-charcoal/10 [&_th]:bg-ivory [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-heading [&_th]:font-semibold [&_th]:text-charcoal [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
          </div>

          {children}
        </Container>
      </main>
      <Footer />
    </div>
  );
}
