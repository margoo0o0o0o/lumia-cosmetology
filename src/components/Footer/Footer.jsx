import SiteLink from '../SiteLink/SiteLink.jsx';
import { FOOTER_COLUMNS } from '../../data/navigation.js';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__about">
          <h2 className="footer__brand">Lumia</h2>
          <p>Кабинет косметологии Дарьи, врача-косметолога первой категории. Гродно.</p>
        </div>

        {FOOTER_COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 className="footer__title">{col.title}</h3>
            <ul className="footer__list">
              {col.links.map((link) => (
                <li key={link.label}>
                  {link.external ? (
                    <a href={link.href} target="_blank" rel="noopener noreferrer">
                      {link.label}
                      <span className="visually-hidden"> (откроется в новой вкладке)</span>
                    </a>
                  ) : (
                    <SiteLink to={link.to} ready={link.ready} end={link.end}>
                      {link.label}
                    </SiteLink>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <p className="footer__note">Есть противопоказания, необходима консультация специалиста.</p>
      </div>
    </footer>
  );
}