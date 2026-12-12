import { ArrowRight, MessageCircle } from 'lucide-react';
import { CTA, whatsappLink } from '@/content';
import { useReveal } from '@/hooks/useReveal';

export default function CallToAction() {
  const { ref, className } = useReveal<HTMLDivElement>();

  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div
          ref={ref}
          className={`${className} relative overflow-hidden rounded-[2.5rem] border border-ember-400/20 bg-gradient-to-b from-ink-800 to-ink-900 px-6 py-16 text-center sm:px-16 sm:py-20`}
        >
          <div
            className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-ember-400/15 blur-[110px]"
            aria-hidden
          />
          <svg className="absolute inset-0 h-full w-full opacity-[0.08]" aria-hidden>
            <defs>
              <pattern id="cta-grid" width="48" height="48" patternUnits="userSpaceOnUse">
                <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(252,180,44,0.5)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cta-grid)" />
          </svg>

          <div className="relative">
            <h2 className="font-display text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {CTA.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {CTA.description}
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={whatsappLink('Hola, quisiera solicitar un presupuesto.')}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-ember-400 px-8 py-4 text-sm font-semibold text-ink-950 transition-all duration-300 hover:bg-ember-300 hover:shadow-[0_0_40px_-8px_rgba(252,180,44,0.7)] sm:w-auto"
              >
                {CTA.primaryCta}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href={whatsappLink('Hola, quisiera hacer una consulta.')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-ember-400/40 px-8 py-4 text-sm font-semibold text-ember-300 transition-all duration-300 hover:bg-ember-400/10 sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" />
                {CTA.whatsappCta}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
