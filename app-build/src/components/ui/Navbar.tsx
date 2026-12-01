"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/#hero" },
  { label: "Our Story", href: "/#story" },
  { label: "Menu", href: "/menu" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Visit Us", href: "/#visit" },
];

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isScrolled = useSyncExternalStore(subscribeToScroll, () => window.scrollY > 32, () => false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const showSolidBg = isScrolled || !isHome;

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) dialogRef.current?.close();
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-cream focus:text-charcoal focus:px-4 focus:py-3">
        Skip to main content
      </a>
      <header className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-250 motion-reduce:transition-none ${
        showSolidBg
          ? "border-charcoal/10 bg-cream text-charcoal"
          : "border-warm-white/15 bg-charcoal/85 text-warm-white"
      }`}>
        <nav aria-label="Main navigation" className="site-shell flex h-[var(--site-header-height)] items-center justify-between gap-5">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/logo.jpeg"
              alt=""
              width={48}
              height={48}
              className="size-10 shrink-0 rounded-full lg:size-12"
            />
            <span className="font-playfair text-sm tracking-widest uppercase sm:text-base">
              Mataam Shinwari
            </span>
          </Link>

          <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={isHome && href.startsWith("/#") ? href.slice(1) : href}
                  aria-current={pathname === href ? "page" : undefined}
                  className="inline-flex min-h-11 items-center font-manrope text-xs font-semibold tracking-widest uppercase underline-offset-8 hover:underline aria-[current=page]:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => {
              dialogRef.current?.showModal();
              setIsMobileOpen(true);
            }}
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-current/10 lg:hidden"
            aria-expanded={isMobileOpen}
            aria-controls="site-menu"
            aria-haspopup="dialog"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </nav>
      </header>

      <dialog
        id="site-menu"
        ref={dialogRef}
        onClose={() => setIsMobileOpen(false)}
        aria-label="Main menu"
        className="site-menu fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overscroll-contain border-0 bg-charcoal p-0 text-warm-white"
      >
        <div className="site-menu-content site-shell flex min-h-full flex-col">
          <div className="flex min-h-[var(--site-header-height)] shrink-0 items-center justify-between gap-4 border-b border-warm-white/15">
            <Image src="/images/logo.jpeg" alt="Mataam Shinwari" width={40} height={40} className="rounded-full" />
            <button
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-warm-white/10"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>
          <nav aria-label="Mobile navigation" className="my-auto py-5">
            <ul className="grid gap-1">
              {navLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={isHome && href.startsWith("/#") ? href.slice(1) : href}
                    onClick={() => dialogRef.current?.close()}
                    aria-current={pathname === href ? "page" : undefined}
                    className="block rounded-lg px-3 py-3 font-playfair text-2xl leading-snug hover:bg-warm-white/10 aria-[current=page]:bg-warm-white/10"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </dialog>
    </>
  );
}
