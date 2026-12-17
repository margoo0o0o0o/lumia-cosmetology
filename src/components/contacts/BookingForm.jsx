import { Fragment, useState } from 'react';
import { Link } from 'react-router-dom';
import BookingDone from './BookingDone.jsx';
import { useAuth } from '../../auth/useAuth.js';
import { FORM_TEXT, SERVICE_UNSURE, TIME_SLOTS } from '../../data/contacts.js';
import { apiRequest } from '../../utils/api.js';
import { defaultBookingDate, formatRequestDate, isSlotAvailable, validateBooking } from '../../utils/booking.js';
import { getMinskNow } from '../../utils/time.js';
import { formatPhone } from '../../utils/phone.js';
import { useServiceOptions } from '../../utils/useServiceOptions.js';
import './BookingForm.css';

function FieldError({ id, message }) {
  return message ? (
    <small id={id} className="err">
      {message}
    </small>
  ) : null;
}

const noop = () => {};

export default function BookingForm() {
  const { client, status: authStatus } = useAuth();
  const serviceOptions = useServiceOptions();

  // name и phone равны null, пока человек их не менял: тогда подставляются данные из его кабинета
  const [values, setValues] = useState(() => ({
    name: null,
    phone: null,
    service: '',
    date: defaultBookingDate(getMinskNow().iso),
    slot: TIME_SLOTS[0],
    comment: '',
    consent: false,
  }));
  // поля, с которыми человек уже поработал: ошибки показываем только у них
  const [touched, setTouched] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const todayIso = getMinskNow().iso;

  const services = [...serviceOptions.map((option) => option.label), SERVICE_UNSURE];
  const service = services.includes(values.service) ? values.service : services[0];
  const name = values.name ?? client?.name ?? '';
  const phone = values.phone ?? (client ? formatPhone(client.phone).text : '');

  // проверка идёт на лету, поэтому ошибки видны и без нажатия на кнопку
  const found = validateBooking({ ...values, name, phone }, todayIso);
  const errors = Object.fromEntries(Object.entries(found).filter(([key]) => touched[key]));

  const touch = (key) => setTouched((prev) => (prev[key] ? prev : { ...prev, [key]: true }));

  const setValue = (key, value) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setServerError('');
  };

  const handleDate = (date) => {
    setValues((prev) => ({
      ...prev,
      date,
      // если выбранное время в этот день недоступно, возвращаем первое
      slot: isSlotAvailable(prev.slot, date) ? prev.slot : TIME_SLOTS[0],
    }));
    setServerError('');
    touch('date');
  };

  const handlePhone = (event) => setValue('phone', formatPhone(event.target.value).text);
  const handlePhoneFocus = () => {
    if (!phone) setValue('phone', '+375 (');
  };
  const handlePhoneBlur = () => {
    if (phone.replace(/\D/g, '').length <= 3) setValue('phone', '');
    touch('phone');
  };

  const handleConsent = (event) => {
    setValue('consent', event.target.checked);
    touch('consent');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!client || submitting) return;

    // если что-то заполнено неверно, показываем ошибки у всех полей сразу
    if (Object.keys(found).length > 0) {
      setTouched({ name: true, phone: true, date: true, consent: true });
      return;
    }

    setSubmitting(true);
    setServerError('');
    try {
      await apiRequest('/api/bookings', {
        method: 'POST',
        body: { name: name.trim(), phone, service, date: values.date, slot: values.slot, comment: values.comment.trim() },
      });
      setResult({
        sent: true,
        text: '',
        data: { name: name.trim(), phone, service, date: formatRequestDate(values.date), slot: values.slot },
      });
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setValues((prev) => ({ ...prev, service: '', comment: '', consent: false }));
    setTouched({});
    setResult(null);
  };

  const describe = (key) => (errors[key] ? `err-${key}` : undefined);

  if (result) {
    return (
      <div className="ct-form">
        <BookingDone result={result} onCopy={noop} onReset={handleReset} />
      </div>
    );
  }

  return (
    <div className="ct-form">
      <div className="ct-intro">
        <h2>{FORM_TEXT.title}</h2>
        <p>{FORM_TEXT.lead}</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="ct-row">
          <div className="ct-f">
            <label htmlFor="ct-name">Ваше имя</label>
            <input
              id="ct-name"
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Например, Анна"
              maxLength={60}
              value={name}
              onChange={(event) => setValue('name', event.target.value)}
              onBlur={() => touch('name')}
              aria-invalid={errors.name ? 'true' : undefined}
              aria-describedby={describe('name')}
            />
            <FieldError id="err-name" message={errors.name} />
          </div>

          <div className="ct-f">
            <label htmlFor="ct-phone">Телефон</label>
            <input
              id="ct-phone"
              type="tel"
              name="phone"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+375 (29) 000-00-00"
              value={phone}
              onChange={handlePhone}
              onFocus={handlePhoneFocus}
              onBlur={handlePhoneBlur}
              aria-invalid={errors.phone ? 'true' : undefined}
              aria-describedby={describe('phone')}
            />
            <FieldError id="err-phone" message={errors.phone} />
          </div>
        </div>

        <div className="ct-f">
          <label htmlFor="ct-service">Услуга</label>
          <select id="ct-service" name="service" value={service} onChange={(event) => setValue('service', event.target.value)}>
            {services.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </div>

        <div className="ct-f">
          <label htmlFor="ct-date">Желаемая дата</label>
          <input
            id="ct-date"
            type="date"
            name="date"
            min={todayIso}
            value={values.date}
            onChange={(event) => handleDate(event.target.value)}
            onBlur={() => touch('date')}
            aria-invalid={errors.date ? 'true' : undefined}
            aria-describedby={describe('date')}
          />
          <FieldError id="err-date" message={errors.date} />
        </div>

        <fieldset className="ct-slots">
          <legend>Выберите время приёма</legend>
          <div className="ct-chips">
            {TIME_SLOTS.map((slot) => (
              <Fragment key={slot}>
                <input
                  type="radio"
                  name="slot"
                  id={`ct-slot-${slot}`}
                  value={slot}
                  checked={values.slot === slot}
                  disabled={!isSlotAvailable(slot, values.date)}
                  onChange={() => setValue('slot', slot)}
                />
                <label htmlFor={`ct-slot-${slot}`}>{slot}</label>
              </Fragment>
            ))}
          </div>
        </fieldset>

        <div className="ct-f">
          <label htmlFor="ct-comment">
            Что вас беспокоит <span className="ct-optional">(по желанию)</span>
          </label>
          <textarea
            id="ct-comment"
            name="comment"
            rows={3}
            maxLength={500}
            placeholder="Например: чёрные точки, покраснения, хочу подобрать уход"
            value={values.comment}
            onChange={(event) => setValue('comment', event.target.value)}
          />
        </div>

        <div>
          <label className="ct-consent" htmlFor="ct-consent">
            <input
              id="ct-consent"
              type="checkbox"
              checked={values.consent}
              onChange={handleConsent}
              onBlur={() => touch('consent')}
              aria-invalid={errors.consent ? 'true' : undefined}
              aria-describedby={describe('consent')}
            />
            <span>{FORM_TEXT.consent}</span>
          </label>
          <FieldError id="err-consent" message={errors.consent} />
        </div>

        {!client && authStatus !== 'loading' && (
          <p className="ct-auth-note">
            Чтобы отправить заявку, <Link to="/cabinet/login" state={{ from: '/contacts' }}>войдите</Link> или{' '}
            <Link to="/cabinet/register" state={{ from: '/contacts' }}>зарегистрируйтесь</Link>. Свои записи вы увидите в
            личном кабинете.
          </p>
        )}

        {serverError && (
          <p className="ct-server-error" role="alert">
            {serverError}
          </p>
        )}

        <button type="submit" className="btn" disabled={!client || submitting}>
          {submitting ? 'Отправляем…' : client ? FORM_TEXT.submit : FORM_TEXT.submitGuest}
        </button>
        <p className="ct-note">{FORM_TEXT.note}</p>
      </form>
    </div>
  );
}
