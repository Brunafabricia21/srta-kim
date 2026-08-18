import { MapPin, Clock, MessageCircle, Instagram, Facebook, Heart } from "lucide-react";
import { ADDRESS, HOURS } from "@/lib/kim-data";

const WHATSAPP = "https://wa.me/559100000000";

export function Footer() {
  return (
    <footer id="contato" className="mt-10 border-t border-white/10 bg-black/30">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Map + contact */}
          <div className="flex flex-col gap-6">
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <iframe
                title="Mapa - Srta. Kim Korean Food"
                src="https://www.google.com/maps?q=Ananindeua,+PA&output=embed"
                width="100%"
                height="260"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[260px] w-full border-0 grayscale-[0.3] invert-[0.9] hue-rotate-180"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
                <span className="text-[#e8a838]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-white">Endereço</p>
                  <p className="text-sm text-neutral-400">{ADDRESS}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
                <span className="text-[#ff5c6c]">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-white">Horário</p>
                  <p className="text-sm text-neutral-400">{HOURS}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Brand + social */}
          <div className="flex flex-col justify-between gap-8">
            <div>
              <div className="flex items-center gap-2">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#c82333] shadow-[0_0_18px_rgba(200,35,51,0.5)]">
                  <Heart className="h-5 w-5 fill-white text-white" />
                </span>
                <span className="text-2xl font-extrabold tracking-tight text-white">
                  Srta. Kim
                  <span className="text-[#c82333]">.</span>
                </span>
              </div>
              <p className="mt-4 max-w-sm text-neutral-400">
                1º restaurante de culinária coreana do Pará. Uma celebração de
                amor, cultura e os sabores autênticos da Coreia.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-bold text-[#04140a] transition-transform hover:scale-105"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:border-[#e8a838]/40"
                >
                  <Instagram className="h-4 w-4" />
                  Instagram
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:border-[#e8a838]/40"
                >
                  <Facebook className="h-4 w-4" />
                  Facebook
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-white/10 pt-6 text-xs text-neutral-500">
              <span>Feito com ♥ para a Srta. Kim.</span>
              <span className="text-[#e8a838]">사랑해요</span>
              <span>•</span>
              <span>Terça a Domingo • 18h às 23h30</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
