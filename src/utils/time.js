import { SCHEDULE } from '../data/contacts.js';

const DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
// «откроемся в …» — день недели в нужной форме
const DAY_FOR_OPENING = ['воскресенье', 'понедельник', 'вторник', 'среду', 'четверг', 'пятницу', 'субботу'];

const pad = (value) => String(value).padStart(2, '0');

export const formatHours = (hour) => `${pad(hour)}:00`;

// текущее время в Минске, где бы ни находился посетитель сайта
export function getMinskNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Minsk',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date);
  const get = (type) => parts.find((part) => part.type === type).value;

  return {
    day: DAY_SHORT.indexOf(get('weekday')),
    hour: (Number(get('hour')) % 24) + Number(get('minute')) / 60,
    // дата в формате ГГГГ-ММ-ДД, как у <input type="date">
    iso: new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Minsk' }).format(date),
  };
}

// открыто ли сейчас и когда откроемся
export function getWorkStatus(now) {
  const today = SCHEDULE[now.day];

  if (today.open !== null && now.hour >= today.open && now.hour < today.close) {
    return { open: true, text: `Сейчас открыто, приём до ${formatHours(today.close)}` };
  }

  let next = now.day;
  let shift = 0;
  if (!(today.open !== null && now.hour < today.open)) {
    do {
      next = (next + 1) % 7;
      shift += 1;
    } while (SCHEDULE[next].open === null);
  }

  const when = shift === 0 ? 'сегодня' : shift === 1 ? 'завтра' : `в ${DAY_FOR_OPENING[next]}`;
  return { open: false, text: `Сейчас закрыто, откроемся ${when} в ${formatHours(SCHEDULE[next].open)}` };
}
