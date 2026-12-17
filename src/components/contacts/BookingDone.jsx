import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import ContactIcon from './ContactIcons.jsx';
import { EMAIL } from '../../data/contacts.js';

// экран после отправки: либо «заявка отправлена», либо «заявка готова, отправьте её сами»
export default function BookingDone({ result, onCopy, onReset }) {
  const titleRef = useRef(null);
  const { data, text, sent } = result;

  // переносим фокус на заголовок, чтобы скринридер сразу прочитал результат
  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  const mailHref = `mailto:${EMAIL}?subject=${encodeURIComponent(`Заявка на приём, ${data.name}`)}&body=${encodeURIComponent(text)}`;

  const rows = [
    ['Имя', data.name],
    ['Телефон', data.phone],
    ['Услуга', data.service],
    ['Дата', data.date],
    ['Время', data.slot],
  ];

  return (
    <div className="ct-done" aria-live="polite">
      <div className="ct-ok">
        <ContactIcon name="check" size={26} strokeWidth={2.4} />
      </div>
      <h2 ref={titleRef} tabIndex={-1}>
        {sent ? 'Заявка отправлена' : 'Заявка готова'}
      </h2>
      <p className="ct-done__text">
        {sent
          ? 'Спасибо! Дарья свяжется с вами, чтобы подтвердить время.'
          : 'Осталось отправить её Дарье. Нажмите «Отправить на почту» или скопируйте текст.'}
      </p>

      <ul className="ct-sum">
        {rows.map(([label, value]) => (
          <li key={label}>
            <span>{label}</span>
            <b>{value}</b>
          </li>
        ))}
      </ul>

      <div className="ct-actions">
        {!sent && (
          <>
            <a className="btn" href={mailHref}>
              Отправить на почту
            </a>
            <button type="button" className="btn btn--outline" onClick={() => onCopy(text)}>
              Скопировать текст
            </button>
          </>
        )}
        {sent && (
          <Link className="btn btn--outline" to="/cabinet">
            Мои записи
          </Link>
        )}
        <button type="button" className="btn btn--outline" onClick={onReset}>
          Новая заявка
        </button>
      </div>
    </div>
  );
}
