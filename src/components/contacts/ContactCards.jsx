import ContactIcon from './ContactIcons.jsx';
import { CONTACT_CARDS, INSTAGRAM_CARD } from '../../data/contacts.js';
import { copyText } from '../../utils/clipboard.js';
import './ContactCards.css';

export default function ContactCards({ onToast }) {
  const handleCopy = async (text) => {
    onToast((await copyText(text)) ? 'Скопировано' : 'Не удалось скопировать');
  };

  return (
    <ul className="ct-cards">
      {CONTACT_CARDS.map((card) => (
        <li key={card.id}>
          <div className={`ct-card${card.tone === 'sand' ? '' : ` ${card.tone}`}`}>
            <span className="ct-ico">
              <ContactIcon name={card.icon} />
            </span>
            <span>
              <small>{card.label}</small>
              <b>{card.href ? <a href={card.href}>{card.text}</a> : card.text}</b>
            </span>
            <button
              type="button"
              className="ct-copy"
              aria-label={`Копировать ${card.label.toLowerCase()}`}
              onClick={() => handleCopy(card.copy)}
            >
              Копировать
            </button>
          </div>
        </li>
      ))}

      <li>
        <a className="ct-card" href={INSTAGRAM_CARD.href} target="_blank" rel="noopener noreferrer">
          <span className="ct-ico">
            <ContactIcon name="instagram" />
          </span>
          <span>
            <small>{INSTAGRAM_CARD.label}</small>
            <b>
              {INSTAGRAM_CARD.text}
              <span className="visually-hidden"> (откроется в новой вкладке)</span>
            </b>
          </span>
          <span aria-hidden="true" />
        </a>
      </li>
    </ul>
  );
}
