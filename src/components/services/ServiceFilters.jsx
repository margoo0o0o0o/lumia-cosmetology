import { SERVICES_TEXT } from '../../data/services.js';

// плашки-фильтры по разделам; выбранная отмечена aria-pressed
export default function ServiceFilters({ categories, active, onChange }) {
  const items = [{ id: 'all', label: SERVICES_TEXT.allLabel }, ...categories];

  return (
    <div className="filter-bar" role="group" aria-label="Разделы услуг">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`filter-btn${item.id === active ? ' is-active' : ''}`}
          aria-pressed={item.id === active}
          onClick={() => onChange(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
