import { Fragment, useState } from 'react';
import { FORM_TEXT, SERVICE_OPTIONS, TIME_SLOTS } from '../../data/contacts.js';
import { defaultBookingDate, isSlotAvailable, validateBooking } from '../../utils/booking.js';
import { getMinskNow } from '../../utils/time.js';
import { formatPhone } from '../../utils/phone.js';
import './BookingForm.css';

function FieldError({ id, message }) {
  return message ? (
    <small id={id} className="err">
      {message}
    </small>
  ) : null;
}

// форма пока заглушка: поля и проверка работают, а кнопка отправки неактивна
export default function BookingForm() {
  const [values, setValues] = useState(() => ({
    name: '',
    phone: '',
    service: SERVICE_OPTIONS[0],
    date: defaultBookingDate(getMinskNow().iso),
    slot: TIME_SLOTS[0],
    comment: '',
    consent: false,
  }));
  // поля, с которыми человек уже поработал: ошибки показываем только у них
  const [touched, setTouched] = useState({});

  const todayIso = getMinskNow().iso;

  // проверка идёт на лету, поэтому ошибки видны и без нажатия на кнопку
  const found = validateBooking(values, todayIso);
  const errors = Object.fromEntries(Object.entries(found).filter(([key]) => touched[key]));

  const touch = (key) => setTouched((prev) => (prev[key] ? prev : { ...prev, [key]: true }));

  const setValue = (key, value) => setValues((prev) => ({ ...prev, [key]: value }));

  const handleDate = (date) => {
    setValues((prev) => ({
      ...prev,
      date,
      // если выбранное время в этот день недоступно, возвращаем первое
      slot: isSlotAvailable(prev.slot, date) ? prev.slot : TIME_SLOTS[0],
    }));
    touch('date');
  };

  const handlePhone = (event) => setValue('phone', formatPhone(event.target.value).text);
  const handlePhoneFocus = () => {
    if (!values.phone) setValue('phone', '+375 (');
  };
  const handlePhoneBlur = () => {
    if (values.phone.replace(/\D/g, '').length <= 3) setValue('phone', '');
    touch('phone');
  };

  const handleConsent = (event) => {
    setValue('consent', event.target.checked);
    touch('consent');
  };

  const describe = (key) => (errors[key] ? `err-${key}` : undefined);

  return (
    <div className="ct-form">
      <div className="ct-intro">
        <h2>{FORM_TEXT.title}</h2>
        <p>{FORM_TEXT.lead}</p>
      </div>

      <form onSubmit={(event) => event.preventDefault()} noValidate>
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
              value={values.name}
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
              value={values.phone}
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
          <select
            id="ct-service"
            name="service"
            value={values.service}
            onChange={(event) => setValue('service', event.target.value)}
          >
            {SERVICE_OPTIONS.map((option) => (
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

        {/* кнопка неактивна: заявки пока никуда не отправляются */}
        <button type="button" className="btn" disabled>
          {FORM_TEXT.submit}
        </button>
        <p className="ct-stub">{FORM_TEXT.stub}</p>
        <p className="ct-note">{FORM_TEXT.note}</p>
      </form>
    </div>
  );
}
