import SiteLink from '../SiteLink/SiteLink.jsx';
import { CONTACTS } from '../../data/home.js';
import { ARTICLES, GUIDE_TOC_TITLE, GUIDE_SIDE_CTA } from '../../data/guide.js';
import './GuideToc.css';

export default function GuideToc() {
  return (
    <aside className="guide-toc">
      <nav aria-labelledby="guide-toc-title">
        <p id="guide-toc-title" className="guide-toc__title">
          {GUIDE_TOC_TITLE}
        </p>
        <ol className="guide-toc__list">
          {ARTICLES.map((article, index) => (
            <li key={article.id}>
              <a className="guide-toc__link" href={`#${article.id}`}>
                <span className="guide-toc__num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                {article.toc}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="guide-toc__cta">
        <p>{GUIDE_SIDE_CTA.text}</p>
        <SiteLink to={CONTACTS.to} ready={CONTACTS.ready} className="btn btn--sm">
          {GUIDE_SIDE_CTA.button}
        </SiteLink>
      </div>
    </aside>
  );
}
