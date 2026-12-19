"use client";

import { useState } from "react";
import type { FormEvent } from "react";

type NewsletterFormProps = {
  className?: string;
};

/**
 * UI-only newsletter signup. No submission logic yet — wired to a provider later.
 */
export default function NewsletterForm({ className = "" }: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <p
        role="status"
        className={`rounded-2xl border border-sage/40 bg-sage/10 px-6 py-4 text-sm font-medium text-charcoal ${className}`}
      >
        Thanks — you&apos;re on the list. (Demo only: nothing was sent yet.)
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex w-full flex-col gap-3 sm:flex-row ${className}`}
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="you@example.com"
        className="focus-ring min-w-0 flex-1 rounded-full border border-charcoal/15 bg-white px-5 py-3 text-base text-charcoal shadow-sm transition-colors placeholder:text-charcoal/40 focus:border-sage focus:outline-none"
      />
      <button
        type="submit"
        className="focus-ring shrink-0 rounded-full bg-amber px-6 py-3 font-heading text-sm font-semibold text-charcoal transition-colors hover:bg-charcoal hover:text-ivory"
      >
        Subscribe
      </button>
    </form>
  );
}
