import Link from "next/link";
import Container from "@/components/common/Container";

const footerColumns = [
  {
    heading: "Explore",
    links: [
      { href: "/discover", label: "Discover" },
      { href: "/compare", label: "Compare" },
      { href: "/guides", label: "Guides" },
    ],
  },
  {
    heading: "About",
    links: [
      { href: "/about", label: "About Inquisatile" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/affiliate-disclosure", label: "Affiliate Disclosure" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-charcoal text-ivory">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <p className="font-heading text-xl font-bold tracking-tight">
              Inquisatile
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ivory/70">
              Find something worth exploring. We help you discover what you
              didn&apos;t know you wanted.
            </p>
          </div>

          {footerColumns.map((column) => (
            <nav key={column.heading} aria-label={column.heading}>
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-amber">
                {column.heading}
              </p>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="focus-ring rounded text-sm text-ivory/80 transition-colors hover:text-amber"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 border-t border-ivory/10 pt-6">
          <p className="text-xs text-ivory/60">
            © {new Date().getFullYear()} Inquisatile. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
