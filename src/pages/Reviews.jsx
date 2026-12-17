import { useEffect, useState } from 'react';
import ReviewFilters from '../components/reviews/ReviewFilters.jsx';
import ReviewCard from '../components/reviews/ReviewCard.jsx';
import ReviewForm from '../components/reviews/ReviewForm.jsx';
import CtaBanner from '../components/home/CtaBanner.jsx';
import { REVIEWS, REVIEWS_INTRO, REVIEWS_CTA, REVIEW_FILTERS, SERVICES } from '../data/reviews.js';
import { apiRequest } from '../utils/api.js';
import { formatDateRu } from '../utils/format.js';
import '../components/reviews/Reviews.css';

function pluralReviews(count) {
  const lastTwo = count % 100;
  const last = count % 10;
  if (lastTwo >= 11 && lastTwo <= 14) return 'отзывов';
  if (last === 1) return 'отзыв';
  if (last >= 2 && last <= 4) return 'отзыва';
  return 'отзывов';
}

export default function Reviews() {
  const [filter, setFilter] = useState('all');
  // пока отзывы не пришли с сервера (или он недоступен), показываем отзывы из data/reviews.js
  const [reviews, setReviews] = useState(REVIEWS);

  useEffect(() => {
    document.title = 'Отзывы · Lumia';
  }, []);

  // опубликованные в админке отзывы берём из базы
  useEffect(() => {
    const controller = new AbortController();
    apiRequest('/api/reviews', { signal: controller.signal })
      .then((list) => {
        if (Array.isArray(list)) {
          setReviews(list.map((review) => ({ ...review, dateLabel: formatDateRu(review.date) })));
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const visible = filter === 'all'
    ? reviews
    : reviews.filter((review) => {
        // раздел берём из старого списка услуг, а для новых услуг из базы
        const category = SERVICES.find((s) => s.id === review.serviceId)?.category ?? review.serviceCategory;
        return category === filter;
      });

  const activeLabel = REVIEW_FILTERS.find((item) => item.id === filter).label;

  return (
    <div className="container reviews">
      <section className="reviews-intro" aria-labelledby="reviews-title">
        <span className="tag">{REVIEWS_INTRO.tag}</span>
        <h1 id="reviews-title">{REVIEWS_INTRO.title}</h1>
        <p>{REVIEWS_INTRO.text}</p>
      </section>

      <ReviewFilters active={filter} onChange={setFilter} />

      <p className="visually-hidden" role="status">
        {`${activeLabel}: ${visible.length} ${pluralReviews(visible.length)}`}
      </p>

      <ul className="reviews-grid">
        {visible.map((review, index) => (
          <li key={review.id}>
            <ReviewCard review={review} index={index} />
          </li>
        ))}
      </ul>

      <ReviewForm />

      <CtaBanner title={REVIEWS_CTA.title} text={REVIEWS_CTA.text} button={REVIEWS_CTA.button} />
    </div>
  );
}
