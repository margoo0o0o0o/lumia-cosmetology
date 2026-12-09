import { REVIEW_FILTERS } from '../../data/reviews.js';
import './ReviewFilters.css';

export default function ReviewFilters({ active, onChange }) {
  return (
    <div className="review-filters" role="group" aria-label="Фильтр отзывов по услугам">
      {REVIEW_FILTERS.map((filter) => (
        <button
          key={filter.id}
          type="button"
          className={`review-filters__btn${filter.id === active ? ' is-active' : ''}`}
          aria-pressed={filter.id === active}
          onClick={() => onChange(filter.id)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
