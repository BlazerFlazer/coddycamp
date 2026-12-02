import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowUp, Menu, X, Phone, Send, Instagram, Youtube, Mail, MapPin } from 'lucide-react';
import { LANGS, useI18n, type UIKey } from '../lib/i18n';
import { magneticHandlers, scrollToId } from '../lib/hooks';

export const NAV: { id: string; key: UIKey }[] = [
  { id: 'about', key: 'nav.about' },
  { id: 'courses', key: 'nav.courses' },
  { id: 'quiz', key: 'nav.quiz' },
  { id: 'projects', key: 'nav.projects' },
  { id: 'mentors', key: 'nav.mentors' },
  { id: 'branches', key: 'nav.branches' },
  { id: 'faq', key: 'nav.faq' },
];

export function Logo() {
  return (
    <span className="logo">
      <img src="/logo.svg" alt="" width={34} height={34} />
      <span>Orbita<em>IT Academy</em></span>
    </span>
  );
}

export function Navbar({ scrolled, onConsult }: { scrolled: boolean; onConsult: () => void }) {
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    NAV.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (id: string) => {
    // release the body scroll-lock before scrolling, otherwise scrollIntoView is a no-op
    document.body.style.overflow = '';
    setOpen(false);
    requestAnimationFrame(() => scrollToId(id));
  };

  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="container nav__inner">
        <a href="#top" className="nav__brand" onClick={(e) => { e.preventDefault(); go('top'); }} aria-label="Orbita IT Academy">
          <Logo />
        </a>
        <nav className="nav__links" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'is-active' : ''}
              onClick={(e) => { e.preventDefault(); go(n.id); }}>{t(n.key)}</a>
          ))}
        </nav>
        <div className="nav__right">
          <div className="lang" role="group" aria-label="Language">
            {LANGS.map((l) => (
              <button key={l.code} type="button" aria-pressed={lang === l.code} className={lang === l.code ? 'is-on' : ''} onClick={() => setLang(l.code)}>{l.label}</button>
            ))}
          </div>
          <button type="button" className="btn btn--primary btn--sm nav__cta" onClick={onConsult}>{t('cta.consult')}</button>
          <button type="button" className="nav__burger" aria-label={t('a11y.menu')} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <div id="mobile-menu" className="mnav" hidden={!open}>
        {NAV.map((n, i) => (
          <a key={n.id} href={`#${n.id}`} style={{ transitionDelay: `${i * 40}ms` }} onClick={(e) => { e.preventDefault(); go(n.id); }}>{t(n.key)}</a>
        ))}
        <button type="button" className="btn btn--primary" onClick={() => { document.body.style.overflow = ''; setOpen(false); requestAnimationFrame(onConsult); }}>{t('cta.consult')}</button>
      </div>
    </header>
  );
}

export function ScrollProgress() {
  return <div className="sprogress" aria-hidden><span /></div>;
}

export function BackToTop({ show }: { show: boolean }) {
  const { t } = useI18n();
  return (
    <button type="button" className={`totop ${show ? 'is-on' : ''}`} aria-label={t('a11y.top')} tabIndex={show ? 0 : -1}
      onClick={() => scrollToId('top')} {...magneticHandlers(0.25)}>
      <ArrowUp size={20} />
    </button>
  );
}

export function Modal({ open, onClose, labelledBy, children, accent }: { open: boolean; onClose: () => void; labelledBy: string; children: ReactNode; accent?: string }) {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    const first = ref.current?.querySelector<HTMLElement>('button, a, input, select');
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>('button, a[href], input, select, textarea');
        if (!f.length) return;
        const a = f[0], b = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus(); }
        else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; prev?.focus(); };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="modal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal__card" role="dialog" aria-modal="true" aria-labelledby={labelledBy} ref={ref} style={accent ? ({ '--accent': accent } as React.CSSProperties) : undefined}>
        <button type="button" className="modal__x" aria-label={t('a11y.close')} onClick={onClose}><X size={20} /></button>
        {children}
      </div>
    </div>
  );
}

export function SectionHead({ kicker, title, center }: { kicker: string; title: string; center?: boolean }) {
  return (
    <div className={`shead reveal ${center ? 'shead--center' : ''}`}>
      <span className="kicker">{kicker}</span>
      <h2>{title}</h2>
    </div>
  );
}

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Logo />
          <p className="muted footer__about">{t('footer.about')}</p>
          <div className="socials">
            <a href="https://t.me/" target="_blank" rel="noreferrer" aria-label="Telegram"><Send size={18} /></a>
            <a href="https://instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a>
            <a href="https://youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube size={18} /></a>
          </div>
        </div>
        <div>
          <h3>{t('footer.nav')}</h3>
          <ul>
            {NAV.map((n) => (
              <li key={n.id}><a href={`#${n.id}`} onClick={(e) => { e.preventDefault(); scrollToId(n.id); }}>{t(n.key)}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h3>{t('footer.contact')}</h3>
          <ul className="footer__contacts">
            <li><Phone size={16} /> <a href="tel:+998000000000">+998 00 000 00 00</a> <small className="muted">(demo)</small></li>
            <li><Mail size={16} /> <a href="mailto:hello@orbita.example">hello@orbita.example</a></li>
            <li><MapPin size={16} /> <span>Toshkent, O‘zbekiston</span></li>
          </ul>
        </div>
      </div>
      <div className="container footer__bottom muted">© {new Date().getFullYear()} Orbita IT Academy. {t('footer.rights')}</div>
    </footer>
  );
}
