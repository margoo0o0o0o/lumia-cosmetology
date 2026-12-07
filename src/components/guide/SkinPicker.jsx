import { useId, useState } from 'react';
import { SKIN_PICKER } from '../../data/guide.js';

export default function SkinPicker() {
  const titleId = useId();
  // при открытии страницы выбран первый вариант
  const [activeId, setActiveId] = useState(SKIN_PICKER.options[0].id);
  const current = SKIN_PICKER.options.find((option) => option.id === activeId);

  return (
    <div className="picker">
      <p id={titleId} className="picker__title">
        {SKIN_PICKER.title}
      </p>

      <div className="picker__options" role="group" aria-labelledby={titleId}>
        {SKIN_PICKER.options.map((option) => (
          <button
            key={option.id}
            type="button"
            className={`picker__btn${option.id === activeId ? ' is-active' : ''}`}
            aria-pressed={option.id === activeId}
            onClick={() => setActiveId(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>

      {/* область всегда есть в разметке — только тогда скринридер озвучит смену текста */}
      <div className="picker__output" aria-live="polite" aria-atomic="true">
        <strong>{current.recTitle}</strong>
        {current.recText}
      </div>
    </div>
  );
}
