"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, WhatsApp, X } from "@/components/Icons";
import { whatsappUrl } from "@/lib/site";

const links = [
  ["Servicios", "#servicios"],
  ["Proyectos", "#proyectos"],
  ["Proceso", "#proceso"],
  ["Precios", "#precios"],
  ["Contacto", "#contacto"],
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/8 bg-[#07090f]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="#inicio" className="group flex items-center gap-3" aria-label="Ir al inicio">
          <span className="grid size-10 place-items-center rounded-xl bg-blue-600 text-sm font-black text-white shadow-[0_0_30px_rgba(37,99,235,.28)] transition group-hover:rotate-3">JD</span>
          <span className="text-lg font-extrabold tracking-tight text-white">Josue<span className="text-blue-500">Dev</span></span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Navegación principal">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="text-sm font-medium text-zinc-400 transition hover:text-white">{label}</Link>
          ))}
        </nav>

        <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-zinc-950 transition hover:-translate-y-0.5 hover:bg-blue-50 md:flex">
          <WhatsApp className="size-4" /> Cotizar
        </a>

        <button className="grid size-11 place-items-center rounded-xl border border-white/10 text-white md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Cerrar menú" : "Abrir menú"}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 top-18 z-40 bg-[#07090f] p-6 md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Navegación móvil">
            {links.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded-2xl border border-white/8 px-5 py-4 text-lg font-semibold text-white">{label}</Link>
            ))}
            <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="mt-3 flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-4 font-bold text-white">
              <WhatsApp /> Solicitar cotización
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
