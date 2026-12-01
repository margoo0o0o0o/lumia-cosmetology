import SiteLink from '../SiteLink/SiteLink.jsx';
import { HERO, CONTACTS, SERVICES } from '../../data/home.js';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__text">
        <span className="tag">{HERO.tag}</span>
        <h1 id="hero-title" className="hero__title">
          Сделаю вашу кожу <em>здоровой</em> и ровной
        </h1>
        <p className="hero__lead">{HERO.lead}</p>

        <div className="hero__actions">
          <SiteLink to={CONTACTS.to} ready={CONTACTS.ready} className="btn">
            Записаться на приём
          </SiteLink>
          <SiteLink to={SERVICES.to} ready={SERVICES.ready} className="btn btn--outline">
            Услуги и цены
          </SiteLink>
        </div>

        <ul className="hero__topics" aria-label="Основные темы">
          {HERO.topics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </div>

      <div className="hero__art">
        <img
          className="hero__photo"
          src={HERO.image.src}
          alt={HERO.image.alt}
          width="800"
          height="1000"
        />
        {HERO.chips.map((chip) => (
          <p key={chip.title} className={`chip chip--${chip.position}`}>
            {chip.title}
            <small>{chip.note}</small>
          </p>
        ))}
      </div>
    </section>
  );
}