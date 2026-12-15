"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Logo } from "@/components/Logo";
import { navLinks } from "@/content/site-content";
import { site } from "@/lib/data";

export function Header() {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Escape closes the drawer and returns focus to the toggle; widening past the breakpoint closes it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 1001px)");
    const onChange = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [open]);

  return (
    <header>
      {/* Top bar */}
      <div className="bg-navy-900 text-caption text-mist-100">
        <Container className="flex h-10 items-center justify-between">
          <span>{site.address}</span>
          <span className="max-tablet:hidden">
            {site.hours} · WhatsApp {site.phone} · {site.email}
          </span>
        </Container>
      </div>

      {/* Navigation */}
      <nav aria-label="Main" className="relative border-b border-sand-200 bg-cream-50">
        <Container className="flex h-[84px] items-center justify-between gap-4">
          <Logo />
          <ul className="flex gap-[30px] text-body font-medium max-tablet:hidden">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-ink-900 no-underline hover:text-ocean-600">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <Button href="/#book" size="nav" className="max-mobile:hidden">
              Book now
            </Button>
            <button
              ref={toggleRef}
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls={menuId}
              onClick={() => setOpen((v) => !v)}
              className="hidden size-11 cursor-pointer items-center justify-center rounded-pill border-[1.5px] border-navy-900 text-navy-900 max-tablet:inline-flex"
            >
              {open ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
            </button>
          </div>
        </Container>

        {/* Full-width drawer, below 1000px */}
        {open && (
          <div
            id={menuId}
            className="absolute inset-x-0 top-full z-50 border-b border-sand-200 bg-cream-50 shadow-sidebar tablet:hidden"
          >
            <Container className="py-4">
              <ul className="flex flex-col">
                {navLinks.map((link) => (
                  <li key={link.href} className="border-b border-sand-200 last:border-b-0">
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-12 items-center text-[17px] font-medium text-ink-900 no-underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Button href="/#book" className="mt-3 w-full mobile:hidden" onClick={() => setOpen(false)}>
                Book now
              </Button>
            </Container>
          </div>
        )}
      </nav>
    </header>
  );
}
