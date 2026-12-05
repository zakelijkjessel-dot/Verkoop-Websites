import { site } from "@/content/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "./ContactForm";
import { MapEmbed } from "./MapEmbed";
import {
  IconPhone,
  IconWhatsApp,
  IconMail,
  IconPin,
  IconClock,
} from "@/components/ui/Icons";

const gegevens = [
  { icon: "phone", label: "Telefoon", value: site.telefoon.weergave, href: site.telefoon.tel },
  { icon: "whatsapp", label: "WhatsApp", value: "Stuur een bericht", href: site.whatsapp, external: true },
  { icon: "mail", label: "E-mail", value: site.email, href: `mailto:${site.email}` },
  { icon: "pin", label: "Adres", value: `${site.adres.straat}, ${site.adres.plaats}`, href: site.links.googleRoute, external: true },
  { icon: "clock", label: "Openingstijden", value: "24/7 open met de Factory Gym App" },
] as const;

function Ico({ name }: { name: string }) {
  const cls = "h-5 w-5 text-red";
  if (name === "phone") return <IconPhone className={cls} />;
  if (name === "whatsapp") return <IconWhatsApp className={cls} />;
  if (name === "mail") return <IconMail className={cls} />;
  if (name === "pin") return <IconPin className={cls} />;
  return <IconClock className={cls} />;
}

export function ContactBlok({
  nummer = "07",
  showReviews = false,
}: {
  nummer?: string;
  showReviews?: boolean;
}) {
  return (
    <section id="contact" className="container-fg py-20 md:py-28">
      <div className="mb-10 md:mb-14">
        <Reveal>
          <SectionLabel nummer={nummer}>Contact</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 font-display text-h2">Neem contact op</h2>
        </Reveal>
      </div>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Links: gegevens + kaart */}
        <div className="flex flex-col gap-8">
          <ul className="grid gap-5 sm:grid-cols-2">
            {gegevens.map((g) => {
              const content = (
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 shrink-0">
                    <Ico name={g.icon} />
                  </span>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.1em] text-white/70">
                      {g.label}
                    </div>
                    <div className="mt-1 text-sm text-white/85">{g.value}</div>
                  </div>
                </div>
              );
              return (
                <li key={g.label}>
                  {"href" in g && g.href ? (
                    <a
                      href={g.href}
                      {...("external" in g && g.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="block transition-opacity hover:opacity-80"
                    >
                      {content}
                    </a>
                  ) : (
                    content
                  )}
                </li>
              );
            })}
          </ul>

          {showReviews && (
            <a
              href={site.links.googleReviews}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary self-start"
            >
              <span>Bekijk reviews op Google</span>
              <span className="btn-arrow" aria-hidden="true">→</span>
            </a>
          )}

          <div className="flex-1">
            <MapEmbed />
          </div>
        </div>

        {/* Rechts: formulier */}
        <div className="rounded-md border border-steel-800 bg-steel-900/50 p-6 md:p-8">
          <h3 className="mb-6 text-xl uppercase tracking-wide">Informatie</h3>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
