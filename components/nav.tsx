"use client";

import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { href: "/work", label: "Work" },
  { href: "/software", label: "Software" },
  { href: "/#services", label: "Services" },
  { href: "/#founder", label: "Founder" },
  { href: "/#audit", label: "Audit" },
  { href: "/#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled
          ? "bg-paper/85 backdrop-blur-md shadow-[0_1px_0_0_rgba(0,0,0,0.06)]"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between sm:h-20">
        <a
          href="/"
          className="font-display text-lg font-black tracking-tightish"
        >
          Ronzo Marketing Group
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-ink/70 transition hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a href="/#audit" className="btn-primary">
            Book AI Audit
          </a>
        </div>

        <button
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15"
        >
          <span className="sr-only">Toggle menu</span>
          <span className="space-y-1.5">
            <span className="block h-0.5 w-5 bg-ink" />
            <span className="block h-0.5 w-5 bg-ink" />
          </span>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-ink/10 bg-paper">
          <div className="container-x flex flex-col gap-4 py-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-base font-semibold text-ink/80"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/#audit"
              onClick={() => setOpen(false)}
              className="btn-primary mt-2 w-full"
            >
              Book AI Audit
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
