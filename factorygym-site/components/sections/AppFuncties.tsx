import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal, RevealStagger, RevealItem } from "@/components/ui/Reveal";
import { FeatureIcon } from "@/components/ui/Icons";
import { appInfo } from "@/content/app";

export function AppFuncties() {
  return (
    <section className="bg-concrete text-ink">
      <div className="container-fg py-20 md:py-28">
        <div className="mb-12 md:mb-16">
          <Reveal>
            <SectionLabel nummer="03" onLight>
              Factory Gym App
            </SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-h2 text-ink">Gratis voor leden</h2>
          </Reveal>
        </div>

        <div className="grid items-center gap-12 md:grid-cols-[1fr_1.1fr] md:gap-16">
          {/* Mockup */}
          <Reveal className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 -z-10 rounded-full bg-red/20 blur-3xl" aria-hidden />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={appInfo.mockup}
                alt="De Factory Gym App op een telefoon"
                width={238}
                height={478}
                className="mx-auto h-auto w-[220px] drop-shadow-[0_30px_60px_rgba(0,0,0,0.25)] md:w-[250px]"
              />
            </div>
          </Reveal>

          {/* Functies */}
          <div>
            <RevealStagger className="grid gap-4 sm:grid-cols-2">
              {appInfo.functies.map((f) => (
                <RevealItem key={f.titel}>
                  <div className="flex items-start gap-4 rounded-md border border-ink/10 bg-white p-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-red/10 text-red">
                      <FeatureIcon name={f.icoon} className="h-5 w-5" />
                    </span>
                    <span className="pt-1.5 text-sm font-medium text-ink">{f.titel}</span>
                  </div>
                </RevealItem>
              ))}
            </RevealStagger>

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
          </div>
        </div>
      </div>
    </section>
  );
}
