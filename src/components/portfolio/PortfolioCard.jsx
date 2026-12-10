import SiteLink from '../SiteLink/SiteLink.jsx';
import { CONTACTS } from '../../data/home.js';
import './PortfolioCard.css';

// одно фото с подписью. Подпись «До» / «После» — обычный текст в разметке,
// поэтому понятна не только по цвету или положению на экране
function Photo({ photo, caption, variant }) {
  return (
    <figure className="ba-photo">
      <img
        className="ba-photo__img"
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        decoding="async"
      />
      <figcaption className={`ba-photo__label ba-photo__label--${variant}`}>{caption}</figcaption>
    </figure>
  );
}

export default function PortfolioCard({ item }) {
  const titleId = `${item.id}-title`;

  return (
    <article className="portfolio-card" aria-labelledby={titleId}>
      <header className="portfolio-card__head">
        <h2 id={titleId}>{item.title}</h2>
        <p>{item.subtitle}</p>
      </header>

      <div className="ba-pair" role="group" aria-label={`${item.title}: фото до и после`}>
        <Photo photo={item.before} caption="До" variant="before" />
        <Photo photo={item.after} caption="После" variant="after" />
      </div>

      <div className="portfolio-card__foot">
        <div className="portfolio-card__info">
          <h3>Что было сделано:</h3>
          <p>{item.done}</p>
        </div>
        <SiteLink to={CONTACTS.to} ready={CONTACTS.ready} className="btn btn--sm">
          Записаться на разбор
        </SiteLink>
      </div>
    </article>
  );
}
