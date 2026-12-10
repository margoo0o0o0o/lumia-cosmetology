import { useState } from 'react';
import { SERVICES } from '../../data/reviews.js';
import './ReviewForm.css';

export default function ReviewForm() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <div className="review-form-wrapper">
      <h2>Оставить отзыв</h2>
      <p className="review-form-subtitle">
        Оставить отзыв могут только авторизованные клиенты после прохождения процедуры. 
        Пожалуйста, войдите в личный кабинет, чтобы отправить заявку.
      </p>

      <form className="review-form" onSubmit={(e) => e.preventDefault()}>
        <div className="review-form__row">
          <div className="review-form__group">
            <label htmlFor="review-name">Ваше имя</label>
            <input
              type="text"
              id="review-name"
              placeholder="Анна К."
            />
          </div>

          <div className="review-form__group">
            <label htmlFor="review-service">Процедура</label>
            <select id="review-service">
              <option value="">Выберите из списка</option>
              {SERVICES.map((srv) => (
                <option key={srv.id} value={srv.id}>
                  {srv.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="review-form__group">
          <label>Оценка</label>
          <div className="review-stars-input">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                className={`star-btn ${star <= (hoverRating || rating) ? 'is-active' : ''}`}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
              >
                ★
              </button>
            ))}
          </div>
        </div>

        <div className="review-form__group">
          <label htmlFor="review-text">Текст отзыва</label>
          <textarea
            id="review-text"
            rows="4"
            placeholder="Расскажите о ваших впечатлениях..."
          ></textarea>
        </div>

        {/* Кнопка неактивна */}
        <button type="button" className="btn btn-disabled" disabled>
          Отправить отзыв (только для авторизированных пользователей)
        </button>
      </form>
    </div>
  );
}