import { useLanguage } from '../../i18n/Language';
import type { Experience } from './experienceData';
import { ExperienceSurface } from './ExperienceSurface';

export function ExperienceCard({
  experience,
  index,
  position,
  returning = false,
}: {
  experience: Experience;
  index: number;
  position: 'front' | 'near' | 'far' | 'out' | 'hidden';
  returning?: boolean;
}) {
  const { language } = useLanguage();
  return (
    <article
      className={`experience-glass-card card-position-${position} ${returning ? 'is-returning' : ''}`}
      aria-hidden={position !== 'front'}
    >
      <ExperienceSurface active={position === 'front'} />
      <div className="experience-card-content">
        <div className="experience-card-top">
          <span>
            {String(index + 1).padStart(2, '0')} /{' '}
            {language === 'en' ? 'EXPERIENCE' : 'DENEYİM'}
          </span>
        </div>
        <h3>{experience.company}</h3>
        <p className="experience-card-role">{experience.role}</p>
        <p className="experience-card-description">
          {language === 'en'
            ? experience.descriptionEn
            : experience.description}
        </p>
        <ul className="experience-card-tags">
          {(language === 'en' ? experience.tagsEn : experience.tags).map(
            (tag) => (
              <li key={tag}>{tag}</li>
            ),
          )}
        </ul>
      </div>
    </article>
  );
}
