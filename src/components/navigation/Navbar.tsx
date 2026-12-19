"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Container from "@/components/common/Container";

type NavLink = {
  href: string;
  label: string;
};

/** Primary navigation per PRD section 7. "Home" is the logo link. */
const navLinks: NavLink[] = [
  { href: "/discover", label: "Discover" },
  { href: "/compare", label: "Compare" },
  { href: "/guides", label: "Guides" },
];

/**
 * Context-aware Search item (PRD 9.5):
 * - homepage → focus the hero search input
 * - /discover → focus the explorer's search input
 * - elsewhere → link to /discover (which hosts search)
 */
function SearchNavLink({
  onHomepage,
  onDiscover,
  onActivate,
  mobile = false,
}: {
  onHomepage: boolean;
  onDiscover: boolean;
  onActivate: () => void;
  mobile?: boolean;
}) {
  const targetId = onHomepage ? "hero-search-input" : "discover-search";

  const base = mobile
    ? "focus-ring block rounded px-2 py-3 font-heading text-base font-semibold text-charcoal transition-colors hover:text-sage"
    : "focus-ring rounded text-sm font-medium text-charcoal/80 transition-colors hover:text-sage";

  if (onHomepage || onDiscover) {
    return (
      <a
        href={onHomepage ? "#hero-search" : "#discover-search"}
        className={base}
        onClick={(event) => {
          event.preventDefault();
          document.getElementById(targetId)?.focus();
          onActivate();
        }}
      >
        Search
      </a>
    );
  }

  return (
    <Link href="/discover" className={base} onClick={onActivate}>
      Search
    </Link>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const onHomepage = pathname === "/";
  const onDiscover = pathname === "/discover";

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-charcoal/10 bg-ivory/90 backdrop-blur">
      <Container>
        <nav
          aria-label="Main navigation"
          className="flex h-16 items-center justify-between"
        >
          <Link
            href="/"
            className="focus-ring rounded font-heading text-xl font-bold tracking-tight text-charcoal"
            onClick={closeMenu}
          >
            Inquisatile
          </Link>

          {/* Desktop navigation */}
          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={pathname.startsWith(link.href) ? "page" : undefined}
                  className="focus-ring rounded text-sm font-medium text-charcoal/80 transition-colors hover:text-sage"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <SearchNavLink onHomepage={onHomepage} onDiscover={onDiscover} onActivate={closeMenu} />
            </li>
          </ul>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="focus-ring rounded p-2 text-charcoal md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </nav>
      </Container>

      {/* Mobile menu */}
      {menuOpen ? (
        <div id="mobile-menu" className="border-t border-charcoal/10 md:hidden">
          <Container>
            <ul className="flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="focus-ring block rounded px-2 py-3 font-heading text-base font-semibold text-charcoal transition-colors hover:text-sage"
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <SearchNavLink
                  onHomepage={onHomepage}
                  onDiscover={onDiscover}
                  onActivate={closeMenu}
                  mobile
                />
              </li>
            </ul>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
