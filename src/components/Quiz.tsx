import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, RotateCcw, Sparkles, ArrowRight } from 'lucide-react';
import { COURSES, QUIZ, type CourseId } from '../data/content';
import { useI18n } from '../lib/i18n';
import { SectionHead } from './Layout';

const KEY = 'orbita.quiz';

export function Quiz({ onEnroll }: { onEnroll: (id: CourseId) => void }) {
  const { t, tr } = useI18n();
  const [answers, setAnswers] = useState<number[]>(() => {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || '[]');
      return Array.isArray(v) ? v.filter((n) => Number.isInteger(n)).slice(0, QUIZ.length) : [];
    } catch { return []; }
  });
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(answers)); }, [answers]);

  const step = answers.length;
  const done = step >= QUIZ.length;

  const result = useMemo(() => {
    const score: Record<CourseId, number> = { web: 0, robotics: 0, design: 0, games: 0, ai: 0 };
    answers.forEach((a, qi) => {
      const opt = QUIZ[qi]?.options[a];
      if (opt) Object.entries(opt.scores).forEach(([k, v]) => { score[k as CourseId] += v ?? 0; });
    });
    const ranked = (Object.entries(score) as [CourseId, number][]).sort((a, b) => b[1] - a[1]);
    const total = ranked.reduce((s, [, v]) => s + v, 0) || 1;
    return ranked.map(([id, v]) => ({ id, pct: Math.round((v / total) * 100) }));
  }, [answers]);

  const best = COURSES.find((c) => c.id === result[0].id)!;

  return (
    <section id="quiz" className="section section--alt">
      <div className="container quiz">
        <div className="quiz__intro">
          <SectionHead kicker={t('quiz.kicker')} title={t('quiz.title')} />
          <p className="muted reveal">{t('quiz.sub')}</p>
          <div className="quiz__orb reveal" aria-hidden><span /><span /><span /></div>
        </div>

        <div className="quiz__card glass reveal" aria-live="polite">
          <div className="qprogress" role="progressbar" aria-valuemin={0} aria-valuemax={QUIZ.length} aria-valuenow={Math.min(step, QUIZ.length)}>
            <span style={{ width: `${(Math.min(step, QUIZ.length) / QUIZ.length) * 100}%` }} />
          </div>

          {!done ? (
            <div key={step} className="qstep">
              <div className="qstep__top">
                <span className="kicker">{t('quiz.q')} {step + 1} / {QUIZ.length}</span>
                {step > 0 && (
                  <button type="button" className="linkbtn" onClick={() => setAnswers((a) => a.slice(0, -1))}>
                    <ArrowLeft size={15} /> {t('quiz.back')}
                  </button>
                )}
              </div>
              <h3>{tr(QUIZ[step].q)}</h3>
              <div className="qopts">
                {QUIZ[step].options.map((o, i) => (
                  <button key={i} type="button" className="qopt" onClick={() => setAnswers((a) => [...a, i])}>
                    <span className="qopt__k">{String.fromCharCode(65 + i)}</span>{tr(o.label)}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="qresult">
              <span className="kicker"><Sparkles size={14} /> {t('quiz.result')}</span>
              <div className="qresult__hero" style={{ background: best.hue }}>
                <span>{best.emoji}</span>
              </div>
              <h3>{tr(best.title)}</h3>
              <p className="muted">{tr(best.short)}</p>
              <ul className="bars">
                {result.slice(0, 3).map((r) => {
                  const c = COURSES.find((x) => x.id === r.id)!;
                  return (
                    <li key={r.id}>
                      <span>{tr(c.title)}</span>
                      <span className="bar"><span style={{ width: `${r.pct}%`, background: c.hue }} /></span>
                      <strong>{r.pct}% <small>{t('quiz.match')}</small></strong>
                    </li>
                  );
                })}
              </ul>
              <div className="qresult__ctas">
                <button type="button" className="btn btn--primary" onClick={() => onEnroll(best.id)}>{t('quiz.signup')} <ArrowRight size={16} /></button>
                <button type="button" className="btn btn--ghost" onClick={() => setAnswers([])}><RotateCcw size={16} /> {t('quiz.restart')}</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
