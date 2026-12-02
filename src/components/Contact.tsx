import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, AlertTriangle, Loader2, Send } from 'lucide-react';
import { COURSES } from '../data/content';
import { useI18n, type UIKey } from '../lib/i18n';
import { formatUzPhone, isValidUzPhone, submitLead } from '../lib/leadService';

type Errors = Partial<Record<'name' | 'phone' | 'age', UIKey>>;

export function Contact({ course, setCourse }: { course: string; setCourse: (c: string) => void }) {
  const { t, tr } = useI18n();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [age, setAge] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');

  const validate = (): Errors => {
    const e: Errors = {};
    if (name.trim().length < 2) e.name = 'form.err.name';
    if (!isValidUzPhone(phone)) e.phone = 'form.err.phone';
    const a = Number(age);
    if (!age || !Number.isInteger(a) || a < 7 || a > 17) e.age = 'form.err.age';
    return e;
  };

  useEffect(() => { if (touched) setErrors(validate()); }, [name, phone, age]); // eslint-disable-line react-hooks/exhaustive-deps

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    setTouched(true);
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      document.getElementById(`f-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    setStatus('sending');
    const res = await submitLead({ name: name.trim(), phone, age: Number(age), course: course || 'undecided' });
    setStatus(res.ok ? 'ok' : 'error');
  };

  const reset = () => { setName(''); setPhone('+998 '); setAge(''); setTouched(false); setErrors({}); setStatus('idle'); };

  return (
    <section id="contact" className="section contact">
      <div className="contact__bg" aria-hidden><span /><span /><span /></div>
      <div className="container contact__grid">
        <div className="contact__copy reveal">
          <span className="kicker">{t('form.kicker')}</span>
          <h2>{t('form.title')}</h2>
          <p className="lead">{t('form.text')}</p>
          <ul className="contact__steps">
            <li><span>1</span>{t('form.submit')}</li>
            <li><span>2</span>{t('cta.consult')}</li>
            <li><span>3</span>{t('nav.courses')} ✓</li>
          </ul>
        </div>

        <div className="formcard glass reveal">
          {status === 'ok' ? (
            <div className="formstate formstate--ok" role="status">
              <CheckCircle2 size={56} />
              <h3>{t('form.ok.title')}</h3>
              <p className="muted">{t('form.ok.text')}</p>
              <button type="button" className="btn btn--ghost" onClick={reset}>{t('form.again')}</button>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit}>
              <div className={`field ${errors.name ? 'has-err' : ''}`}>
                <label htmlFor="f-name">{t('form.name')} *</label>
                <input id="f-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'e-name' : undefined} maxLength={60} />
                {errors.name && <span id="e-name" className="err">{t(errors.name)}</span>}
              </div>
              <div className="field__row">
                <div className={`field ${errors.phone ? 'has-err' : ''}`}>
                  <label htmlFor="f-phone">{t('form.phone')} *</label>
                  <input id="f-phone" type="tel" inputMode="tel" autoComplete="tel" value={phone} placeholder="+998 90 123 45 67"
                    onChange={(e) => setPhone(formatUzPhone(e.target.value))} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'e-phone' : undefined} />
                  {errors.phone && <span id="e-phone" className="err">{t(errors.phone)}</span>}
                </div>
                <div className={`field ${errors.age ? 'has-err' : ''}`}>
                  <label htmlFor="f-age">{t('form.age')} *</label>
                  <input id="f-age" type="number" inputMode="numeric" min={7} max={17} value={age} onChange={(e) => setAge(e.target.value.slice(0, 2))} aria-invalid={!!errors.age} aria-describedby={errors.age ? 'e-age' : undefined} />
                  {errors.age && <span id="e-age" className="err">{t(errors.age)}</span>}
                </div>
              </div>
              <div className="field">
                <label htmlFor="f-course">{t('form.course')}</label>
                <select id="f-course" value={course} onChange={(e) => setCourse(e.target.value)}>
                  <option value="">{t('form.notsure')}</option>
                  {COURSES.map((c) => <option key={c.id} value={c.id}>{tr(c.title)}</option>)}
                </select>
              </div>
              {status === 'error' && (
                <p className="formstate--err" role="alert"><AlertTriangle size={18} /> {t('form.err.server')}</p>
              )}
              <button type="submit" className="btn btn--primary btn--block btn--lg" disabled={status === 'sending'}>
                {status === 'sending' ? <><Loader2 size={18} className="spin" /> {t('form.sending')}</> : <>{t('form.submit')} <Send size={17} /></>}
              </button>
              <p className="muted small center">{t('form.privacy')}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
