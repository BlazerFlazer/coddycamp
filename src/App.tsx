import { useEffect, useState } from 'react';
import { useI18n } from './lib/i18n';
import { scrollToId, useRevealAll, useScrollVars } from './lib/hooks';
import { BackToTop, Footer, Navbar, ScrollProgress } from './components/Layout';
import { Staircase } from './components/Staircase';
import { Summit } from './components/Summit';
import { Courses } from './components/Courses';
import { Quiz } from './components/Quiz';
import { About, Branches, Faq, Gallery, Mentors, Projects, Testimonials, Why } from './components/Sections';
import { Contact } from './components/Contact';
import type { CourseId } from './data/content';

export default function App() {
  const { t } = useI18n();
  const scrolled = useScrollVars();
  useRevealAll();
  const [course, setCourse] = useState<string>(() => {
    const v = localStorage.getItem('coddycamp.course') || '';
    return ['robotics', 'design', 'web'].includes(v) ? v : '';
  });
  useEffect(() => { localStorage.setItem('coddycamp.course', course); }, [course]);

  const consult = (id?: CourseId) => {
    if (id) setCourse(id);
    scrollToId('contact');
    setTimeout(() => document.getElementById('f-name')?.focus({ preventScroll: true }), 900);
  };

  return (
    <>
      <a className="skip" href="#summit">{t('a11y.skip')}</a>
      <ScrollProgress />
      <Navbar scrolled={scrolled} onConsult={() => consult()} />
      <main id="main">
        <Staircase />
        <Summit />
        <About />
        <Courses onEnroll={consult} />
        <Quiz onEnroll={consult} />
        <Why />
        <Mentors />
        <Gallery />
        <Testimonials />
        <Projects />
        <Branches />
        <Faq />
        <Contact course={course} setCourse={setCourse} />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
