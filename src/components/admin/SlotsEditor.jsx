const addHours = (time, hours) => {
  const next = Math.min(Number(time.slice(0, 2)) + hours, 23);
  return `${String(next).padStart(2, '0')}:${time.slice(3)}`;
};

export default function SlotsEditor({ day, onChange }) {
  const { slots } = day;
  const hasDuplicates = new Set(slots).size !== slots.length;

  const setSlot = (index, value) => onChange(slots.map((slot, i) => (i === index ? value : slot)));
  const removeSlot = (index) => onChange(slots.filter((_, i) => i !== index));
  // Новый слот — через два часа после последнего, чтобы не вводить с нуля.
  // Список при этом выстраивается по времени (не при вводе, иначе кнопки «×» «убегают» из-под курсора)
  const addSlot = () => {
    const sorted = [...slots].sort();
    onChange([...sorted, sorted.length ? addHours(sorted[sorted.length - 1], 2) : '10:00']);
  };

  return (
    <section className="adm-card" aria-labelledby="adm-slots-title">
      <h2 id="adm-slots-title">
        Время для записи (слоты): <span className="adm-gold">{day.name}</span>
      </h2>

      {!day.active ? (
        <p>Это выходной день, клиенты не видят для него слотов. Включите день в списке выше, чтобы настроить время.</p>
      ) : (
        <>
          <p>Эти слоты клиент видит в форме записи. Выберите другой день в списке выше, чтобы настроить его.</p>
          <ul className="adm-slots">
            {slots.map((slot, index) => (
              <li key={index} className="adm-slot">
                <input
                  type="time"
                  value={slot}
                  aria-label={`Слот ${index + 1}`}
                  onChange={(event) => setSlot(index, event.target.value)}
                />
                <button type="button" aria-label={`Удалить слот ${slot}`} onClick={() => removeSlot(index)}>
                  ×
                </button>
              </li>
            ))}
            <li>
              <button type="button" className="btn btn--sm btn--outline" onClick={addSlot}>
                + Добавить
              </button>
            </li>
          </ul>
          {slots.length === 0 && <small className="adm-hint">Слотов нет: в этот день записаться будет нельзя.</small>}
          {hasDuplicates && <small className="adm-error">Есть одинаковое время, уберите повтор.</small>}
        </>
      )}
    </section>
  );
}
