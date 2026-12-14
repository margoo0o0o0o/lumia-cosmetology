// Плашки-фильтры (услуги, отзывы): выбранная отмечена aria-pressed
export default function FilterPills({ label, items, active, onChange, children }) {
  return (
    <div className="adm-pills" role="group" aria-label={label}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className="adm-pill"
          aria-pressed={item.id === active}
          onClick={() => onChange(item.id)}
        >
          {item.label}
        </button>
      ))}
      {children}
    </div>
  );
}
