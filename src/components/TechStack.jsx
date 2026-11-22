import css from '../../assets/icons/css.svg';
import html from '../../assets/icons/html5.svg';
import javascript from '../../assets/icons/javascript.svg';
import mongodb from '../../assets/icons/mongodb.svg';
import nodejs from '../../assets/icons/nodejs.svg';
import react from '../../assets/icons/react.svg';

const technologies = [
  { name: 'HTML', icon: html },
  { name: 'CSS', icon: css },
  { name: 'JavaScript', icon: javascript },
  { name: 'React', icon: react },
  { name: 'Node.js', icon: nodejs },
  { name: 'MongoDB', icon: mongodb },
];

export default function TechStack({ copy }) {
  return (
    <section className="tech-strip reveal" id="tech-stack" aria-label={copy.label}>
      <div className="tech-strip-inner page-width">
        <span className="mono-label">{copy.label}</span>
        <div className="tech-list">
          {technologies.map(({ name, icon }) => (
            <span className="tech-item" key={name}>
              <img src={icon} alt="" />
              {name}
            </span>
          ))}
        </div>
        <span className="tech-note text-muted">{copy.note}</span>
      </div>
    </section>
  );
}
