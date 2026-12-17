import { CONTACTS } from '../../data/home.js';
import SiteLink from '../SiteLink/SiteLink.jsx';
import { formatDateShort } from '../../utils/format.js';
import './Cabinet.css';

const STATUS = {
  new: { label: 'Ожидает подтверждения', tone: 'wait' },
  confirmed: { label: 'Подтверждена', tone: 'ok' },
  done: { label: 'Проведена', tone: 'done' },
  cancelled: { label: 'Отменена', tone: 'bad' },
};

// список записей клиента с состояниями «загрузка», «ошибка», «пусто»
export default function BookingsList({ bookings, status, onReload }) {
  if (status === 'loading') {
    return (
      <p className="cab-state" role="status">
        Загружаем ваши записи…
      </p>
    );
  }

  if (status === 'error') {
    return (
      <div className="cab-state" role="alert">
        <p>Не удалось загрузить записи.</p>
        <button type="button" className="btn btn--sm" onClick={onReload}>
          Повторить
        </button>
      </div>
    );
  }

  if (bookings.length === 0) {
    return (
      <div className="cab-state">
        <p>Записей пока нет.</p>
        <SiteLink to={CONTACTS.to} ready={CONTACTS.ready} className="btn btn--sm">
          Записаться на приём
        </SiteLink>
      </div>
    );
  }

  return (
    <ul className="cab-bookings">
      {bookings.map((booking) => {
        const state = STATUS[booking.status] ?? STATUS.new;

        return (
          <li key={booking.id} className="cab-booking">
            <div className="cab-booking__when">
              <time dateTime={booking.date}>{formatDateShort(booking.date)}</time>
              <strong>{booking.time}</strong>
            </div>
            <div className="cab-booking__what">
              <b>{booking.service}</b>
              {booking.comment && <span>{booking.comment}</span>}
            </div>
            <span className={`cab-badge cab-badge--${state.tone}`}>{state.label}</span>
          </li>
        );
      })}
    </ul>
  );
}
