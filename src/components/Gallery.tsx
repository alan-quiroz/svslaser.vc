import { useCallback, useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { GALLERY } from '@/content';
import { useReveal } from '@/hooks/useReveal';
import SectionHeading from '@/components/SectionHeading';

export default function Gallery() {
  const heading = useReveal<HTMLDivElement>();
  const grid = useReveal<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const prev = useCallback(
    () => setActive((i) => (i === null ? null : (i - 1 + GALLERY.length) % GALLERY.length)),
    [],
  );
  const next = useCallback(
    () => setActive((i) => (i === null ? null : (i + 1) % GALLERY.length)),
    [],
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [active, close, prev, next]);

  return (
    <section id="trabajos" className="relative bg-ink-900/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div ref={heading.ref} className={heading.className}>
          <SectionHeading
            eyebrow="Trabajos"
            title="Nuestro portfolio"
            description="Una muestra de los trabajos realizados. Las imágenes actuales son de referencia mientras cargamos las fotografías reales del taller."
          />
        </div>

        <div
          ref={grid.ref}
          className={`${grid.className} mt-16 columns-2 gap-4 sm:gap-5 lg:columns-3`}
        >
          {GALLERY.map((item, i) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setActive(i)}
              className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-white/8 text-left transition-all duration-500 hover:border-ember-400/40 sm:mb-5"
              aria-label={`Ampliar imagen: ${item.alt}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                  item.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'
                }`}
                loading="lazy"
              />
              <div
                className="absolute inset-0 flex items-center justify-center bg-ink-950/0 opacity-0 transition-all duration-300 group-hover:bg-ink-950/40 group-hover:opacity-100"
                aria-hidden
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-ember-400/50 bg-ink-950/70 text-ember-300 backdrop-blur">
                  <Expand className="h-5 w-5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {active !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-950/95 p-4 backdrop-blur-sm sm:p-10"
          role="dialog"
          aria-modal="true"
          aria-label="Vista ampliada de la imagen"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-white/10 sm:right-6 sm:top-6"
            aria-label="Cerrar vista ampliada"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-white/10 sm:left-6"
            aria-label="Imagen anterior"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-white/10 sm:right-6"
            aria-label="Imagen siguiente"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <figure
            className="max-h-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={GALLERY[active].src}
              alt={GALLERY[active].alt}
              className="max-h-[80vh] w-auto max-w-full rounded-2xl border border-white/10 object-contain shadow-2xl"
            />
            <figcaption className="mt-4 text-center text-sm text-slate-400">
              {GALLERY[active].alt}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
