import { useState } from 'react';
import { Clock, Gauge, Users, ArrowRight, Check } from 'lucide-react';
import { COURSES, type Course, type CourseId } from '../data/content';
import { useI18n } from '../lib/i18n';
import { tiltHandlers } from '../lib/hooks';
import { Modal, SectionHead } from './Layout';

const AGE_FILTERS = [
  { id: 'all', min: 0, max: 99 },
  { id: '7-10', min: 7, max: 10 },
  { id: '11-13', min: 11, max: 13 },
  { id: '14-17', min: 14, max: 17 },
] as const;

const months = (n: number, lang: string) => (lang === 'uz' ? `${n} oy` : lang === 'ru' ? `${n} мес.` : `${n} months`);

function CourseArt({ c }: { c: Course }) {
  return (
    <div className={`cart cart--${c.id}`} style={{ background: c.hue }} aria-hidden>
      <span className="cart__glyph">{c.emoji}</span>
      <span className="cart__ring" />
      <span className="cart__ring cart__ring--2" />
      <span className="cart__dot" />
    </div>
  );
}

export function Courses({ onEnroll }: { onEnroll: (id: CourseId) => void }) {
  const { t, tr, lang } = useI18n();
  const [filter, setFilter] = useState<(typeof AGE_FILTERS)[number]['id']>('all');
  const [openId, setOpenId] = useState<CourseId | null>(null);
  const f = AGE_FILTERS.find((x) => x.id === filter)!;
  const list = COURSES.filter((c) => c.ageMin <= f.max && c.ageMax >= f.min);
  const open = COURSES.find((c) => c.id === openId);

  return (
    <section id="courses" className="section">
      <div className="container">
        <div className="courses__head">
          <SectionHead kicker={t('courses.kicker')} title={t('courses.title')} />
          <div className="filters reveal" role="group" aria-label={t('courses.forAge')}>
            {AGE_FILTERS.map((x) => (
              <button key={x.id} type="button" aria-pressed={filter === x.id} className={filter === x.id ? 'is-on' : ''} onClick={() => setFilter(x.id)}>
                {x.id === 'all' ? t('courses.all') : `${x.id} ${lang === 'en' ? 'y.o.' : lang === 'ru' ? 'лет' : 'yosh'}`}
              </button>
            ))}
          </div>
        </div>
        <div className="courses__grid">
          {list.map((c, i) => (
            <article key={c.id} className="ccard tilt reveal" style={{ transitionDelay: `${i * 60}ms`, '--accent': c.hue } as React.CSSProperties} {...tiltHandlers(7)}>
              <div className="tilt__shine" />
              <CourseArt c={c} />
              <div className="ccard__body">
                <h3>{tr(c.title)}</h3>
                <p className="muted">{tr(c.short)}</p>
                <ul className="meta">
                  <li><Users size={15} /> {c.ageMin}–{c.ageMax}</li>
                  <li><Clock size={15} /> {months(c.months, lang)}</li>
                  <li><Gauge size={15} /> {tr(c.level)}</li>
                </ul>
                <button type="button" className="btn btn--soft" onClick={() => setOpenId(c.id)} aria-haspopup="dialog">
                  {t('cta.more')} <ArrowRight size={16} />
                </button>
              </div>
            </article>
          ))}
          {!list.length && <p className="muted">{t('courses.empty')}</p>}
        </div>
      </div>

      <Modal open={!!open} onClose={() => setOpenId(null)} labelledBy="course-modal-title" accent={open?.hue}>
        {open && (
          <div className="cmodal">
            <CourseArt c={open} />
            <div className="cmodal__body">
              <h3 id="course-modal-title">{tr(open.title)}</h3>
              <p className="muted">{tr(open.short)}</p>
              <div className="cmodal__facts">
                <div><span>{t('courses.age')}</span><strong>{open.ageMin}–{open.ageMax}</strong></div>
                <div><span>{t('courses.duration')}</span><strong>{months(open.months, lang)}</strong></div>
                <div><span>{t('courses.level')}</span><strong>{tr(open.level)}</strong></div>
              </div>
              <h4>{t('courses.curriculum')}</h4>
              <ol className="curriculum">
                {open.modules.map((m, i) => <li key={i}><span>{String(i + 1).padStart(2, '0')}</span>{tr(m)}</li>)}
              </ol>
              <div className="outcome"><Check size={18} /><div><strong>{t('courses.outcome')}:</strong> {tr(open.outcome)}</div></div>
              <div className="tags">{open.tools.map((x) => <span key={x}>{x}</span>)}</div>
              <button type="button" className="btn btn--primary btn--block" onClick={() => { const id = open.id; setOpenId(null); onEnroll(id); }}>
                {t('cta.enroll')} <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
