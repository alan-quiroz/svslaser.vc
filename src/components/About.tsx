import { Crosshair } from 'lucide-react';
import { ABOUT } from '@/content';
import { useReveal } from '@/hooks/useReveal';
import SectionHeading from '@/components/SectionHeading';

const ABOUT_IMAGE =
  'https://images.pexels.com/photos/7254462/pexels-photo-7254462.jpeg?auto=compress&cs=tinysrgb&w=1000';

export default function About() {
  const image = useReveal<HTMLDivElement>();
  const text = useReveal<HTMLDivElement>();

  return (
    <section id="nosotros" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div ref={image.ref} className={image.className}>
          <SectionHeading eyebrow="Nosotros" title={ABOUT.title} />
        </div>

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div ref={image.ref} className={`${image.className} relative order-2 lg:order-1`}>
            <div
              className="absolute -inset-4 rounded-[2rem] bg-ember-500/15 blur-3xl"
              aria-hidden
            />
            <figure className="relative overflow-hidden rounded-[1.75rem] border border-white/10">
              <img
                src={ABOUT_IMAGE}
                alt="Equipo de grabado láser de precisión en funcionamiento"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent"
                aria-hidden
              />
            </figure>
            <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-900/90 px-5 py-4 backdrop-blur-md sm:right-8">
              <Crosshair className="h-5 w-5 text-ember-300" />
              <p className="text-sm font-medium text-white">
                Precisión y atención al detalle
              </p>
            </div>
          </div>

          <div ref={text.ref} className={`${text.className} order-1 lg:order-2`}>
            {ABOUT.paragraphs.map((paragraph, i) => (
              <p
                key={i}
                className="text-base leading-relaxed text-slate-400 sm:text-lg"
                style={{ marginTop: i > 0 ? '1.5rem' : undefined }}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
