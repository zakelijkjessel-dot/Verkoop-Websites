"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { site, nav } from "@/content/site";
import { clsx } from "@/lib/clsx";
import { Logo } from "@/components/ui/Logo";
import {
  IconFacebook,
  IconInstagram,
  IconWhatsApp,
  IconPhone,
} from "@/components/ui/Icons";

function normalize(p: string) {
  if (p.length > 1 && p.endsWith("/")) return p.slice(0, -1);
  return p;
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // sluit menu bij paginawissel
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // scroll-lock
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const current = normalize(pathname || "/");
  const isActive = (href: string) =>
    href === "/" ? current === "/" : current === href || current.startsWith(href + "/");

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          scrolled || open
            ? "border-b border-red/60 bg-ink/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        )}
      >
        {/* Topbalk */}
        <div className="border-b border-white/10">
          <div className="container-fg flex h-9 items-center justify-between text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-white/70">
            {/* Mobiel: beknopt */}
            <div className="flex items-center gap-3 md:hidden">
              <span className="text-red">24/7 open</span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <a href={site.telefoon.tel} className="hover:text-white">
                Bel ons
              </a>
            </div>
            {/* Desktop: volledig */}
            <div className="hidden items-center gap-4 md:flex">
              <span className="text-red">24/7 open</span>
              <span aria-hidden="true" className="text-white/20">·</span>
              <span>{site.adres.straat}, {site.adres.plaats}</span>
              <span aria-hidden="true" className="text-white/20">·</span>
              <a href={site.telefoon.tel} className="hover:text-white">
                {site.telefoon.weergave}
              </a>
              <span aria-hidden="true" className="text-white/20">·</span>
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-white">
                <IconFacebook className="h-3.5 w-3.5" />
              </a>
              <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-white">
                <IconInstagram className="h-3.5 w-3.5" />
              </a>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="hover:text-white">
                <IconWhatsApp className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Navbar */}
        <nav className="container-fg flex h-16 items-center justify-between md:h-[72px]">
          <Link href="/" aria-label="Factory Gym — home" className="relative z-50">
            <Logo className="h-7 md:h-8" />
          </Link>

          <ul className="hidden items-center gap-7 lg:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={clsx(
                    "relative py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-colors",
                    isActive(item.href) ? "text-white" : "text-white/70 hover:text-white"
                  )}
                >
                  {item.label}
                  {isActive(item.href) && (
                    <span className="absolute -bottom-0.5 left-0 h-0.5 w-full bg-red" />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={site.links.sportivity}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary hidden sm:inline-flex"
            >
              <span>Word lid</span>
              <span className="btn-arrow" aria-hidden="true">→</span>
            </a>

            {/* Hamburger */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Menu sluiten" : "Menu openen"}
              aria-expanded={open}
              className="relative z-50 flex h-11 w-11 flex-col items-center justify-center gap-1.5 lg:hidden"
            >
              <span className={clsx("block h-0.5 w-6 bg-white transition-transform duration-300", open && "translate-y-2 rotate-45")} />
              <span className={clsx("block h-0.5 w-6 bg-white transition-opacity duration-300", open && "opacity-0")} />
              <span className={clsx("block h-0.5 w-6 bg-white transition-transform duration-300", open && "-translate-y-2 -rotate-45")} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobiel menu — fullscreen */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col bg-ink lg:hidden"
            initial={reduce ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="h-[100px]" />
            <nav className="container-fg flex-1 overflow-y-auto">
              <ul className="flex flex-col">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={reduce ? false : { y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.08 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="border-b border-steel-800"
                  >
                    <Link
                      href={item.href}
                      className={clsx(
                        "flex items-center justify-between py-3 font-display text-[2rem] uppercase sm:text-4xl",
                        isActive(item.href) ? "text-red" : "text-white"
                      )}
                    >
                      {item.label}
                      <span className="text-sm text-white/30" aria-hidden>0{i + 1}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="container-fg space-y-3 border-t border-steel-800 py-6">
              <div className="flex gap-3">
                <a href={site.telefoon.tel} className="btn btn-secondary flex-1">
                  <IconPhone className="h-4 w-4" />
                  <span>{site.telefoon.weergave}</span>
                </a>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-secondary flex-1" aria-label="WhatsApp">
                  <IconWhatsApp className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
              <a href={site.links.sportivity} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">
                <span>Word lid</span>
                <span className="btn-arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
