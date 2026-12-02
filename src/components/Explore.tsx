import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Camera, Sparkles } from 'lucide-react';
import { CHAPTERS } from '../data/story';
import { EXPLORE } from '../data/verified';
import { useI18n } from '../lib/i18n';
import { SectionHead } from './Layout';
import { CssStair, canWebGL, isLite } from './Staircase';
import { stair } from './stairShared';

const StairScene = lazy(() => import('./StairScene'));

export function Explore() {
  const { t, tr } = useI18n();
  const [view, setView] = useState(EXPLORE[0].id);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [photo, setPhoto] = useState(0);
  const [gl] = useState(canWebGL);
  const [lite] = useState(isLite);
  const ref = useRef<HTMLDivElement>(null);
  const spot = EXPLORE.find((s) => s.id === view)!;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      setVisible(e.isIntersecting);
      if (e.isIntersecting) setNear(true);
    }, { rootMargin: '250px' });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => { stair.doorsOpen = visible ? 1 : 0; if (visible) { stair.mouse.x = 0; stair.mouse.y = 0; } }, [visible]);
  useEffect(() => setPhoto(0), [view]);

  return (
    <section id="explore" className="section explore">
      <div className="container">
        <SectionHead kicker={t('explore.kicker')} title={t('explore.title')} />
        <p className="muted explore__hint reveal">{t('explore.hint')}</p>
        <div className="explore__grid reveal reveal--clip" ref={ref}>
          <div className="explore__stage"
            onPointerMove={(e) => { if (e.pointerType !== 'mouse') return; const r = e.currentTarget.getBoundingClientRect(); stair.mouse.x = ((e.clientX - r.left) / r.width) * 2 - 1; stair.mouse.y = -(((e.clientY - r.top) / r.height) * 2 - 1); }}
            onPointerLeave={() => { stair.mouse.x = 0; stair.mouse.y = 0; }}>
            {gl && near ? (
              <Suspense fallback={<CssStair />}>
                <StairScene images={CHAPTERS.map((c) => c.image)} active={null} lite={lite} running={visible} mode="explore" view={view} onHotspot={setView} />
              </Suspense>
            ) : <CssStair />}
            <div className="explore__tabs" role="tablist" aria-label={t('explore.title')}>
              {EXPLORE.map((s, i) => (
                <button key={s.id} role="tab" type="button" aria-selected={view === s.id} className={view === s.id ? 'is-on' : ''} onClick={() => setView(s.id)}>
                  <span>0{i + 1}</span>{tr(s.title)}
                </button>
              ))}
            </div>
          </div>
          <aside className="explore__panel" key={spot.id} role="tabpanel">
            <span className={`vbadge ${spot.kind === 'documented' ? 'vbadge--ok' : 'vbadge--concept'}`}>
              {spot.kind === 'documented' ? <Camera size={13} /> : <Sparkles size={13} />}
              {spot.kind === 'documented' ? t('explore.documented') : t('explore.conceptual')}
            </span>
            <h3>{tr(spot.title)}</h3>
            <p className="muted">{tr(spot.text)}</p>
            <div className="explore__photo">
              <img src={spot.photos[photo]} alt={tr(spot.title)} />
              <span>{t('explore.real')}</span>
            </div>
            <div className="explore__thumbs">
              {spot.photos.map((p, i) => (
                <button key={p} type="button" className={i === photo ? 'is-on' : ''} onClick={() => setPhoto(i)} aria-label={`${i + 1}`}><img src={p} alt="" /></button>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
