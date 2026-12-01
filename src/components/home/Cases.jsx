import { useState } from 'react';
import SiteLink from '../SiteLink/SiteLink.jsx';
import Gallery from './Gallery.jsx';
import CaseModal from './CaseModal.jsx';
import { CASES, CONTACTS } from '../../data/home.js';
import './Cases.css';

export default function Cases() {
  const [activeId, setActiveId] = useState(null);
  const activeCase = CASES.find((c) => c.id === activeId) ?? null;

  return (
    <section className="section" id="cases" aria-labelledby="cases-title">
      <div className="section__head">
        <div>
          <span className="tag">С чем ко мне приходят</span>
          <h2 id="cases-title">Частые запросы и состояния кожи</h2>
        </div>
        <p>
          Листайте фото внутри карточки стрелками влево/вправо и нажимайте «Подробнее» для
          разбора.
        </p>
      </div>

      <div className="cases-grid">
        {CASES.map((item) => (
          <article key={item.id} className={`case-card case-card--${item.tone}`}>
            <Gallery images={item.images} label={`Фотографии: ${item.title}`} />
            <div className="case-card__body">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <div className="case-card__actions">
                <button
                  type="button"
                  className="btn btn--sm"
                  aria-haspopup="dialog"
                  onClick={() => setActiveId(item.id)}
                >
                  Подробнее
                  <span className="visually-hidden">: {item.title}</span>
                </button>
                <SiteLink to={CONTACTS.to} ready={CONTACTS.ready} className="case-card__link">
                  Записаться →
                </SiteLink>
              </div>
            </div>
          </article>
        ))}
      </div>

      <CaseModal item={activeCase} onClose={() => setActiveId(null)} />
    </section>
  );
}