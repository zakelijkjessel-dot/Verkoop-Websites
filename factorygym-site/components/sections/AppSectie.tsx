import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { appInfo } from "@/content/app";
import { site } from "@/content/site";

export function AppSectie() {
  return (
    <section className="container-fg py-20 md:py-28">
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
        {/* Mockup */}
        <Reveal className="order-2 flex justify-center md:order-1">
          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-full bg-red/25 blur-3xl" aria-hidden />
            {/* factorygymapp.png is al een telefoonrender */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={appInfo.mockup}
              alt="De Factory Gym App op een telefoon"
              width={238}
              height={478}
              className="mx-auto h-auto w-[220px] drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)] md:w-[260px]"
            />
          </div>
        </Reveal>

        {/* Tekst */}
        <div className="order-1 md:order-2">
          <Reveal>
            <SectionLabel nummer="06">Factory Gym App</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-h2">Train wanneer jij wilt</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-muted">{appInfo.intro}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={appInfo.badges.googlePlay.href} target="_blank" rel="noopener noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={appInfo.badges.googlePlay.src} alt={appInfo.badges.googlePlay.alt} className="h-12 w-auto" />
              </a>
              <a href={appInfo.badges.appStore.href} target="_blank" rel="noopener noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={appInfo.badges.appStore.src} alt={appInfo.badges.appStore.alt} className="h-12 w-auto" />
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 text-sm text-white/65">
              Gratis voor leden · Binnenkomen met de QR-code uit de app.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
