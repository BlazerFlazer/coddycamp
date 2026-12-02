import { useEffect, useState } from 'react';
import { useI18n } from '../lib/i18n';
import { prefersReducedMotion } from '../lib/hooks';
import { canWebGL } from './Staircase';

const preload = (src: string) => new Promise<void>((res) => { const i = new Image(); i.onload = i.onerror = () => res(); i.src = src; });

/** Full-screen brand loader: real progress (3D chunk + key images) with an animated mark. */
export function Loader({ onDone }: { onDone: () => void }) {
  const { t } = useI18n();
  const [pct, setPct] = useState(0);
  const [out, setOut] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    let raf = 0;
    let cur = 0;
    let done = 0;
    const tasks: Promise<unknown>[] = [preload('/cc/logo.webp'), preload('/cc/gallery/g14.webp'), preload('/cc/gallery/g9.webp')];
    if (canWebGL()) tasks.push(import('./StairScene'));
    const total = tasks.length;
    tasks.forEach((p) => p.then(() => { done++; }, () => { done++; }));
    const t0 = performance.now();
    const minTime = prefersReducedMotion() ? 300 : 1600;
    const tick = () => {
      const target = (done / total) * 100;
      cur += (target - cur) * 0.08 + 0.15;
      cur = Math.min(cur, target);
      setPct(Math.round(cur));
      const elapsed = performance.now() - t0;
      if ((done === total && cur > 99.4 && elapsed > minTime) || elapsed > 9000) {
        setPct(100);
        setOut(true);
        document.body.style.overflow = '';
        window.scrollTo(0, 0);
        onDone();
        setTimeout(() => setGone(true), 1100);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); document.body.style.overflow = ''; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (gone) return null;
  return (
    <div className={`loader ${out ? 'is-out' : ''}`} role="status" aria-live="polite" aria-label={t('loader.label')}>
      <svg className="loader__mark" viewBox="0 0 136 164" aria-hidden>
        <path d="M45 0 H95 L135 40 L75 100 H25 L85 40 Z" />
        <path d="M60 62 H110 L50 122 L90 162 H40 L0 122 Z" />
      </svg>
      <div className="loader__bottom">
        <span>{t('loader.label')}</span>
        <strong>{String(pct).padStart(3, '0')}</strong>
      </div>
      <div className="loader__bar"><span style={{ width: `${pct}%` }} /></div>
    </div>
  );
}
