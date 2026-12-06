import SiteLink from '../SiteLink/SiteLink.jsx';
import { CONTACTS } from '../../data/home.js';
import './CtaBanner.css';

export default function CtaBanner({
  title = 'Начнём с консультации',
  text = 'Расскажите, что сейчас беспокоит вашу кожу — подберём формат визита и удобное время.',
  button = 'Записаться на приём',
}) {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div>
        <h2 id="cta-title">{title}</h2>
        <p>{text}</p>
      </div>
      <SiteLink to={CONTACTS.to} ready={CONTACTS.ready} className="btn">
        {button}
      </SiteLink>
    </section>
  );
}
