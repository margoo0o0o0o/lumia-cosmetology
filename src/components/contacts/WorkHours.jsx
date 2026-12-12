import { useEffect, useState } from 'react';
import { SCHEDULE, SCHEDULE_ORDER } from '../../data/contacts.js';
import { formatHours, getMinskNow, getWorkStatus } from '../../utils/time.js';
import './ContactCards.css';

export default function WorkHours() {
  const [now, setNow] = useState(() => getMinskNow());

  useEffect(() => {
    const timer = setInterval(() => setNow(getMinskNow()), 60000);
    return () => clearInterval(timer);
  }, []);

  const status = getWorkStatus(now);

  return (
    <section className="ct-hours" aria-labelledby="hours-title">
      <h2 id="hours-title">Часы приёма</h2>
      <p className={`ct-status${status.open ? ' is-open' : ''}`}>
        <span className="ct-dot" aria-hidden="true" />
        {status.text}
      </p>
      <ul>
        {SCHEDULE_ORDER.map((index) => {
          const item = SCHEDULE[index];
          const isToday = index === now.day;

          return (
            <li key={item.day} className={isToday ? 'is-today' : undefined} aria-current={isToday ? 'date' : undefined}>
              <span>
                {item.day}
                {isToday && <span className="visually-hidden"> (сегодня)</span>}
              </span>
              <span>{item.open === null ? 'выходной' : `${formatHours(item.open)} – ${formatHours(item.close)}`}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
