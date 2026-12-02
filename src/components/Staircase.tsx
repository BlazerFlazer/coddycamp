import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, ChevronsDown, BookOpen, ExternalLink, ShieldCheck, AlertTriangle, MousePointer2, Box } from 'lucide-react';
import { CHAPTERS } from '../data/story';
import { useI18n } from '../lib/i18n';
import { prefersReducedMotion, scrollToId } from '../lib/hooks';
import { Modal } from './Layout';
import { INTRO_HOLDS, stair } from './stairShared';

const StairScene = lazy(() => import('./StairScene'));
const N = CHAPTERS.length;
const HOLDS = INTRO_HOLDS + N + 1; // intro stops + chapters + summit

export function canWebGL() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}
export const isLite = () => window.matchMedia('(max-width: 760px), (pointer: coarse)').matches;

/** CSS fallback while the 3D chunk loads (or without WebGL). */
export function CssStair() {
  return (
    <div className="cssstair" aria-hidden>
      <img src="/cc/gallery/g14.webp" alt="" className="cssstair__photo" />
    </div>
  );
}

export function StatusBadge({ status, source }: { status: string; source?: string | null }) {
  const { t } = useI18n();
  const ok = status === 'verified' || status === 'from-site-filename';
  return (
    <span className={`vbadge ${ok ? 'vbadge--ok' : 'vbadge--todo'}`}>
      {ok ? <ShieldCheck size={13} /> : <AlertTriangle size={13} />}
      {status === 'verified' ? t('status.verified') : status === 'from-site-filename' ? t('status.file') : t('status.needs')}
      {source && ok && <a href={source} target="_blank" rel="noreferrer" aria-label={t('status.source')}><ExternalLink size={12} /></a>}
    </span>
  );
}

function SplitLetters({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {[...text].map((ch, i) => <span key={i} aria-hidden style={{ '--d': `${i * 55}ms` } as React.CSSProperties}>{ch}</span>)}
    </span>
  );
}

