import { useEffect, useState } from 'react';
import { useI18n } from './lib/i18n';
import { scrollToId, useRevealAll, useScrollVars } from './lib/hooks';
import { BackToTop, Footer, Marquee, Navbar, ScrollProgress } from './components/Layout';
import { Loader } from './components/Loader';
import { Staircase } from './components/Staircase';
import { Summit } from './components/Summit';
import { Explore } from './components/Explore';
import { Courses } from './components/Courses';
import { Quiz } from './components/Quiz';
import { About, Branches, Faq, Gallery, Mentors, Projects, Testimonials, Why } from './components/Sections';
import { Contact } from './components/Contact';
import type { CourseId } from './data/content';

export default function App() {
  const { t } = useI18n();
  const scrolled = useScrollVars();
  useRevealAll();
  const [started, setStarted] = useState(false);
  const [intro, setIntro] = useState(true);
  const [course, setCourse] = useState<string>(() => {
    const v = localStorage.getItem('coddycamp.course') || '';
    return ['robotics', 'design', 'web'].includes(v) ? v : '';
  });
  useEffect(() => { localStorage.setItem('coddycamp.course', course); }, [course]);

  // the navigation stays minimal during the cinematic journey and expands at the summit
  useEffect(() => {
    const on = () => {
      const s = document.getElementById('summit');
      setIntro(!s || s.getBoundingClientRect().top > window.innerHeight * 0.55);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const consult = (id?: CourseId) => {
    if (id) setCourse(id);
    scrollToId('contact');
    setTimeout(() => document.getElementById('f-name')?.focus({ preventScroll: true }), 900);
  };

  return (
    <>
      <Loader onDone={() => setStarted(true)} />
      <a className="skip" href="#summit">{t('a11y.skip')}</a>
      <ScrollProgress />
      <Navbar scrolled={scrolled} intro={intro} onConsult={() => consult()} />
      <main id="main">
        <Staircase started={started} />
        <Summit />
        <Marquee text={t('marquee')} />
        <About />
        <Explore />
        <Courses onEnroll={consult} />
        <Quiz onEnroll={consult} />
        <Why />
        <Marquee text={t('marquee')} reverse />
        <Mentors />
        <Projects />
        <Gallery />
        <Testimonials />
        <Branches />
        <Faq />
        <Contact course={course} setCourse={setCourse} />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
