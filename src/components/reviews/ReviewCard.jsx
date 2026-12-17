import { SERVICES } from '../../data/reviews.js';
import './ReviewCard.css';

const AVATAR_TONES = ['deep', 'rose', 'sage', 'sand'];

function Avatar({ review, index }) {
  const tone = AVATAR_TONES[index % AVATAR_TONES.length];
  return (
    <span className={`review-card__avatar review-card__avatar--${tone}`} aria-hidden="true">
      {review.name.charAt(0)}
    </span>
  );
}

export default function ReviewCard({ review, index }) {
  const service = SERVICES.find(s => s.id === review.serviceId);
  
  return (
    <article className="review-card">
      <header className="review-card__header">
        <Avatar review={review} index={index} />
        <div>
          <h3 className="review-card__name">{review.name}</h3>
          <span className="review-card__meta">{review.meta}</span>
        </div>
      </header>

      <div className="review-card__stars" role="img" aria-label={`Оценка: ${review.rating} из 5`}>
        <span aria-hidden="true">{'★'.repeat(review.rating)}</span>
      </div>

      <p className="review-card__text">«{review.text}»</p>

      <footer className="review-card__footer">
        <time dateTime={review.date}>{review.dateLabel}</time>
        <span className="review-card__service">{service?.label ?? review.serviceTitle ?? 'Услуга'}</span>
      </footer>
    </article>
  );
}
