import SocialIcon from './SocialIcon.jsx';
import { poem } from '../data/poem.js';

export default function Footer({ copy, language }) {
  const isAr = language === 'ar';
  return (
    <footer className="site-footer reveal">
      <div className="footer-main page-width">
        <div className="footer-topline">
          <a className="footer-brand" href="#home">Abdaltwab<span>© 2026</span></a>
          <p>{copy.note}</p>
          <a className="back-to-top mono-label" href="#home">{copy.top}</a>
        </div>
        <figure className="poem" lang={language} dir={isAr ? 'rtl' : 'ltr'}>
          <figcaption>{copy.poemLabel}</figcaption>
          <blockquote>
            {poem[isAr ? 'ar' : 'en'].map((line) => <p key={line}>{line}</p>)}
          </blockquote>
        </figure>
        <div className="footer-credit">
          <span>{copy.credit}</span>
          <a href="https://github.com/abdaltwabsayed/" target="_blank" rel="noopener noreferrer">
            <SocialIcon name="GitHub" size={14} />
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}