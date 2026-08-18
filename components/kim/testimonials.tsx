import { Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/kim-data";

export function Testimonials() {
  return (
    <section id="depoimentos" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#e8a838]/40 bg-[#e8a838]/10 px-4 py-1.5 text-sm font-semibold text-[#e8a838]">
            Depoimentos
          </span>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-4xl">
            Quem provou, recomenda
          </h2>
          <p className="mt-4 text-lg text-neutral-400">
            O carinho dos nossos clientes é a nossa maior conquista.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.author}
              className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-all hover:-translate-y-1 hover:border-[#c82333]/30"
            >
              <span className="text-[#ff5c6c]">
                <Quote className="h-7 w-7" />
              </span>
              <div className="mt-3 flex gap-1 text-[#e8a838]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-neutral-300">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#c82333] to-[#e8a838] font-bold text-white">
                  {t.author.charAt(0)}
                </span>
                <span className="font-semibold text-white">{t.author}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
