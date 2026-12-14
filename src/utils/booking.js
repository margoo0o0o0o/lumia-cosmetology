import { SCHEDULE } from '../data/contacts.js';
import { formatPhone } from './phone.js';

// день недели у даты вида «2026-12-11» (полдень, чтобы не зависеть от часового пояса)
const weekdayOf = (iso) => new Date(`${iso}T12:00:00`).getDay();

// ближайшая дата для записи: воскресенье пропускаем, приёма нет
export function defaultBookingDate(todayIso) {
  const date = new Date(`${todayIso}T12:00:00`);
  while (SCHEDULE[date.getDay()].open === null) date.setDate(date.getDate() + 1);
  return new Intl.DateTimeFormat('en-CA').format(date);
}

// слот недоступен, если начинается уже после закрытия кабинета (в субботу приём до 16:00)
export function isSlotAvailable(slot, dateIso) {
  if (!dateIso) return true;
  const { close } = SCHEDULE[weekdayOf(dateIso)];
  return close === null || Number(slot.slice(0, 2)) <= close;
}

export function validateBooking(values, todayIso) {
  const errors = {};

  if (values.name.trim().length < 2) errors.name = 'Введите имя';

  const { digits } = formatPhone(values.phone);
  if (digits.length !== 9) errors.phone = 'Введите номер полностью';
  else if (!/^(25|29|33|44)/.test(digits)) errors.phone = 'Код оператора: 25, 29, 33 или 44';

  if (!values.date) errors.date = 'Выберите дату';
  else if (values.date < todayIso) errors.date = 'Эта дата уже прошла';
  else if (weekdayOf(values.date) === 0) errors.date = 'В воскресенье приём не ведётся';

  if (!values.consent) errors.consent = 'Нужно ваше согласие';

  return errors;
}

export function formatRequestDate(iso) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    weekday: 'long',
  });
}

export function buildRequestText(data) {
  return [
    'Заявка на приём (сайт Lumia)',
    `Имя: ${data.name}`,
    `Телефон: ${data.phone}`,
    `Услуга: ${data.service}`,
    `Дата: ${data.date}`,
    `Время: ${data.slot}`,
    data.comment ? `Комментарий: ${data.comment}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}