export function Staircase({ started }: { started: boolean }) {
  const { t, tr } = useI18n();
  const sec = useRef<HTMLElement>(null);
  const sticky = useRef<HTMLDivElement>(null);
  const [hold, setHold] = useState(0);
  const [moving, setMoving] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [visible, setVisible] = useState(true);
  const [gl] = useState(canWebGL);
  const [lite] = useState(isLite);
  const [reduced] = useState(prefersReducedMotion);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '100px' });
    if (sec.current) io.observe(sec.current);
    return () => io.disconnect();
  }, []);

  // scroll → progress
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = sec.current;
      if (!el) return;
      const total = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total));
      stair.p = p;
      stair.seg = p * (HOLDS - 1);
      sticky.current?.style.setProperty('--sp', p.toFixed(4));
      const k = Math.round(stair.seg);
      setHold(k);
      setMoving(Math.abs(stair.seg - k) > 0.24);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);

  // mouse look + drag look
  useEffect(() => {
    const el = sticky.current;
    if (!el) return;
    let last: { x: number; y: number } | null = null;
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && !prefersReducedMotion()) {
        stair.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
        stair.mouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
      }
      if (last && stair.drag.active) {
        stair.drag.x = Math.max(-1, Math.min(1, stair.drag.x + (e.clientX - last.x) / 400));
        stair.drag.y = Math.max(-0.6, Math.min(0.6, stair.drag.y - (e.clientY - last.y) / 600));
        last = { x: e.clientX, y: e.clientY };
      }
    };
    const down = (e: PointerEvent) => { if ((e.target as HTMLElement).closest('button, a')) return; stair.drag.active = true; last = { x: e.clientX, y: e.clientY }; };
    const up = () => { stair.drag.active = false; last = null; };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerdown', down); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); };
  }, []);

  const goHold = useCallback((k: number) => {
    const el = sec.current;
    if (!el) return;
    const total = el.offsetHeight - window.innerHeight;
    const top = el.offsetTop + (Math.max(0, Math.min(HOLDS - 1, k)) / (HOLDS - 1)) * total;
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }, []);

  const chapterIdx = hold >= INTRO_HOLDS && hold < INTRO_HOLDS + N ? hold - INTRO_HOLDS : null;
  const showCard = chapterIdx !== null && !moving;
  const ch = chapterIdx !== null ? CHAPTERS[chapterIdx] : null;
  const modalCh = open !== null ? CHAPTERS[open] : null;
  const scene = !moving ? hold : -1;
  const openStation = (i: number) => { setOpen(i); if (hold !== i + INTRO_HOLDS) goHold(i + INTRO_HOLDS); };

  return (
    <section id="story" ref={sec} className={`stair ${started ? 'is-started' : ''}`} style={{ height: `${HOLDS * 95}vh` }} aria-label={t('stair.intro.title')}>
      <div className="stair__sticky" ref={sticky}>
        <div className="stair__canvas">
          {gl ? (
            <Suspense fallback={<CssStair />}>
              <StairScene images={CHAPTERS.map((c) => c.image)} active={chapterIdx} onSelect={openStation} lite={lite} running={visible} started={started} reduced={reduced} />
            </Suspense>
          ) : <CssStair />}
        </div>
        <div className="stair__vignette" aria-hidden />
        <div className={`stair__scrim ${hold <= 3 && !moving && hold !== 1 ? 'is-on' : ''}`} aria-hidden />

        {/* SCENE 1 — arrival */}
        <div className={`jscene jscene--arrival ${scene === 0 && started ? 'is-on' : ''}`}>
          <span className="kicker kicker--light">{t('intro.kicker')}</span>
          <h1 className="giant"><SplitLetters text="CODDY" className="giant__line" /><SplitLetters text="CAMP" className="giant__line giant__line--o" /></h1>
          <p>{t('intro.sub')}</p>
          <div className="jscene__ctas">
            <button type="button" className="btn btn--primary btn--lg" onClick={() => goHold(1)}>{t('intro.start')} <ChevronsDown size={18} /></button>
            <button type="button" className="btn btn--glass btn--lg" onClick={() => scrollToId('summit')}>{t('intro.skip')}</button>
          </div>
          <span className="jscene__note"><Box size={13} /> {t('intro.recon')}</span>
        </div>

        {/* SCENE 2 — discovery */}
        <div className={`jscene jscene--logo ${scene === 1 ? 'is-on' : ''}`}>
          <img src="/cc/logo.webp" alt="CoddyCamp IT Academy" className="jscene__logo" />
          <p className="jscene__headline">{t('intro.headline')}</p>
        </div>

        {/* SCENE 3 — entering */}
        <div className={`jscene jscene--enter ${scene === 2 ? 'is-on' : ''}`}>
          <h2 className="giant giant--md"><SplitLetters text={t('intro.welcome')} className="giant__line" /></h2>
          <span className="jscene__note">{t('intro.concept')}</span>
        </div>

        {/* SCENE 4 — lobby → story */}
        <div className={`jscene jscene--lobby ${scene === 3 ? 'is-on' : ''}`}>
          <span className="kicker kicker--light">{t('nav.story')}</span>
          <h2>{t('stair.intro.title')}</h2>
          <p>{t('stair.intro.sub')}</p>
          <button type="button" className="btn btn--primary" onClick={() => goHold(INTRO_HOLDS)}>{t('stair.next')} <ChevronsDown size={18} /></button>
          <span className="stair__drag"><MousePointer2 size={14} /> {t('stair.hint.drag')}</span>
        </div>

        {/* chapter card */}
        {ch && (
          <article key={ch.id} className={`chcard ${showCard ? 'is-on' : ''}`} aria-live="polite">
            <div className="chcard__top">
              <span className="chcard__num">{t('stair.chapter')} {String(chapterIdx! + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}</span>
              <span className="pill pill--lime">{tr(ch.marker)}</span>
            </div>
            <h2>{tr(ch.title)}</h2>
            <p>{tr(ch.short)}</p>
            <StatusBadge status={ch.status} source={ch.source} />
            <div className="chcard__actions">
              <button type="button" className="btn btn--primary" onClick={() => setOpen(chapterIdx)} aria-haspopup="dialog"><BookOpen size={17} /> {t('stair.read')}</button>
              <button type="button" className="iconbtn" aria-label={t('stair.prev')} onClick={() => goHold(hold - 1)}><ChevronLeft size={20} /></button>
              <button type="button" className="iconbtn" aria-label={t('stair.next')} onClick={() => goHold(hold + 1)}><ChevronRight size={20} /></button>
            </div>
            <span className="chcard__hint">{t('stair.clickStation')}</span>
          </article>
        )}

        {/* summit hint */}
        <div className={`stair__summit ${hold === HOLDS - 1 && !moving ? 'is-on' : ''}`}>
          <span className="kicker">{t('stair.summit')}</span>
          <button type="button" className="btn btn--primary btn--lg" onClick={() => scrollToId('summit')}>{t('stair.continue')} <ChevronsDown size={18} /></button>
        </div>

        {/* progress rail */}
        <nav className="srail" aria-label={t('nav.story')}>
          <span className="srail__line"><span /></span>
          {Array.from({ length: HOLDS }, (_, k) => {
            const label = k < INTRO_HOLDS ? t((['intro.r0', 'intro.r1', 'intro.r2', 'intro.r3'] as const)[k]) : k === HOLDS - 1 ? t('stair.summit') : tr(CHAPTERS[k - INTRO_HOLDS].title);
            return (
              <button key={k} type="button" className={`srail__dot ${k < INTRO_HOLDS ? 'srail__dot--intro' : ''} ${hold === k ? 'is-on' : ''} ${hold > k ? 'is-done' : ''}`} onClick={() => goHold(k)} aria-label={label} aria-current={hold === k ? 'step' : undefined}>
                <span className="srail__label">{label}</span>
              </button>
            );
          })}
        </nav>

        <div className="stair__bottom">
          <div className="stair__bar" aria-hidden><span /></div>
          <button type="button" className="btn btn--glass btn--sm" onClick={() => scrollToId('summit')}>{t('stair.skip')} <ArrowRight size={15} /></button>
        </div>
      </div>

      <Modal open={!!modalCh} onClose={() => setOpen(null)} labelledBy="story-title">
        {modalCh && (
          <div className="smodal">
            <div className="smodal__img"><img src={modalCh.image} alt={tr(modalCh.imageAlt)} /></div>
            <div className="smodal__body">
              <span className="kicker">{t('stair.chapter')} {String(open! + 1).padStart(2, '0')} · {tr(modalCh.marker)}</span>
              <h3 id="story-title">{tr(modalCh.title)}</h3>
              <p>{tr(modalCh.text)}</p>
              <StatusBadge status={modalCh.status} source={modalCh.source} />
              <div className="smodal__nav">
                <button type="button" className="btn btn--soft" disabled={open === 0} onClick={() => openStation(open! - 1)}><ChevronLeft size={16} /> {t('stair.prev')}</button>
                {open! < N - 1
                  ? <button type="button" className="btn btn--primary" onClick={() => openStation(open! + 1)}>{t('stair.next')} <ChevronRight size={16} /></button>
                  : <button type="button" className="btn btn--primary" onClick={() => { setOpen(null); goHold(HOLDS - 1); }}>{t('stair.summit')} <ChevronRight size={16} /></button>}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
