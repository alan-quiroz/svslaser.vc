import { Instagram, MessageCircle } from 'lucide-react';
import { NAV_LINKS, CONTACT, FOOTER, whatsappLink } from '@/content';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink-950">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <a
              href="#inicio"
              className="font-display text-xl font-bold tracking-[0.22em] text-white"
            >
              SVS<span className="text-ember-400">LASER</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
              Tecnología láser de precisión. Calidad de terminación y atención
              personalizada en cada trabajo.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={whatsappLink('Hola, quisiera hacer una consulta.')}
                target={whatsappLink('Hola') === '#contacto' ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-400 transition-all duration-300 hover:border-ember-400/50 hover:text-ember-300"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-400 transition-all duration-300 hover:border-ember-400/50 hover:text-ember-300"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          <nav aria-label="Navegación secundaria">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-slate-500">
              Navegación
            </p>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-ember-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-slate-500">
              Contacto
            </p>
            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              <li>{CONTACT.location}</li>
              <li>{CONTACT.email}</li>
              {CONTACT.schedules.map((s) => (
                <li key={s.days}>
                  {s.days}: {s.hours}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/5 pt-8">
          <p className="text-xs leading-relaxed text-slate-600">{FOOTER.legal}</p>
          <p className="mt-3 text-xs text-slate-600">{FOOTER.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
