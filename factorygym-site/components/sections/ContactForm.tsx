"use client";

import { useEffect, useState } from "react";
import { trainerByNaam, trainerBySlug } from "@/content/trainers";

type Errors = { naam?: string; email?: string; bericht?: string };

export function ContactForm() {
  const [trainer, setTrainer] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  // Trainer uit ?trainer= (voorinvullen)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("trainer") || "";
    if (!raw) return;
    const t = trainerBySlug(raw) || trainerByNaam(raw);
    setTrainer(t ? t.naam : raw);
  }, []);

  function validate(form: HTMLFormElement): Errors {
    const data = new FormData(form);
    const e: Errors = {};
    if (!String(data.get("naam") || "").trim()) e.naam = "Vul je naam in.";
    const email = String(data.get("email") || "").trim();
    if (!email) e.email = "Vul je e-mailadres in.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "Dit lijkt geen geldig e-mailadres.";
    if (!String(data.get("bericht") || "").trim())
      e.bericht = "Schrijf een kort bericht.";
    return e;
  }

  function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    const form = ev.currentTarget;
    const e = validate(form);
    setErrors(e);
    if (Object.keys(e).length > 0) {
      ev.preventDefault();
      return;
    }
    // Geldig: native submit naar Netlify (met korte verzend-staat)
    setSubmitting(true);
  }

  const inputBase =
    "w-full rounded-sm border bg-steel-900 px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:border-red transition-colors";

  return (
    <form
      name="informatie"
      method="POST"
      action="/bedankt/"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={onSubmit}
      className="space-y-5"
      noValidate
    >
      <input type="hidden" name="form-name" value="informatie" />
      <p className="hidden">
        <label>
          Vul dit niet in: <input name="bot-field" />
        </label>
      </p>
      <input type="hidden" name="trainer" value={trainer} />

      {trainer && (
        <p className="rounded-sm border border-red/40 bg-red/10 px-4 py-3 text-sm text-white">
          Je vraag gaat naar <span className="font-semibold">{trainer}</span>.
        </p>
      )}

      <div>
        <label htmlFor="naam" className="mb-2 block text-xs font-semibold uppercase tracking-[0.1em] text-white/60">
          Naam
        </label>
        <input
          id="naam"
          name="naam"
          type="text"
          autoComplete="name"
          placeholder="Je naam"
          aria-invalid={!!errors.naam}
          className={`${inputBase} ${errors.naam ? "border-red" : "border-steel-700"}`}
        />
        {errors.naam && <p className="mt-1.5 text-sm text-red">{errors.naam}</p>}
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-xs font-semibold uppercase tracking-[0.1em] text-white/60">
          E-mailadres
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="jouw@email.nl"
          aria-invalid={!!errors.email}
          className={`${inputBase} ${errors.email ? "border-red" : "border-steel-700"}`}
        />
        {errors.email && <p className="mt-1.5 text-sm text-red">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="bericht" className="mb-2 block text-xs font-semibold uppercase tracking-[0.1em] text-white/60">
          Bericht
        </label>
        <textarea
          id="bericht"
          name="bericht"
          rows={5}
          placeholder="Waar kunnen we je mee helpen?"
          aria-invalid={!!errors.bericht}
          className={`${inputBase} resize-y ${errors.bericht ? "border-red" : "border-steel-700"}`}
        />
        {errors.bericht && <p className="mt-1.5 text-sm text-red">{errors.bericht}</p>}
      </div>

      <button type="submit" disabled={submitting} className="btn btn-primary w-full">
        <span>{submitting ? "Versturen…" : "Verstuur"}</span>
        {!submitting && <span className="btn-arrow" aria-hidden="true">→</span>}
      </button>

      <p className="text-xs text-white/40">
        Door te versturen ga je akkoord met ons{" "}
        <a href="/privacy" className="underline hover:text-white">
          privacybeleid
        </a>
        .
      </p>
    </form>
  );
}
