import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowRight, Sparkles, ChevronDown } from 'lucide-react';
import { useI18n, type UIKey } from '../lib/i18n';
import { magneticHandlers, prefersReducedMotion, scrollToId, useCountUp } from '../lib/hooks';

const HeroScene = lazy(() => import('./HeroScene'));

function canWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch { return false; }
}

function Stat({ value, suffix, label, prefix }: { value: number; suffix?: string; prefix?: string; label: UIKey }) {
  const { t } = useI18n();
  const [ref, v] = useCountUp(value);
  return (
    <div className="hstat">
      <strong><span ref={ref}>{prefix}{v}</span>{suffix}</strong>
      <span>{t(label)}</span>
    </div>
  );
}

export function Hero({ onConsult }: { onConsult: () => void }) {
  const { t } = useI18n();
  const [reduced] = useState(prefersReducedMotion);
  const [gl] = useState(canWebGL);
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    const onMove = (e: PointerEvent) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      layer.current?.style.setProperty('--hx', String(x));
      layer.current?.style.setProperty('--hy', String(y));
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduced]);

  return (
    <section id="top" className="hero" ref={layer}>
      <div className="hero__bg" aria-hidden>
        <div className="hero__grid" />
        <div className="blob blob--a" />
        <div className="blob blob--b" />
        <div className="blob blob--c" />
      </div>
      <div className="hero__scene" aria-hidden>
        {gl ? (
          <Suspense fallback={<div className="orb-fallback" />}>
            <HeroScene reduced={reduced} />
          </Suspense>
        ) : <div className="orb-fallback" />}
      </div>

      {/* floating parallax chips */}
      <div className="chips" aria-hidden>
        <span className="chip chip--1">{'{ code }'}</span>
        <span className="chip chip--2">⚙ Robot</span>
        <span className="chip chip--3">✦ Design</span>
        <span className="chip chip--4">▶ Game</span>
      </div>

      <div className="container hero__content">
        <span className="badge reveal"><Sparkles size={14} /> {t('hero.badge')}</span>
        <h1 className="hero__title reveal" key={t('hero.title')}>
          {t('hero.title').split(' ').map((w, i) => (
            <span key={i} className="word" style={{ animationDelay: `${120 + i * 70}ms` }}>{w}&nbsp;</span>
          ))}
        </h1>
        <p className="hero__sub reveal">{t('hero.sub')}</p>
        <div className="hero__ctas reveal">
          <button type="button" className="btn btn--primary btn--lg" onClick={onConsult} {...magneticHandlers()}>
            {t('cta.consult')} <ArrowRight size={18} />
          </button>
          <button type="button" className="btn btn--ghost btn--lg" onClick={() => scrollToId('courses')} {...magneticHandlers(0.2)}>
            {t('cta.courses')}
          </button>
        </div>
        <div className="hero__stats reveal">
          <Stat value={7} suffix="–17" label="stat.ages" />
          <Stat value={5} label="stat.tracks" />
          <Stat value={12} prefix="≤" label="stat.group" />
          <Stat value={90} label="stat.lesson" />
        </div>
      </div>

      <button type="button" className="scrollcue" onClick={() => scrollToId('about')} aria-label={t('hero.scroll')}>
        <span className="scrollcue__mouse"><span /></span>
        <span className="scrollcue__txt">{t('hero.scroll')}</span>
        <ChevronDown size={16} />
      </button>
    </section>
  );
}
