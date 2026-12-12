import { Fragment, useRef, useState } from 'react';
import BookingDone from './BookingDone.jsx';
import {
  FORM_ENDPOINT,
  FORM_TEXT,
  SERVICE_OPTIONS,
  TIME_SLOTS,
} from '../../data/contacts.js';
import {
  buildRequestText,
  defaultBookingDate,
  formatRequestDate,
  isSlotAvailable,
  validateBooking,
} from '../../utils/booking.js';
import { getMinskNow } from '../../utils/time.js';
import { copyText } from '../../utils/clipboard.js';
import { formatPhone } from '../../utils/phone.js';
import './BookingForm.css';

const STORAGE_KEY = 'lumia-contact';

// имя и телефон запоминаем в браузере, чтобы не вводить заново
function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null') || {};
  } catch {
    return {};
  }
}

function FieldError({ id, message }) {
  return message ? (
    <small id={id} className="err">
      {message}
    </small>
  ) : null;
}

export default function BookingForm({ onToast }) {
  const [values, setValues] = useState(() => {
    const saved = loadSaved();
    return {
      name: saved.name || '',
      phone: saved.phone || '',
      service: SERVICE_OPTIONS[0],
      date: defaultBookingDate(getMinskNow().iso),
      slot: TIME_SLOTS[0],
      comment: '',
      consent: false,
    };
  });
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const fields = useRef({});

  const todayIso = getMinskNow().iso;

  const setValue = (key, value) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    // как только человек исправляет поле, ошибка у него пропадает
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  const handleDate = (date) => {
    setValues((prev) => ({
      ...prev,
      date,
      // если выбранное время в этот день недоступно, возвращаем первое
      slot: isSlotAvailable(prev.slot, date) ? prev.slot : TIME_SLOTS[0],
    }));
    setErrors((prev) => ({ ...prev, date: undefined }));
  };

  const handlePhone = (event) => setValue('phone', formatPhone(event.target.value).text);
  const handlePhoneFocus = () => {
    if (!values.phone) setValues((prev) => ({ ...prev, phone: '+375 (' }));
  };
  const handlePhoneBlur = () => {
    if (values.phone.replace(/\D/g, '').length <= 3) setValue('phone', '');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const found = validateBooking(values, todayIso);
    setErrors(found);

    const firstInvalid = ['name', 'phone', 'date', 'consent'].find((key) => found[key]);
    if (firstInvalid) {
      fields.current[firstInvalid]?.focus();
      return;
    }

    const data = {
      name: values.name.trim(),
      phone: values.phone,
      service: values.service,
      date: formatRequestDate(values.date),
      slot: values.slot,
      comment: values.comment.trim(),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ name: data.name, phone: data.phone }));
    } catch {
      // хранилище недоступно (например, приватный режим), форма работает и без него
    }

    let sent = false;
    if (FORM_ENDPOINT) {
      setSubmitting(true);
      try {
        const response = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        });
        sent = response.ok;
      } catch {
        sent = false;
      }
      setSubmitting(false);
    }

    setResult({ data, text: buildRequestText(data), sent });
  };

  const handleCopyRequest = async (text) => {
    onToast((await copyText(text)) ? 'Текст заявки скопирован' : 'Не удалось скопировать');
  };

  const handleReset = () => {
    setValues((prev) => ({ ...prev, comment: '', consent: false }));
    setResult(null);
  };

  const describe = (key) => (errors[key] ? `err-${key}` : undefined);

  return (
    <div className="ct-form">
      {result ? (
        <BookingDone result={result} onCopy={handleCopyRequest} onReset={handleReset} />
      ) : (
        <>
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
                  ref={(node) => { fields.current.name = node; }}
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Например, Анна"
                  maxLength={60}
                  value={values.name}
                  onChange={(event) => setValue('name', event.target.value)}
                  aria-invalid={errors.name ? 'true' : undefined}
                  aria-describedby={describe('name')}
                />
                <FieldError id="err-name" message={errors.name} />
              </div>

              <div className="ct-f">
                <label htmlFor="ct-phone">Телефон</label>
                <input
                  id="ct-phone"
                  ref={(node) => { fields.current.phone = node; }}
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
                ref={(node) => { fields.current.date = node; }}
                type="date"
                name="date"
                min={todayIso}
                value={values.date}
                onChange={(event) => handleDate(event.target.value)}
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
                  ref={(node) => { fields.current.consent = node; }}
                  type="checkbox"
                  checked={values.consent}
                  onChange={(event) => setValue('consent', event.target.checked)}
                  aria-invalid={errors.consent ? 'true' : undefined}
                  aria-describedby={describe('consent')}
                />
                <span>{FORM_TEXT.consent}</span>
              </label>
              <FieldError id="err-consent" message={errors.consent} />
            </div>

            <button type="submit" className="btn" disabled={submitting}>
              {submitting ? 'Отправляем…' : 'Отправить заявку'}
            </button>
            <p className="ct-note">{FORM_TEXT.note}</p>
          </form>
        </>
      )}
    </div>
  );
}
