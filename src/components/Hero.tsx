import { ArrowRight, Play, Crosshair } from 'lucide-react';
import { HERO, whatsappLink } from '@/content';
import { useReveal } from '@/hooks/useReveal';

const HERO_IMAGE =
  'https://images.pexels.com/photos/7254410/pexels-photo-7254410.jpeg?auto=compress&cs=tinysrgb&w=1200';

export default function Hero() {
  const { ref, className } = useReveal<HTMLDivElement>();

  return (
    <section id="inicio" className="relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32">
      {/* Ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[34rem] w-[54rem] -translate-x-1/2 rounded-full bg-ember-500/15 blur-[140px]" />
        <div className="absolute right-[-10rem] top-1/3 h-96 w-96 rounded-full bg-ember-700/20 blur-[120px]" />
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.13]"
          aria-hidden
        >
          <defs>
            <pattern id="grid" width="56" height="56" patternUnits="userSpaceOnUse">
              <path d="M 56 0 L 0 0 0 56" fill="none" stroke="rgba(252,180,44,0.28)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div ref={ref} className={`${className} text-center lg:text-left`}>
          <p className="font-mono mb-6 inline-flex items-center gap-2 rounded-full border border-ember-400/25 bg-ember-400/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-ember-300">
            <Crosshair className="h-3.5 w-3.5" />
            {HERO.eyebrow}
          </p>

          <h1 className="font-display text-balance text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {HERO.title}
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg lg:mx-0">
            {HERO.description}
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href={whatsappLink('Hola, quisiera solicitar un presupuesto.')}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-ember-400 px-7 py-3.5 text-sm font-semibold text-ink-950 transition-all duration-300 hover:bg-ember-300 hover:shadow-[0_0_36px_-8px_rgba(252,180,44,0.65)] sm:w-auto"
            >
              {HERO.primaryCta}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#trabajos"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-slate-200 transition-all duration-300 hover:border-ember-400/50 hover:bg-white/5 hover:text-ember-300 sm:w-auto"
            >
              <Play className="h-4 w-4" />
              {HERO.secondaryCta}
            </a>
          </div>
        </div>

        {/* Visual composition */}
        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="animate-float relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-ember-500/15 blur-3xl" aria-hidden />
            <figure className="relative overflow-hidden rounded-[1.75rem] border border-white/10 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
              <img
                src={HERO_IMAGE}
                alt="Máquina de grabado láser trabajando con luz azul de precisión"
                className="aspect-[4/3] w-full object-cover"
                loading="eager"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent"
                aria-hidden
              />
              {/* Scan line */}
              <div
                className="animate-scan pointer-events-none absolute left-0 h-px w-full bg-ember-300/80 shadow-[0_0_16px_2px_rgba(252,180,44,0.7)]"
                aria-hidden
              />
            </figure>

            {/* Floating spec card */}
            <div className="absolute -bottom-6 -left-2 rounded-2xl border border-white/10 bg-ink-900/90 px-5 py-4 backdrop-blur-md sm:-left-6">
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.3em] text-ember-300">
                SVSLASER
              </p>
              <p className="mt-1 text-sm font-medium text-white">
                Tecnología de precisión
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
