import SiteLink from '../SiteLink/SiteLink.jsx';
import CountUp from './CountUp.jsx';
import { CONTACTS, SERVICES } from '../../data/home.js';
import {
  ABOUT_DOSSIER,
  ABOUT_INTRO,
  ABOUT_STATS_TEXT,
  CLINICAL_START_YEAR,
  COSMETOLOGY_START_YEAR,
  GRADUATION_YEAR,
} from '../../data/about.js';
import { pluralYears, yearsSince } from '../../utils/years.js';
import './AboutIntro.css';

export default function AboutIntro() {
  const [titleStart, titleAccent] = ABOUT_INTRO.title;
  const { photo, rows, blog } = ABOUT_DOSSIER;

  const clinicalYears = yearsSince(CLINICAL_START_YEAR);
  const cosmetologyYears = yearsSince(COSMETOLOGY_START_YEAR);

  const stats = [
    { value: GRADUATION_YEAR, text: ABOUT_STATS_TEXT.graduation },
    { value: clinicalYears, text: `${pluralYears(clinicalYears)} ${ABOUT_STATS_TEXT.clinical}` },
    { value: cosmetologyYears, text: `${pluralYears(cosmetologyYears)} ${ABOUT_STATS_TEXT.cosmetology}` },
  ];

  return (
    <section className="ab-editorial" aria-labelledby="about-title">
      <aside className="ab-dossier">
        <img className="ab-dossier-photo" src={photo.src} alt={photo.alt} width="640" height="800" />
        <ul className="ab-dossier-list">
          {rows.map((row) => (
            <li key={row.label}>
              <span>{row.label}</span>
              <strong>{row.value}</strong>
            </li>
          ))}
          <li>
            <span>{blog.label}</span>
            <strong>
              <a href={blog.href} target="_blank" rel="noopener noreferrer">
                {blog.handle}
                <span className="visually-hidden"> (откроется в новой вкладке)</span>
              </a>
            </strong>
          </li>
        </ul>
      </aside>

      <div className="ab-intro">
        <span className="tag">{ABOUT_INTRO.tag}</span>
        <h1 id="about-title">
          {titleStart}
          <em>{titleAccent}</em>
        </h1>
        <p className="ab-intro__lead">{ABOUT_INTRO.lead}</p>
        {ABOUT_INTRO.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}

        <ul className="ab-inline-stats">
          {stats.map((stat) => (
            <li key={stat.text} className="ab-stat-pill">
              <CountUp value={stat.value} />
              <span>{stat.text}</span>
            </li>
          ))}
        </ul>

        <div className="ab-intro__row">
          <SiteLink to={CONTACTS.to} ready={CONTACTS.ready} className="btn">
            {ABOUT_INTRO.contactsButton}
          </SiteLink>
          <SiteLink to={SERVICES.to} ready={SERVICES.ready} className="btn btn--outline">
            {ABOUT_INTRO.servicesButton}
          </SiteLink>
        </div>
      </div>
    </section>
  );
}
