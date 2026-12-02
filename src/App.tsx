import { useEffect, useState } from 'react';
import { useI18n } from './lib/i18n';
import { scrollToId, useRevealAll, useScrollVars } from './lib/hooks';
import { BackToTop, Footer, Navbar, ScrollProgress } from './components/Layout';
import { Hero } from './components/Hero';
import { Courses } from './components/Courses';
import { Quiz } from './components/Quiz';
import { About, Branches, Faq, Mentors, Projects, Testimonials, Why } from './components/Sections';
import { Contact } from './components/Contact';
import type { CourseId } from './data/content';

export default function App() {
  const { t } = useI18n();
  const scrolled = useScrollVars();
  useRevealAll();
  const [course, setCourse] = useState<string>(() => localStorage.getItem('orbita.course') || '');
  useEffect(() => { localStorage.setItem('orbita.course', course); }, [course]);

  const consult = (id?: CourseId) => {
    if (id) setCourse(id);
    scrollToId('contact');
    setTimeout(() => document.getElementById('f-name')?.focus({ preventScroll: true }), 700);
  };

  return (
    <>
      <a className="skip" href="#main">{t('a11y.skip')}</a>
      <ScrollProgress />
      <Navbar scrolled={scrolled} onConsult={() => consult()} />
      <main id="main">
        <Hero onConsult={() => consult()} />
        <About />
        <Courses onEnroll={consult} />
        <Quiz onEnroll={consult} />
        <Why />
        <Projects />
        <Mentors />
        <Testimonials />
        <Branches />
        <Faq />
        <Contact course={course} setCourse={setCourse} />
      </main>
      <Footer />
      <BackToTop show={scrolled} />
    </>
  );
}
