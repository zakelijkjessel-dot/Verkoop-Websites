import Link from "next/link";
import { site, nav } from "@/content/site";
import { appInfo } from "@/content/app";
import { Logo } from "@/components/ui/Logo";
import { Marquee } from "@/components/ui/Marquee";
import {
  IconFacebook,
  IconInstagram,
  IconWhatsApp,
  IconPhone,
  IconMail,
  IconPin,
  IconClock,
} from "@/components/ui/Icons";

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-steel-800 bg-ink">
      {/* JOIN THE MOVEMENT — grote outline marquee */}
      <div className="overflow-hidden py-10">
        <Marquee items={["Join The Movement"]} variant="outline" speedSeconds={40} separator={<span className="mx-10" />} />
      </div>

      <div className="container-fg pb-10">
        <div className="grid gap-12 border-t border-steel-800 pt-12 md:grid-cols-[1.4fr_1fr_1.2fr]">
          {/* Merk */}
          <div>
            <Logo className="h-9" />
            <p className="mt-5 font-display text-2xl uppercase leading-none">
              Bigger. Faster.<br />Stronger.
            </p>
            <div className="mt-5 flex gap-3">
              <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center border border-steel-700 text-white/70 transition-colors hover:border-red hover:text-white">
                <IconFacebook className="h-4 w-4" />
              </a>
              <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center border border-steel-700 text-white/70 transition-colors hover:border-red hover:text-white">
                <IconInstagram className="h-4 w-4" />
              </a>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex h-10 w-10 items-center justify-center border border-steel-700 text-white/70 transition-colors hover:border-red hover:text-white">
                <IconWhatsApp className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Menu */}
          <nav>
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white/40">Menu</h3>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-white/70 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white/40">Contact</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li>
                <a href={site.telefoon.tel} className="flex items-center gap-3 hover:text-white">
                  <IconPhone className="h-4 w-4 shrink-0 text-red" />
                  {site.telefoon.weergave}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-white">
                  <IconMail className="h-4 w-4 shrink-0 text-red" />
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <IconPin className="mt-0.5 h-4 w-4 shrink-0 text-red" />
                <span>{site.adres.straat}<br />{site.adres.postcode} {site.adres.plaats}</span>
              </li>
              <li className="flex items-start gap-3">
                <IconClock className="mt-0.5 h-4 w-4 shrink-0 text-red" />
                <span>24/7 open met de Factory Gym App</span>
              </li>
            </ul>
            <div className="mt-6 flex gap-3">
              <a href={appInfo.badges.googlePlay.href} target="_blank" rel="noopener noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={appInfo.badges.googlePlay.src} alt={appInfo.badges.googlePlay.alt} className="h-10 w-auto" />
              </a>
              <a href={appInfo.badges.appStore.href} target="_blank" rel="noopener noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={appInfo.badges.appStore.src} alt={appInfo.badges.appStore.alt} className="h-10 w-auto" />
              </a>
            </div>
          </div>
        </div>

        {/* Onderbalk */}
        <div className="mt-12 flex flex-col gap-4 border-t border-steel-800 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.juridisch.naam} · KvK {site.juridisch.kvk}</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-white">Privacy en Gegevensverwerking</Link>
            <Link href="/algemene-voorwaarden" className="hover:text-white">Algemene Voorwaarden</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
