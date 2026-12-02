import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowUp, Menu, X, Phone, Send, Instagram, Youtube, Mail, MapPin } from 'lucide-react';
import { LANGS, useI18n, type UIKey } from '../lib/i18n';
import { magneticHandlers, scrollToId } from '../lib/hooks';
import { CONTACTS } from '../data/verified';

/** Minimal top navigation (only sections that carry real content). */
export const NAV: { id: string; key: UIKey }[] = [
  { id: 'about', key: 'nav.about' },
  { id: 'courses', key: 'nav.courses' },
  { id: 'mentors', key: 'nav.mentors' },
  { id: 'projects', key: 'nav.projects' },
  { id: 'contact', key: 'nav.contact' },
];
/** Full section list, used in the footer. */
export const FOOTER_NAV: { id: string; key: UIKey }[] = [
  { id: 'story', key: 'nav.story' },
  { id: 'explore', key: 'nav.explore' },
  ...NAV.slice(0, 2),
  { id: 'quiz', key: 'nav.quiz' },
  NAV[2], NAV[3],
  { id: 'gallery', key: 'nav.gallery' },
  { id: 'branches', key: 'nav.branches' },
  { id: 'faq', key: 'nav.faq' },
  NAV[4],
];

export function Marquee({ text, reverse }: { text: string; reverse?: boolean }) {
  return (
    <div className={`marquee ${reverse ? 'marquee--rev' : ''}`} aria-hidden>
      <div className="marquee__track">{Array.from({ length: 4 }, (_, i) => <span key={i}>{text}</span>)}</div>
    </div>
  );
}

export function Logo({ size = 150 }: { size?: number }) {
  return <img className="logo" src="/cc/logo.webp" alt="CoddyCamp IT Academy" width={size} height={Math.round(size * 0.56)} />;
}

export function Navbar({ scrolled, onConsult, intro }: { scrolled: boolean; onConsult: () => void; intro: boolean }) {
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
    <header className={`nav ${scrolled ? 'nav--solid' : ''} ${open ? 'nav--open' : ''} ${intro && !open ? 'nav--intro' : ''}`}>
      <div className="container nav__inner">
        <a href="#summit" className="nav__brand" onClick={(e) => { e.preventDefault(); go('summit'); }} aria-label="CoddyCamp IT Academy">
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
          <a className="nav__phone" href={CONTACTS.phoneHref}><small>{t('cta.contact')}</small>{CONTACTS.phone}</a>
          <button type="button" className="btn btn--primary btn--sm nav__cta" onClick={onConsult}>{t('cta.consult')}</button>
          <button type="button" className="nav__burger" aria-label={t('a11y.menu')} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
      <div id="mobile-menu" className="mnav" hidden={!open}>
        {NAV.map((n, i) => (
          <a key={n.id} href={`#${n.id}`} style={{ animationDelay: `${i * 40}ms` }} onClick={(e) => { e.preventDefault(); go(n.id); }}>{t(n.key)}</a>
        ))}
        <a className="mnav__phone" href={CONTACTS.phoneHref}><Phone size={18} /> {CONTACTS.phone}</a>
        <button type="button" className="btn btn--primary" onClick={() => { document.body.style.overflow = ''; setOpen(false); requestAnimationFrame(onConsult); }}>{t('cta.consult')}</button>
      </div>
    </header>
  );
}

export function ScrollProgress() {
  return <div className="sprogress" aria-hidden><span /></div>;
}

export function BackToTop() {
  const { t } = useI18n();
  // only after the staircase, so it never covers the staircase controls
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => {
      const s = document.getElementById('summit');
      setShow(!!s && s.getBoundingClientRect().top < window.innerHeight * 0.5);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <button type="button" className={`totop ${show ? 'is-on' : ''}`} aria-label={t('a11y.top')} tabIndex={show ? 0 : -1}
      onClick={() => scrollToId('story')} {...magneticHandlers(0.25)}>
      <ArrowUp size={20} />
    </button>
  );
}

export function Modal({ open, onClose, labelledBy, children, accent }: { open: boolean; onClose: () => void; labelledBy: string; children: ReactNode; accent?: string }) {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    ref.current?.querySelector<HTMLElement>('button, a, input, select')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRef.current();
      if (e.key === 'Tab' && ref.current) {
        const f = ref.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input, select, textarea');
        if (!f.length) return;
        const a = f[0], b = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus(); }
        else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; prev?.focus({ preventScroll: true }); };
  }, [open]);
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
    <div className={`shead reveal reveal--words ${center ? 'shead--center' : ''}`}>
      <span className="kicker">{kicker}</span>
      <h2 aria-label={title}>{title.split(' ').map((w, i) => <span key={i} className="w" aria-hidden><span style={{ transitionDelay: `${120 + i * 70}ms` }}>{w}</span></span>)}</h2>
    </div>
  );
}

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Logo size={170} />
          <p className="footer__about">{t('footer.about')}</p>
        </div>
        <div>
          <h3>{t('footer.nav')}</h3>
          <ul>
            {FOOTER_NAV.map((n) => (
              <li key={n.id}><a href={`#${n.id}`} onClick={(e) => { e.preventDefault(); scrollToId(n.id); }}>{t(n.key)}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h3>{t('footer.contact')}</h3>
          <ul className="footer__contacts">
            <li><Phone size={16} /> <a href={CONTACTS.phoneHref}>{CONTACTS.phone}</a></li>
            <li><Mail size={16} /> <a href={`mailto:${CONTACTS.email}`}>{CONTACTS.email}</a></li>
            <li><MapPin size={16} /> <span>Toshkent, 6 filial</span></li>
          </ul>
          <h3 className="footer__h3b">{t('footer.social')}</h3>
          <div className="socials">
            <a href={CONTACTS.telegram} target="_blank" rel="noreferrer" aria-label="Telegram"><Send size={18} /></a>
            <a href={CONTACTS.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a>
            <a href={CONTACTS.youtube} target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube size={18} /></a>
          </div>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} CoddyCamp IT Academy</span>
        <span>{t('footer.credit')}</span>
      </div>
    </footer>
  );
}
