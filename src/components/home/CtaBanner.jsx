import SiteLink from '../SiteLink/SiteLink.jsx';
import { CONTACTS } from '../../data/home.js';
import './CtaBanner.css';

export default function CtaBanner() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div>
        <h2 id="cta-title">Начнём с консультации</h2>
        <p>
          Расскажите, что сейчас беспокоит вашу кожу — подберём формат визита и удобное время.
        </p>
      </div>
      <SiteLink to={CONTACTS.to} ready={CONTACTS.ready} className="btn">
        Записаться на приём
      </SiteLink>
    </section>
  );
}