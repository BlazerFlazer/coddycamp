import { ArrowRight, ArrowDown } from 'lucide-react';
import { STATS } from '../data/verified';
import { useI18n } from '../lib/i18n';
import { magneticHandlers, scrollToId, useCountUp } from '../lib/hooks';

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [ref, v] = useCountUp(value, 1800);
  return (
    <div className="sstat">
      <strong><span ref={ref}>{v}</span>{suffix}</strong>
      <span>{label}</span>
    </div>
  );
}

export function Summit() {
  const { t, tr } = useI18n();
  return (
    <section id="summit" className="summit">
      <div className="summit__bg" aria-hidden>
        <span className="ribbon ribbon--a" />
        <span className="ribbon ribbon--b" />
        <span className="summit__glow" />
      </div>
      <div className="container summit__inner">
        <div className="summit__logo reveal"><img src="/cc/logo.webp" alt="CoddyCamp IT Academy" width={320} height={180} /></div>
        <span className="kicker reveal">{t('summit.kicker')}</span>
        <h1 className="summit__title reveal">{t('summit.title')}</h1>
        <p className="summit__sub reveal">{t('summit.sub')}</p>
        <div className="summit__ctas reveal">
          <button type="button" className="btn btn--primary btn--lg" onClick={() => scrollToId('about')} {...magneticHandlers()}>{t('summit.enter')} <ArrowDown size={18} /></button>
          <button type="button" className="btn btn--outline btn--lg" onClick={() => scrollToId('courses')} {...magneticHandlers(0.2)}>{t('cta.courses')} <ArrowRight size={18} /></button>
        </div>
        <div className="summit__pills reveal" aria-hidden>
          <span className="pill pill--lime">IT</span><span className="pill pill--lime">Grafik dizayn</span><span className="pill pill--lime">Robototexnika</span>
        </div>
        <div className="summit__stats reveal">
          {STATS.map((s, i) => <Stat key={i} value={s.value} suffix={s.suffix} label={tr(s.label)} />)}
        </div>
        <p className="muted small">{t('about.statsNote')}</p>
      </div>
    </section>
  );
}
