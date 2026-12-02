import { useEffect, useState } from 'react';
import { Users, Award, Coins, Brain, PartyPopper, GraduationCap, ChevronLeft, ChevronRight, MapPin, ExternalLink, Plus, Quote, Info, Check, Sparkles } from 'lucide-react';
import { BRANCHES, EVENTS, FAQ, GALLERY, HACKATHON_2026, MENTORS, PARENT_QUOTES, STATS, TEAM_PROJECTS, WHY } from '../data/verified';
import { useI18n } from '../lib/i18n';
import { prefersReducedMotion, tiltHandlers, useCountUp } from '../lib/hooks';
import { Modal, SectionHead } from './Layout';
import { StatusBadge } from './Staircase';

export function Note({ children }: { children: React.ReactNode }) {
  return <p className="demonote"><Info size={14} /> {children}</p>;
}

function Counter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [ref, v] = useCountUp(value);
  return (
    <div className="counter">
      <strong><span ref={ref}>{v}</span>{suffix}</strong>
      <span>{label}</span>
    </div>
  );
}

export function About() {
  const { t, tr } = useI18n();
  return (
    <section id="about" className="section about">
      <div className="container about__grid">
        <div className="about__main card reveal reveal--clip">
          <SectionHead kicker={t('about.kicker')} title={t('about.title')} />
          <p className="lead">{t('about.text')}</p>
          <div className="counters">
            {STATS.map((s, i) => <Counter key={i} value={s.value} suffix={s.suffix} label={tr(s.label)} />)}
          </div>
          <p className="muted small">{t('about.statsNote')}</p>
        </div>
        <div className="diploma reveal reveal--right">
          <span className="diploma__icon"><Award size={28} /></span>
          <h3>{t('about.diploma')}</h3>
          <p>{t('about.diploma.text')}</p>
          <ul>
            <li><Check size={16} /> {t('about.diploma.1')}</li>
            <li><Check size={16} /> {t('about.diploma.2')}</li>
          </ul>
          <div className="diploma__card" aria-hidden>
            <img src="/cc/logo.webp" alt="" />
            <span>CERTIFICATE</span>
            <i /><i /><i />
          </div>
        </div>
      </div>
    </section>
  );
}

const WHY_ICONS = { Users, Award, Coins, Brain, PartyPopper, GraduationCap } as const;

