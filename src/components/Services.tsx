import { MessageCircle, Wrench } from 'lucide-react';
import { SERVICES, whatsappLink } from '@/content';
import { useReveal } from '@/hooks/useReveal';
import SectionHeading from '@/components/SectionHeading';

export default function Services() {
  const heading = useReveal<HTMLDivElement>();
  const grid = useReveal<HTMLDivElement>();

  return (
    <section id="servicios" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div ref={heading.ref} className={heading.className}>
          <SectionHeading
            eyebrow="Servicios"
            title="Lo que podemos hacer por tu proyecto"
            description="Trabajamos con tecnología láser para ofrecer resultados precisos y de alta calidad."
          />
        </div>

        <div
          ref={grid.ref}
          className={`${grid.className} mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3`}
        >
          {SERVICES.map((service, i) => (
            <article
              key={service.name}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/8 bg-ink-900/70 transition-all duration-500 hover:-translate-y-1.5 hover:border-ember-400/30 hover:shadow-[0_28px_60px_-24px_rgba(231,77,2,0.35)]"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/20 to-transparent"
                  aria-hidden
                />
                <div className="absolute bottom-3 left-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ember-400/30 bg-ink-950/80 text-ember-300 backdrop-blur">
                  <Wrench className="h-[18px] w-[18px]" />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-semibold text-white">
                  {service.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {service.description}
                </p>
                <p className="mt-4 border-l-2 border-ember-400/60 pl-3 text-sm font-medium text-ember-300">
                  {service.benefit}
                </p>
                <a
                  href={whatsappLink(`Hola, quisiera consultar por el servicio "${service.name}".`)}
                  className="mt-6 inline-flex items-center gap-2 self-start rounded-full border border-ember-400/30 px-5 py-2.5 text-sm font-semibold text-ember-300 transition-all duration-300 hover:bg-ember-400 hover:text-ink-950"
                >
                  <MessageCircle className="h-4 w-4" />
                  Consultar por WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
