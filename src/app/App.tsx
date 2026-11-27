import { useEffect, useState } from 'react';
import { AssistantWidget } from '../components/assistant/AssistantWidget';
import { useLanguage } from '../i18n/Language';
import { About } from '../sections/About/About';
import { Projects } from '../sections/Projects/Projects';
import { Experience } from '../sections/Experience/Experience';
import { Skills } from '../sections/Skills/Skills';
import { Contact } from '../sections/Contact/Contact';
import { Hero } from '../sections/Hero/Hero';
export function App() {
  const { t } = useLanguage();
  const [assistantVisible, setAssistantVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('home');
    if (!hero) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      setAssistantVisible(
        hero.getBoundingClientRect().bottom <= window.innerHeight,
      );
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);
  return (
    <>
      <a className="skip-link" href="#main">
        {t('İçeriğe geç')}
      </a>
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <AssistantWidget visible={assistantVisible} />
    </>
  );
}
