import { useState } from 'react';
import AdminIcon from './AdminIcons.jsx';

function HoursEditor({ day, onApply, onCancel }) {
  const [open, setOpen] = useState(day.open);
  const [close, setClose] = useState(day.close);
  const [error, setError] = useState('');

  const apply = () => {
    if (!open || !close || close <= open) {
      setError('Закрытие должно быть позже открытия');
      return;
    }
    onApply({ open, close });
  };

  return (
    <div className="adm-day__edit">
      <label>
        Открытие
        <input type="time" className="adm-cell-input" value={open} onChange={(event) => setOpen(event.target.value)} />
      </label>
      <label>
        Закрытие
        <input type="time" className="adm-cell-input" value={close} onChange={(event) => setClose(event.target.value)} />
      </label>
      <button type="button" className="btn btn--sm" onClick={apply}>
        Готово
      </button>
      <button type="button" className="btn btn--sm btn--outline" onClick={onCancel}>
        Отмена
      </button>
      {error && <small className="adm-error" role="alert">{error}</small>}
    </div>
  );
}

export default function WorkDays({ schedule, setSchedule, selectedId, onSelect, onToast }) {
  const [editingId, setEditingId] = useState(null);

  const update = (id, changes) =>
    setSchedule((prev) => prev.map((day) => (day.id === id ? { ...day, ...changes } : day)));

  const toggleActive = (day) => {
    update(day.id, { active: !day.active });
    if (editingId === day.id) setEditingId(null);
    onToast(day.active ? `${day.name}: теперь выходной` : `${day.name}: день включён`);
  };

  const applyHours = (day, hours) => {
    update(day.id, hours);
    setEditingId(null);
    onToast(`${day.name}: часы приёма обновлены`);
  };

  return (
    <section className="adm-card" aria-labelledby="adm-days-title">
      <h2 id="adm-days-title">Рабочие дни</h2>
      <p>Нажмите на день, чтобы настроить его слоты ниже.</p>

      <ul className="adm-days">
        {schedule.map((day) => {
          const selected = day.id === selectedId;

          return (
            <li key={day.id} className={`adm-day${day.active ? '' : ' is-off'}${selected ? ' is-selected' : ''}`}>
              <button type="button" className="adm-day__main" aria-pressed={selected} onClick={() => onSelect(day.id)}>
                <span className="adm-day__name">{day.name}</span>
                <span className="adm-day__time">{day.active ? `${day.open} – ${day.close}` : 'Выходной'}</span>
              </button>

              <div className="adm-actions">
                {day.active ? (
                  <>
                    <button
                      type="button"
                      className="adm-icon-btn"
                      aria-label={`Изменить часы приёма: ${day.name}`}
                      title="Изменить часы"
                      onClick={() => setEditingId(editingId === day.id ? null : day.id)}
                    >
                      <AdminIcon name="edit" size={16} />
                    </button>
                    <button
                      type="button"
                      className="adm-icon-btn adm-icon-btn--danger"
                      aria-label={`Сделать выходным: ${day.name}`}
                      title="Сделать выходным"
                      onClick={() => toggleActive(day)}
                    >
                      <AdminIcon name="close" size={16} />
                    </button>
                  </>
                ) : (
                  <button type="button" className="adm-restore" onClick={() => toggleActive(day)}>
                    <span className="visually-hidden">{day.name}: </span>Включить
                  </button>
                )}
              </div>

              {editingId === day.id && (
                <HoursEditor day={day} onApply={(hours) => applyHours(day, hours)} onCancel={() => setEditingId(null)} />
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
