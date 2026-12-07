import { SKIN_PICKER } from '../../data/guide.js';
// Этап 2: блок показан в стартовом состоянии (выбран первый вариант), переключение вариантов и озвучивание рекомендации - этап 3.
export default function SkinPicker() {
  const [current] = SKIN_PICKER.options;

  return (
    <div className="picker">
      <p className="picker__title">{SKIN_PICKER.title}</p>
      <div className="picker__options">
        {SKIN_PICKER.options.map((option) => (
          <button
            key={option.id}
            type="button"
            className={`picker__btn${option.id === current.id ? ' is-active' : ''}`}
          >
            {option.label}
          </button>
        ))}
      </div>
      <div className="picker__output">
        <strong>{current.recTitle}</strong>
        {current.recText}
      </div>
    </div>
  );
}