export function Why() {
  const { t, tr } = useI18n();
  return (
    <section id="why" className="section">
      <div className="container">
        <SectionHead kicker={t('why.kicker')} title={t('why.title')} center />
        <div className="why__grid">
          {WHY.map((w, i) => {
            const Icon = WHY_ICONS[w.icon as keyof typeof WHY_ICONS];
            return (
              <article key={i} className={`wcard tilt reveal ${i % 2 ? 'reveal--right' : 'reveal--left'}`} style={{ transitionDelay: `${i * 90}ms` }} {...tiltHandlers(6)}>
                <div className="tilt__shine" />
                <span className="wcard__icon"><Icon size={24} /></span>
                <h3>{tr(w.title)}</h3>
                <p className="muted">{tr(w.text)}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Mentors() {
  const { t, tr } = useI18n();
  const [openId, setOpenId] = useState<string | null>(null);
  const m = MENTORS.find((x) => x.id === openId);
  return (
    <section id="mentors" className="section section--alt">
      <div className="container">
        <SectionHead kicker={t('mentors.kicker')} title={t('mentors.title')} center />
        <p className="lead center mentors__sub reveal">{t('mentors.sub')}</p>
        <div className="mentor__grid">
          {MENTORS.map((x, i) => (
            <article key={x.id} className="mcard reveal reveal--curtain tilt" style={{ transitionDelay: `${i * 70}ms` }} {...tiltHandlers(6)}>
              <div className="mcard__photo"><img src={x.image} alt={`${x.name} — ${tr(x.role)}`} loading="lazy" width={405} height={504} /></div>
              <div className="mcard__info">
                <span className="muted small">{tr(x.role)}</span>
                <strong>{x.name}</strong>
                <button type="button" className="btn btn--primary btn--sm" onClick={() => setOpenId(x.id)} aria-haspopup="dialog">{t('mentors.more')}</button>
              </div>
            </article>
          ))}
        </div>
      </div>
      <Modal open={!!m} onClose={() => setOpenId(null)} labelledBy="mentor-title">
        {m && (
          <div className="mmodal">
            <div className="mmodal__photo"><img src={m.image} alt={m.name} /></div>
            <div className="cmodal__body">
              <span className="kicker">{tr(m.role)}</span>
              <h3 id="mentor-title">{m.name}</h3>
              <p>{tr(m.story)}</p>
              <div className="outcome"><Sparkles size={18} /><div><strong>{t('mentors.power')}:</strong> {tr(m.superpower)}</div></div>
              <div className="cmodal__facts cmodal__facts--1"><div><span>{t('mentors.edu')}</span><strong>{m.education}</strong></div></div>
              <StatusBadge status={m.status} source={m.source} />
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}

export function Gallery() {
  const { t, tr } = useI18n();
  const [idx, setIdx] = useState<number | null>(null);
  const n = GALLERY.length;
  const ph = idx !== null ? GALLERY[idx] : null;
  return (
    <section id="gallery" className="section">
      <div className="container">
        <SectionHead kicker={t('gallery.kicker')} title={t('gallery.title')} />
        <div className="gallery">
          {GALLERY.map((p, i) => (
            <button key={p.src} type="button" className={`gitem reveal reveal--zoom gitem--${i % 5}`} style={{ transitionDelay: `${(i % 4) * 80}ms` }} onClick={() => setIdx(i)} aria-haspopup="dialog" aria-label={tr(p.caption)}>
              <img src={p.src} alt={tr(p.caption)} loading="lazy" />
              <span className="gitem__cap">{tr(p.caption)}</span>
            </button>
          ))}
        </div>
        <Note>{t('gallery.note')}</Note>
      </div>
      <Modal open={!!ph} onClose={() => setIdx(null)} labelledBy="gal-title">
        {ph && (
          <div className="lightbox">
            <img src={ph.src} alt={tr(ph.caption)} />
            <div className="lightbox__bar">
              <button type="button" className="iconbtn" aria-label="←" onClick={() => setIdx((idx! - 1 + n) % n)}><ChevronLeft size={20} /></button>
              <div><strong id="gal-title">{tr(ph.caption)}</strong> <span className="muted small">{idx! + 1} / {n}</span></div>
              <StatusBadge status={ph.status} source={ph.source} />
              <button type="button" className="iconbtn" aria-label="→" onClick={() => setIdx((idx! + 1) % n)}><ChevronRight size={20} /></button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}

const MEDAL = ['🥇', '🥈', '🥉'];

export function Projects() {
  const { t, tr, lang } = useI18n();
  const fmt = (d: string) => new Date(d + 'T12:00:00').toLocaleDateString(lang === 'uz' ? 'uz-UZ' : lang === 'ru' ? 'ru-RU' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  return (
    <section id="projects" className="section section--alt">
      <div className="container">
        <SectionHead kicker={t('hack.kicker')} title={t('hack.title')} />
        <p className="lead reveal">{tr(HACKATHON_2026.summary)}</p>
        <div className="podium">
          {TEAM_PROJECTS.map((p, i) => (
            <article key={p.team} className={`pod pod--${p.place} reveal reveal--rise tilt`} style={{ transitionDelay: `${[200, 0, 400][i]}ms` }} {...tiltHandlers(6)}>
              <span className="pod__medal" aria-hidden>{MEDAL[p.place - 1]}</span>
              <span className="kicker">{p.place}{t('hack.place')} · {t('hack.team')}</span>
              <h3>{p.team}</h3>
              <strong className="pod__title">{tr(p.title)}</strong>
              <p className="muted">{tr(p.text)}</p>
              <StatusBadge status={p.status} source={p.source} />
              <span className="pod__base" aria-hidden>{p.place}</span>
            </article>
          ))}
        </div>
        <h3 className="events__title reveal">{t('events.title')}</h3>
        <ol className="timeline">
          {EVENTS.map((e, i) => (
            <li key={e.date} className="reveal reveal--slide" style={{ transitionDelay: `${i * 120}ms` }}>
              <time dateTime={e.date}>{fmt(e.date)}</time>
              <div>
                <strong>{tr(e.title)}</strong>
                <p className="muted">{tr(e.text)}</p>
                <a className="linkbtn" href={e.source} target="_blank" rel="noreferrer">{t('events.source')} <ExternalLink size={13} /></a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Testimonials() {
  const { t, tr } = useI18n();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = PARENT_QUOTES.length;
  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const id = setInterval(() => setI((x) => (x + 1) % n), 6500);
    return () => clearInterval(id);
  }, [paused, n]);
  return (
    <section id="reviews" className="section">
      <div className="container">
        <SectionHead kicker={t('reviews.kicker')} title={t('reviews.title')} center />
        <div className="slider reveal reveal--scale" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
          onKeyDown={(e) => { if (e.key === 'ArrowRight') setI((x) => (x + 1) % n); if (e.key === 'ArrowLeft') setI((x) => (x - 1 + n) % n); }}
          role="region" aria-roledescription="carousel" aria-label={t('reviews.title')}>
          <div className="slider__track" style={{ transform: `translateX(-${i * 100}%)` }}>
            {PARENT_QUOTES.map((r, k) => (
              <figure key={k} className="slide" aria-hidden={k !== i} role="group" aria-roledescription="slide" aria-label={`${k + 1} / ${n}`}>
                <Quote size={34} className="slide__q" />
                <blockquote>{tr(r.text)}</blockquote>
                <figcaption><img src="/cc/stars.svg" alt="" width={110} height={20} /> {t('reviews.who')}</figcaption>
              </figure>
            ))}
          </div>
          <div className="slider__nav">
            <button type="button" className="iconbtn" aria-label={t('reviews.prev')} onClick={() => setI((x) => (x - 1 + n) % n)}><ChevronLeft size={20} /></button>
            <div className="dots">
              {PARENT_QUOTES.map((_, k) => <button key={k} type="button" className={k === i ? 'is-on' : ''} aria-label={`${k + 1}`} aria-current={k === i} onClick={() => setI(k)} />)}
            </div>
            <button type="button" className="iconbtn" aria-label={t('reviews.next')} onClick={() => setI((x) => (x + 1) % n)}><ChevronRight size={20} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Branches() {
  const { t, tr } = useI18n();
  return (
    <section id="branches" className="section section--alt">
      <div className="container">
        <SectionHead kicker={t('branches.kicker')} title={t('branches.title')} />
        <div className="branch__grid">
          {BRANCHES.map((b, i) => (
            <article key={b.id} className="bcard reveal reveal--drop tilt" style={{ transitionDelay: `${(i % 3) * 70}ms` }} {...tiltHandlers(5)}>
              <div className="bcard__map" aria-hidden><span className="pin" /><span className="pulse" /></div>
              <span className="kicker">CoddyCamp</span>
              <h3>{b.name}</h3>
              <p><MapPin size={15} /> {b.address}</p>
              <p className="muted">{tr(b.landmark)}</p>
              <a className="btn btn--soft" href={b.map} target="_blank" rel="noreferrer">{t('branches.map')} <ExternalLink size={15} /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const { t, tr } = useI18n();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="section">
      <div className="container faq">
        <SectionHead kicker={t('faq.kicker')} title={t('faq.title')} />
        <div className="faq__list">
          {FAQ.map((f, i) => {
            const on = open === i;
            return (
              <div key={i} className={`faq__item reveal reveal--slide ${on ? 'is-open' : ''}`} style={{ transitionDelay: `${i * 70}ms` }}>
                <h3>
                  <button type="button" aria-expanded={on} aria-controls={`faq-${i}`} id={`faq-b-${i}`} onClick={() => setOpen(on ? null : i)}>
                    {tr(f.q)} <span className="faq__plus" aria-hidden><Plus size={18} /></span>
                  </button>
                </h3>
                <div id={`faq-${i}`} role="region" aria-labelledby={`faq-b-${i}`} className="faq__a"><div><p className="muted">{tr(f.a)}</p></div></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
