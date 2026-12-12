import { useEffect, useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { NAV_LINKS, whatsappLink } from '@/content';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-white/5 bg-ink-950/85 backdrop-blur-xl shadow-[0_8px_40px_-16px_rgba(0,0,0,0.7)]'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#inicio"
          className="font-display text-xl font-bold tracking-[0.22em] text-white"
          aria-label="SVSLASER — ir al inicio"
        >
          SVS
          <span className="text-ember-400">LASER</span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              {link.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-ember-400 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href={whatsappLink('Hola, quisiera solicitar un presupuesto.')}
            className="group inline-flex items-center gap-2 rounded-full bg-ember-400 px-5 py-2.5 text-sm font-semibold text-ink-950 transition-all duration-300 hover:bg-ember-300 hover:shadow-[0_0_28px_-6px_rgba(252,180,44,0.6)]"
          >
            Solicitar presupuesto
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-white transition-colors hover:bg-white/5 lg:hidden"
          aria-expanded={open}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 top-20 z-40 bg-ink-950/97 backdrop-blur-xl transition-all duration-300 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <nav
          className="flex h-full flex-col gap-2 px-6 py-8"
          aria-label="Navegación móvil"
        >
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={close}
              className={`font-display rounded-xl px-4 py-4 text-2xl font-semibold text-slate-200 transition-all duration-300 hover:bg-white/5 hover:text-ember-300 ${
                open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
              }`}
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              {link.label}
            </a>
          ))}
          <a
            href={whatsappLink('Hola, quisiera solicitar un presupuesto.')}
            onClick={close}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-ember-400 px-6 py-4 text-base font-semibold text-ink-950"
          >
            <MessageCircle className="h-5 w-5" />
            Solicitar presupuesto
          </a>
        </nav>
      </div>
    </header>
  );
}
