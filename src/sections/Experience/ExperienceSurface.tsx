import { memo, type CSSProperties } from 'react';

const starField = Array.from({ length: 340 }, (_, i) => (
  <i
    key={i}
    style={
      {
        left: `${((((Math.sin(i * 127.1 + 11) * 43758.5453) % 1) + 1) % 1) * 100}%`,
        top: `${((((Math.sin(i * 311.7 + 7) * 96321.9123) % 1) + 1) % 1) * 100}%`,
        '--star-size': `${i % 7 === 0 ? 2.8 : 1.3}px`,
        '--star-delay': `${-(i % 9)}s`,
      } as CSSProperties
    }
  />
));

/** An icy-blue nebula and a layered star field, contained within each experience card. */
export const ExperienceSurface = memo(function ExperienceSurface({
  active,
}: {
  active: boolean;
}) {
  return (
    <div
      className={`experience-space-surface ${active ? 'is-active' : ''}`}
      aria-hidden="true"
    >
      <span className="experience-nebula nebula-one" />
      <span className="experience-nebula nebula-two" />
      <span className="experience-moon" />
      {[
        [90, 8, -230, 170, 144, 0],
        [5, 19, 250, 145, 30, -2],
        [60, 95, -130, -230, 241, -4],
        [4, 75, 260, -150, -30, -1],
        [75, 4, 65, 250, 75, -3],
        [94, 63, -270, -65, 194, -5],
      ].map(([left, top, x, y, angle, delay], i) => (
        <span
          key={i}
          className="experience-shooting-star"
          style={
            {
              left: `${left}%`,
              top: `${top}%`,
              '--meteor-x': `${x}px`,
              '--meteor-y': `${y}px`,
              '--meteor-angle': `${angle}deg`,
              animationDelay: `${delay}s`,
              animationDuration: `${6 + i * 0.6}s`,
            } as CSSProperties
          }
        />
      ))}
      <div className="experience-stars">{starField}</div>
    </div>
  );
});
