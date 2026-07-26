"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight } from "@/components/Icons";
import { siteConfig, whatsappUrl } from "@/lib/site";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const business = String(data.get("business") || "");
    const message = String(data.get("message") || "");
    const text = `Hola Josué, soy ${name}. Mi negocio es ${business}. ${message}`;

    if (siteConfig.whatsapp === "50300000000") {
      setSent(true);
      return;
    }

    window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={submit} className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-5 shadow-2xl shadow-black/20 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-zinc-300">
          Nombre
          <input name="name" required placeholder="Tu nombre" className="h-12 rounded-xl border border-white/10 bg-black/20 px-4 font-normal text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-500" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-zinc-300">
          Negocio
          <input name="business" required placeholder="Ej. Barbería Norte" className="h-12 rounded-xl border border-white/10 bg-black/20 px-4 font-normal text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-500" />
        </label>
      </div>
      <label className="mt-5 grid gap-2 text-sm font-semibold text-zinc-300">
        ¿Qué necesitas?
        <textarea name="message" required rows={5} placeholder="Cuéntame sobre tu idea, secciones y fecha ideal…" className="resize-none rounded-xl border border-white/10 bg-black/20 p-4 font-normal text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-500" />
      </label>
      <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-blue-500" type="submit">
        Enviar por WhatsApp <ArrowUpRight className="size-5" />
      </button>
      {sent && (
        <p className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/10 p-3 text-sm text-amber-200">
          Antes de publicar, cambia el número de WhatsApp en <code>lib/site.ts</code>.
        </p>
      )}
    </form>
  );
}
