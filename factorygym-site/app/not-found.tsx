import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pagina niet gevonden",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-5">
      <div className="pointer-events-none absolute inset-0 bg-diagonal-red opacity-40" aria-hidden />
      <div className="relative text-center">
        <p className="section-label justify-center">Fout 404</p>
        <h1 className="mt-5 font-display text-h1 leading-none">
          Deze pagina is<br />
          <span className="text-red">aan het rusten.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-muted">
          De pagina die je zoekt bestaat niet (meer). Tijd om terug te keren naar
          de vloer.
        </p>
        <div className="mt-8 flex justify-center">
          <Link href="/" className="btn btn-primary">
            <span>Terug naar de vloer</span>
            <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
