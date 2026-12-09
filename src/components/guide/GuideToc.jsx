import { useId, useState } from 'react';
import SiteLink from '../SiteLink/SiteLink.jsx';
import { CONTACTS } from '../../data/home.js';
import { ARTICLES, GUIDE_TOC_TITLE, GUIDE_SIDE_CTA } from '../../data/guide.js';
import './GuideToc.css';

export default function GuideToc() {
  const listId = useId();
  // на десктопе список всегда виден, на планшете и телефоне его можно свернуть
  const [open, setOpen] = useState(false);

  return (
    <aside className={`guide-toc${open ? ' is-open' : ''}`}>
      <nav aria-labelledby="guide-toc-title">
        <h2 id="guide-toc-title" className="guide-toc__title">
          <button
            type="button"
            className="guide-toc__toggle"
            aria-expanded={open}
            aria-controls={listId}
            onClick={() => setOpen((prev) => !prev)}
          >
            {GUIDE_TOC_TITLE}
          </button>
        </h2>

        <div id={listId} className="guide-toc__body">
          <ol className="guide-toc__list">
            {ARTICLES.map((article, index) => (
              <li key={article.id}>
                <a
                  className="guide-toc__link"
                  href={`#${article.id}`}
                  onClick={() => setOpen(false)}
                >
                  <span className="guide-toc__num" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {article.toc}
                </a>
              </li>
            ))}
          </ol>

          <div className="guide-toc__cta">
            <p>{GUIDE_SIDE_CTA.text}</p>
            <SiteLink to={CONTACTS.to} ready={CONTACTS.ready} className="btn btn--sm">
              {GUIDE_SIDE_CTA.button}
            </SiteLink>
          </div>
        </div>
      </nav>
    </aside>
  );
}
