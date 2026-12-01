import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../i18n/Language';
import { experiences } from './experienceData';
import { ExperienceCard } from './ExperienceCard';
import './experience.css';

export function Experience() {
  const { t, language } = useLanguage();
  const [selected, setSelected] = useState(0);
  const [order, setOrder] = useState(experiences.map((_, index) => index));
  const [moving, setMoving] = useState(false);
  const [returning, setReturning] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const select = (index: number) => {
    if (index === selected) return;
    clearTimeout(timer.current);
    setReturning(selected);
    setMoving(true);
    setOrder((current) => [index, ...current.filter((item) => item !== index)]);
    setSelected(index);
    timer.current = setTimeout(() => {
      setMoving(false);
      setReturning(null);
    }, 1150);
  };
  return (
    <section
      id="experience"
      className="experience-section"
      aria-labelledby="experience-title"
    >
      <div className="experience-inner">
        <div className="experience-intro">
          <p className="eyebrow">{t('03 / DENEYİM')}</p>
          <h2 id="experience-title">{t('Deneyim.')}</h2>
          <p className="experience-subtitle">
            {t('Web ve mobil geliştirme yolculuğum.')}
          </p>
          <div
            className={`experience-deck ${moving ? 'is-moving' : ''}`}
            id="experience-selected"
            role="region"
            aria-label={
              language === 'en' ? 'Selected experience' : 'Seçilen deneyim'
            }
          >
            {experiences.map((experience, index) => {
              const depth = order.indexOf(index);
              const position =
                depth === 0
                  ? 'front'
                  : depth === 1
                    ? 'near'
                    : depth === 2
                      ? 'far'
                      : 'hidden';
              return (
                <ExperienceCard
                  key={experience.company}
                  experience={experience}
                  index={index}
                  position={position}
                  returning={returning === index}
                />
              );
            })}
          </div>
          <p className="experience-selection-hint">
            {language === 'en'
              ? 'Select a company to explore my work.'
              : 'Şirketi seç, yaptıklarımı keşfet.'}
          </p>
        </div>
        <ol className="experience-list">
          {experiences.map((experience, index) => (
            <li
              key={experience.company}
              className={`experience-entry ${selected === index ? 'is-selected' : ''}`}
            >
              <button
                className="experience-select"
                onClick={() => select(index)}
                aria-pressed={selected === index}
                aria-controls="experience-selected"
              >
                <span className="experience-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="experience-detail">
                  <span className="experience-heading">
                    <span className="experience-company">
                      {experience.company}
                    </span>
                    <span className="experience-period">
                      {t(experience.period)}
                    </span>
                  </span>
                  <span className="experience-role">{experience.role}</span>
                  <span className="experience-location">
                    {t(experience.location)}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
