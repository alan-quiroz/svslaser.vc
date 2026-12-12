import { Gem, Crosshair, Handshake, Clock, Cpu } from 'lucide-react';
import { DIFFERENTIALS } from '@/content';
import { useReveal } from '@/hooks/useReveal';
import SectionHeading from '@/components/SectionHeading';

const ICONS = [Gem, Crosshair, Handshake, Clock, Cpu];

export default function Differentials() {
  const heading = useReveal<HTMLDivElement>();
  const grid = useReveal<HTMLDivElement>();

  return (
    <section className="relative bg-ink-900/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div ref={heading.ref} className={heading.className}>
          <SectionHeading
            eyebrow="Diferenciales"
            title="Por qué elegirnos"
            description="Los valores que sostienen cada trabajo que sale del taller."
          />
        </div>

        <div
          ref={grid.ref}
          className={`${grid.className} mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3`}
        >
          {DIFFERENTIALS.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <div
                key={item.title}
                className="group rounded-3xl border border-white/8 bg-ink-900/60 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-ember-400/30 hover:bg-ink-900"
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-ember-400/25 bg-ember-400/5 text-ember-300 transition-colors duration-300 group-hover:bg-ember-400 group-hover:text-ink-950">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-5 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
