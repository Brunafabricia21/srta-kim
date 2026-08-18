"use client";

import { MapPin } from "lucide-react";
import { HOURS } from "@/lib/kim-data";

const links = [
  { href: "#historia", label: "Nossa História" },
  { href: "#cardapio", label: "Cardápio" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#contato", label: "Contato" },
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#0f1117]/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#" className="flex items-center gap-2">
          <img
            src="https://i.imgur.com/v0oSZPr_d.webp"
            alt="Srta. Kim Korean Food"
            width={180}
            height={44}
            decoding="async"
            className="h-10 w-auto object-contain"
          />
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-neutral-300 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 text-xs text-neutral-400 sm:flex">
          <MapPin className="h-3.5 w-3.5 text-[#e8a838]" />
          <span>{HOURS}</span>
        </div>

        <a
          href="#cardapio"
          className="rounded-full bg-[#c82333] px-4 py-2 text-sm font-bold text-white shadow-[0_0_18px_rgba(200,35,51,0.5)] transition-transform hover:scale-105"
        >
          Pedir
        </a>
      </div>
    </header>
  );
}
