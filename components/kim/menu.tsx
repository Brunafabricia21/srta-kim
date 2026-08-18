import { menuItems } from "@/lib/kim-data";

export function Menu() {
  return (
    <section id="cardapio" className="relative py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute left-0 top-40 h-80 w-80 rounded-full bg-[#c82333]/10 blur-[120px]"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#e8a838]/40 bg-[#e8a838]/10 px-4 py-1.5 text-sm font-semibold text-[#e8a838]">
            Destaques do Cardápio
          </span>
          <h2 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-4xl">
            Sabores que contam uma história
          </h2>
          <p className="mt-4 text-lg text-neutral-400">
            Receitas tradicionais coreanas preparadas artesanalmente com ingredientes importados.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {menuItems.map((item) => (
            <article
              key={item.name}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition-all hover:-translate-y-1 hover:border-[#c82333]/40 hover:shadow-[0_0_30px_rgba(200,35,51,0.2)]"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.img}
                  alt={item.name}
                  width={640}
                  height={480}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#0f1117]/85 px-3 py-1 text-xs font-semibold text-[#e8a838] backdrop-blur">
                  {item.tag}
                </span>
                <span className="absolute bottom-3 left-3 text-sm font-bold text-white/80">
                  {item.kr}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-bold text-white">{item.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-400">
                  {item.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
