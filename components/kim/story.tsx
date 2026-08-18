import { Heart } from "lucide-react";

export function Story() {
  return (
    <section id="historia" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-8 sm:p-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#c82333]/40 bg-[#c82333]/10 px-4 py-1.5 text-sm font-semibold text-[#ff5c6c]">
            <Heart className="h-3.5 w-3.5" />
            Nossa História
          </span>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-4xl">
            Um Legado de Amor, Cultura e Afeto
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-neutral-300">
            O <span className="font-bold text-white">Srta. Kim Korean Food</span>{" "}
            nasceu de um gesto profundo de amor, coragem e memória. Criado pelos
            pais em homenagem à sua filha Kimberly — a carinhosa{" "}
            <span className="font-semibold text-[#e8a838]">
              &ldquo;Srta. Kim&rdquo;
            </span>{" "}
            —,
            uma jovem apaixonada pela cultura sul-coreana, o restaurante
            transformou a saudade em uma celebração viva.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-neutral-300">
            Cada prato servido, cada música de K-Pop que toca no salão e cada
            noite temática de Dorama carregam a missão de trazer a essência
            calorosa da Coreia do Sul para Ananindeua e Belém.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {["Amor", "Cultura", "Autenticidade", "Heung"].map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-neutral-300"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
