"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { MapPin, Clock, UtilityPole } from "lucide-react";
import { ADDRESS, HERO_IMG } from "@/lib/kim-data";

const FALLBACK_IMG =
  "https://pub-b6cfe24573fe4c62af2ba7a8ed6c5d4b.r2.dev/image/0459a14e-a76a-4c99-9d88-a82007af94a1-1786906435687-photorealistic-interior-of-a-cozy-modern.png";

export function Hero() {
  const [imgSrc, setImgSrc] = useState('/srta-kim/restaurante.png');

  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-32">
      {/* Glow background */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[28rem] w-[40rem] -translate-x-1/2 rounded-full bg-[#c82333]/25 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-[10%] top-40 h-72 w-72 rounded-full bg-[#e8a838]/15 blur-[100px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left copy */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#c82333]/40 bg-[#c82333]/10 px-4 py-1.5 text-sm font-semibold text-[#ff5c6c]"
            >
              <UtilityPole className="h-3.5 w-3.5" />
              1º Coreano do Pará
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="mt-5 text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
            >
              Viva a Verdadeira Experiência Coreana{" "}
              <span className="bg-gradient-to-r from-[#ff5c6c] via-[#e8a838] to-[#ff5c6c] bg-clip-text text-transparent">
                Sem Sair do Pará
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-5 max-w-xl text-lg leading-relaxed text-neutral-300"
            >
              Descubra os sabores autênticos do primeiro restaurante de culinária
              coreana da região, onde a paixão pelo K-Pop, Doramas e a alta
              gastronomia se encontram em um ambiente afetivo e inesquecível.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#cardapio"
                className="rounded-full bg-[#c82333] px-7 py-3.5 text-base font-bold text-white shadow-[0_0_28px_rgba(200,35,51,0.55)] transition-transform hover:scale-105"
              >
                Ver Cardápio & Fazer Pedido
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-8 flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm sm:flex-row sm:items-center sm:gap-6"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#e8a838]/15 text-[#e8a838]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-white">Endereço</p>
                  <p className="text-neutral-400">{ADDRESS}</p>
                </div>
              </div>
              <div className="hidden h-10 w-px bg-white/15 sm:block" />
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#c82333]/15 text-[#ff5c6c]">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-white">Horário</p>
                  <p className="text-neutral-400">Terça a Domingo • 18h–23h30</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative"
          >
            <div
              aria-hidden
              className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#c82333]/40 to-[#e8a838]/30 blur-2xl"
            />
            <img
              src={imgSrc}
              onError={() => imgSrc !== FALLBACK_IMG && setImgSrc(FALLBACK_IMG)}
              alt="Ambiente imersivo do restaurante Srta. Kim com iluminação neon coreana"
              width={880}
              height={660}
              decoding="async"
              className="relative aspect-[4/3] w-full rounded-[2rem] border border-white/10 object-cover shadow-2xl"
            />
            <div className="absolute -bottom-5 left-6 rounded-2xl border border-[#e8a838]/40 bg-[#0f1117]/90 px-5 py-3 shadow-xl backdrop-blur">
              <p className="text-xs font-semibold text-neutral-400">Ambiente 100% imersivo</p>
              <p className="text-sm font-bold text-[#e8a838]">K-Pop + Doramas</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
