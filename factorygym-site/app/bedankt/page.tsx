import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Bedankt",
  description: "Bedankt voor je bericht aan Factory Gym Waalwijk.",
  robots: { index: false, follow: false },
};

export default function BedanktPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-5">
      <div className="pointer-events-none absolute inset-0 bg-diagonal-red opacity-25" aria-hidden />
      <div className="relative max-w-xl text-center">
        <p className="section-label justify-center">Verzonden</p>
        <h1 className="mt-5 font-display text-h1 leading-none">
          Bedankt!
        </h1>
        <p className="mx-auto mt-5 text-muted">
          We hebben je bericht ontvangen en nemen zo snel mogelijk contact met je
          op. Wil je niet wachten? Probeer meteen een dagkaart van € 9,99.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={site.links.sportivity} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <span>Probeer een dagkaart</span>
            <span className="btn-arrow" aria-hidden="true">→</span>
          </a>
          <Link href="/" className="btn btn-secondary">
            <span>Terug naar home</span>
            <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
