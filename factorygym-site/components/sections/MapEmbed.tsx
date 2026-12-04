"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { Picture } from "@/components/ui/Picture";
import { eersteInCategorie } from "@/content/fotos";

// Kaart laadt pas na een klik (privacy + snelheid). Daarvoor een foto.
export function MapEmbed() {
  const [loaded, setLoaded] = useState(false);
  const foto = eersteInCategorie("vloer");

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-steel-700 md:aspect-auto md:h-full md:min-h-[320px]">
      {loaded ? (
        <iframe
          title="Kaart naar Factory Gym, Tuinstraat 14 Waalwijk"
          src={site.links.googleMapsEmbed}
          className="h-full w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <>
          {foto && (
            <Picture
              src={foto.src}
              alt="Factory Gym aan de Tuinstraat 14 in Waalwijk"
              width={foto.breedte}
              height={foto.hoogte}
              sizes="(min-width:768px) 45vw, 100vw"
              className="absolute inset-0 h-full w-full"
              imgClassName="h-full w-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-ink/55" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
            <p className="font-display text-2xl uppercase">{site.adres.straat}</p>
            <p className="text-sm text-white/70">
              {site.adres.postcode} {site.adres.plaats}
            </p>
            <div className="mt-2 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={() => setLoaded(true)} className="btn btn-primary">
                <span>Kaart laden</span>
              </button>
              <a
                href={site.links.googleRoute}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <span>Route plannen</span>
                <span className="btn-arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
