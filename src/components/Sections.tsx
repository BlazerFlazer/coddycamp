import { useEffect, useState } from 'react';
import { Users, Rocket, Trophy, Award, Cpu, MessageCircle, ChevronLeft, ChevronRight, MapPin, Clock, ExternalLink, Plus, Quote, Lightbulb, Hammer, FlaskConical, Presentation, Info } from 'lucide-react';
import { METHOD, WHY, PROJECTS, MENTORS, REVIEWS, BRANCHES, FAQ, type ProjectCat } from '../data/content';
import { useI18n } from '../lib/i18n';
import { prefersReducedMotion, tiltHandlers, useCountUp } from '../lib/hooks';
import { Modal, SectionHead } from './Layout';

export function DemoNote() {
  const { t } = useI18n();
  return <p className="demonote"><Info size={14} /> {t('demo')}</p>;
}

function Counter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [ref, v] = useCountUp(value);
  return (
    <div className="counter glass">
      <strong><span ref={ref}>{v}</span>{suffix}</strong>
      <span>{label}</span>
    </div>
  );
}

const METHOD_ICONS = [Lightbulb, Hammer, FlaskConical, Presentation];

export function About() {
  const { t, tr, lang } = useI18n();
  const labels = {
    uz: ['% amaliyot', 'ta yo‘nalish', 'o‘quvchigacha guruhda', 'yosh — boshlash mumkin'],
    ru: ['% практики', 'направлений', 'учеников макс. в группе', 'лет — можно начинать'],
    en: ['% hands-on', 'tracks', 'students max per group', 'years — the starting age'],
  }[lang];
  return (
    <section id="about" className="section about">
      <div className="parallax-ring" aria-hidden />
      <div className="container about__grid">
        <div>
          <SectionHead kicker={t('about.kicker')} title={t('about.title')} />
          <p className="lead reveal">{t('about.text')}</p>
          <div className="counters reveal">
            <Counter value={70} suffix="%" label={labels[0].replace('% ', '')} />
            <Counter value={5} suffix="" label={labels[1]} />
            <Counter value={12} suffix="" label={labels[2]} />
            <Counter value={7} suffix="+" label={labels[3]} />
          </div>
        </div>
        <div className="method reveal">
          <h3>{t('method.title')}</h3>
          <ol>
            {METHOD.map((m, i) => {
              const Icon = METHOD_ICONS[i];
              return (
                <li key={i} className="method__step" style={{ '--i': i } as React.CSSProperties}>
                  <span className="method__icon"><Icon size={20} /></span>
                  <div><strong>{String(i + 1).padStart(2, '0')} · {tr(m.title)}</strong><p className="muted">{tr(m.text)}</p></div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

const WHY_ICONS = { Users, Rocket, Trophy, Award, Cpu, MessageCircle } as const;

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
              <article key={i} className="wcard tilt reveal" style={{ transitionDelay: `${i * 60}ms` }} {...tiltHandlers(6)}>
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

const CATS: { id: 'all' | ProjectCat; label: Record<string, string> }[] = [
  { id: 'all', label: { uz: 'Barchasi', ru: 'Все', en: 'All' } },
  { id: 'games', label: { uz: 'O‘yinlar', ru: 'Игры', en: 'Games' } },
  { id: 'web', label: { uz: 'Saytlar', ru: 'Сайты', en: 'Websites' } },
  { id: 'robotics', label: { uz: 'Robotlar', ru: 'Роботы', en: 'Robotics' } },
  { id: 'design', label: { uz: 'Dizayn', ru: 'Дизайн', en: 'Design' } },
];

export function Projects() {
  const { t, tr, lang } = useI18n();
  const [cat, setCat] = useState<'all' | ProjectCat>('all');
  const [openId, setOpenId] = useState<string | null>(null);
  const list = PROJECTS.filter((p) => cat === 'all' || p.cat === cat);
  const open = PROJECTS.find((p) => p.id === openId);
  return (
    <section id="projects" className="section section--alt">
      <div className="container">
        <div className="courses__head">
          <SectionHead kicker={t('projects.kicker')} title={t('projects.title')} />
          <div className="filters reveal" role="group" aria-label={t('projects.kicker')}>
            {CATS.map((c) => (
              <button key={c.id} type="button" aria-pressed={cat === c.id} className={cat === c.id ? 'is-on' : ''} onClick={() => setCat(c.id)}>{c.label[lang]}</button>
            ))}
          </div>
        </div>
        <div className="proj__grid">
          {list.map((p) => (
            <button key={p.id} type="button" className="pcard tilt" onClick={() => setOpenId(p.id)} aria-haspopup="dialog" {...tiltHandlers(8)}>
              <div className="pcard__art" style={{ background: p.hue }}><span>{p.glyph}</span></div>
              <div className="pcard__info">
                <span className="kicker">{CATS.find((c) => c.id === p.cat)!.label[lang]}</span>
                <strong>{tr(p.title)}</strong>
                <span className="muted small">{tr(p.author)}</span>
              </div>
            </button>
          ))}
        </div>
        <DemoNote />
      </div>
      <Modal open={!!open} onClose={() => setOpenId(null)} labelledBy="proj-title">
        {open && (
          <div className="pmodal">
            <div className="pmodal__art" style={{ background: open.hue }}>
              <span>{open.glyph}</span>
              <div className="pmodal__window"><i /><i /><i /></div>
            </div>
            <div className="cmodal__body">
              <span className="kicker">{CATS.find((c) => c.id === open.cat)!.label[lang]}</span>
              <h3 id="proj-title">{tr(open.title)}</h3>
              <p className="muted">{t('projects.by')}: {tr(open.author)}</p>
              <p>{tr(open.text)}</p>
              <h4>{t('projects.tools')}</h4>
              <div className="tags">{open.tools.map((x) => <span key={x}>{x}</span>)}</div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}

export function Mentors() {
  const { t, tr } = useI18n();
  const [flipped, setFlipped] = useState<number | null>(null);
  return (
    <section id="mentors" className="section">
      <div className="container">
        <SectionHead kicker={t('mentors.kicker')} title={t('mentors.title')} center />
        <div className="mentor__grid">
          {MENTORS.map((m, i) => (
            <button key={i} type="button" className={`mcard reveal ${flipped === i ? 'is-flipped' : ''}`} style={{ transitionDelay: `${i * 70}ms` }}
              aria-pressed={flipped === i} onClick={() => setFlipped((f) => (f === i ? null : i))}>
              <span className="mcard__inner">
                <span className="mcard__face">
                  <span className="avatar" style={{ background: m.hue }}>{m.initials}</span>
                  <strong>{tr(m.name)}</strong>
                  <span className="muted small">{tr(m.role)}</span>
                  <span className="mcard__hint"><Plus size={14} /></span>
                </span>
                <span className="mcard__face mcard__back">
                  <span>{tr(m.bio)}</span>
                  <span className="kicker">{t('mentors.power')}</span>
                  <strong>{tr(m.power)}</strong>
                </span>
              </span>
            </button>
          ))}
        </div>
        <DemoNote />
      </div>
    </section>
  );
}

export function Testimonials() {
  const { t, tr } = useI18n();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = REVIEWS.length;
  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const id = setInterval(() => setI((x) => (x + 1) % n), 6000);
    return () => clearInterval(id);
  }, [paused, n]);
  return (
    <section id="reviews" className="section section--alt">
      <div className="container">
        <SectionHead kicker={t('reviews.kicker')} title={t('reviews.title')} center />
        <div className="slider reveal" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
          onKeyDown={(e) => { if (e.key === 'ArrowRight') setI((x) => (x + 1) % n); if (e.key === 'ArrowLeft') setI((x) => (x - 1 + n) % n); }}
          role="region" aria-roledescription="carousel" aria-label={t('reviews.title')}>
          <div className="slider__track" style={{ transform: `translateX(-${i * 100}%)` }}>
            {REVIEWS.map((r, k) => (
              <figure key={k} className="slide glass" aria-hidden={k !== i} role="group" aria-roledescription="slide" aria-label={`${k + 1} / ${n}`}>
                <Quote size={34} className="slide__q" />
                <blockquote>{tr(r.text)}</blockquote>
                <figcaption><span className={`pill pill--${r.role}`}>{r.role === 'parent' ? '👪' : '🎓'}</span>{tr(r.who)}</figcaption>
              </figure>
            ))}
          </div>
          <div className="slider__nav">
            <button type="button" className="iconbtn" aria-label={t('reviews.prev')} onClick={() => setI((x) => (x - 1 + n) % n)}><ChevronLeft size={20} /></button>
            <div className="dots">
              {REVIEWS.map((_, k) => (
                <button key={k} type="button" className={k === i ? 'is-on' : ''} aria-label={`${k + 1}`} aria-current={k === i} onClick={() => setI(k)} />
              ))}
            </div>
            <button type="button" className="iconbtn" aria-label={t('reviews.next')} onClick={() => setI((x) => (x + 1) % n)}><ChevronRight size={20} /></button>
          </div>
        </div>
        <DemoNote />
      </div>
    </section>
  );
}

export function Branches() {
  const { t, tr } = useI18n();
  return (
    <section id="branches" className="section">
      <div className="container">
        <SectionHead kicker={t('branches.kicker')} title={t('branches.title')} />
        <div className="branch__grid">
          {BRANCHES.map((b, i) => (
            <article key={i} className="bcard glass reveal tilt" style={{ transitionDelay: `${i * 70}ms` }} {...tiltHandlers(5)}>
              <div className="bcard__map" aria-hidden><span className="pin" /><span className="pulse" /></div>
              <h3>{tr(b.name)}</h3>
              <p className="muted"><MapPin size={15} /> {tr(b.addr)}</p>
              <p className="muted"><Clock size={15} /> {tr(b.hours)}</p>
              <a className="btn btn--soft" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.query)}`} target="_blank" rel="noreferrer">
                {t('branches.map')} <ExternalLink size={15} />
              </a>
            </article>
          ))}
        </div>
        <DemoNote />
      </div>
    </section>
  );
}

export function Faq() {
  const { t, tr } = useI18n();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="section section--alt">
      <div className="container faq">
        <SectionHead kicker={t('faq.kicker')} title={t('faq.title')} />
        <div className="faq__list">
          {FAQ.map((f, i) => {
            const on = open === i;
            return (
              <div key={i} className={`faq__item reveal ${on ? 'is-open' : ''}`}>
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
