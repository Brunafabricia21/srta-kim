import { BadgeCheck, Headphones, UtensilsCrossed, HeartHandshake } from "lucide-react";

const items = [
  {
    icon: BadgeCheck,
    title: "1º Coreano do Pará",
    desc: "Pioneiros: o primeiro restaurante especializado em culinária coreana da região, com autenticidade de verdade.",
    color: "#ff5c6c",
  },
  {
    icon: Headphones,
    title: "Imersão Total K-Culture",
    desc: "Ambiente 100% imersivo com trilha sonora de K-Pop e exibição dos Doramas mais amados.",
    color: "#e8a838",
  },
  {
    icon: UtensilsCrossed,
    title: "Ingredientes Importados",
    desc: "Ingredientes importados e preparo artesanal das receitas tradicionais, feitas com dedicação.",
    color: "#ff5c6c",
  },
  {
    icon: HeartHandshake,
    title: "Eventos & Heung",
    desc: "Atendimento afetuoso e espaço integrador com eventos culturais, fan meetings e festivais de K-Culture.",
    color: "#e8a838",
  },
];

export function Differentiators() {
  return (
    <section id="diferenciais" className="relative py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-[#e8a838]/10 blur-[120px]"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#c82333]/40 bg-[#c82333]/10 px-4 py-1.5 text-sm font-semibold text-[#ff5c6c]">
            Diferenciais da Casa
          </span>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-4xl">
            Por que o Srta. Kim é único?
          </h2>
          <p className="mt-4 text-lg text-neutral-400">
            Uma experiência completa que vai muito além da mesa.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-all hover:-translate-y-1 hover:border-white/25"
            >
              <span
                className="flex h-12 w-12 items-center justify-center rounded-xl"
                style={{ backgroundColor: `${item.color}1a`, color: item.color }}
              >
                <item.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
