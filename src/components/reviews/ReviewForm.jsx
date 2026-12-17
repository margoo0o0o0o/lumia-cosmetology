import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../auth/useAuth.js';
import { apiRequest } from '../../utils/api.js';
import { publicName } from '../../utils/format.js';
import { useServiceOptions } from '../../utils/useServiceOptions.js';
import './ReviewForm.css';

const MIN_TEXT = 10;

function validate({ rating, serviceId, text }) {
  const errors = {};
  if (!serviceId) errors.serviceId = 'Выберите процедуру';
  if (!rating) errors.rating = 'Поставьте оценку';
  if (text.trim().length < MIN_TEXT) errors.text = `Напишите хотя бы ${MIN_TEXT} символов`;
  return errors;
}

export default function ReviewForm() {
  const { client } = useAuth();
  const services = useServiceOptions();

  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [serviceId, setServiceId] = useState('');
  const [text, setText] = useState('');
  const [showErrors, setShowErrors] = useState(false);
  const [serverError, setServerError] = useState('');
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const errors = showErrors ? validate({ rating, serviceId, text }) : {};

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!client || sending) return;

    if (Object.keys(validate({ rating, serviceId, text })).length > 0) {
      setShowErrors(true);
      return;
    }

    setSending(true);
    setServerError('');
    try {
      await apiRequest('/api/reviews', { method: 'POST', body: { rating, serviceId, text: text.trim() } });
      setSent(true);
      setRating(0);
      setServiceId('');
      setText('');
      setShowErrors(false);
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSending(false);
    }
  };

  const edit = (setter) => (value) => {
    setter(value);
    setSent(false);
    setServerError('');
  };

  return (
    <div className="review-form-wrapper">
      <h2>Оставить отзыв</h2>

      {client ? (
        <p className="review-form-subtitle">
          Отзыв сначала проверяет администратор, после этого он появится на странице «Отзывы». На сайте он будет
          подписан как «{publicName(client.name)}».
        </p>
      ) : (
        <p className="review-form-subtitle">
          Оставить отзыв могут только авторизованные клиенты. <Link to="/cabinet/login" state={{ from: '/cabinet' }}>Войдите</Link>{' '}
          или <Link to="/cabinet/register" state={{ from: '/cabinet' }}>зарегистрируйтесь</Link>, чтобы отправить отзыв.
        </p>
      )}

      {sent && (
        <p className="review-form-success" role="status">
          Спасибо! Отзыв отправлен на проверку и скоро появится на сайте.
        </p>
      )}

      <form className="review-form" onSubmit={handleSubmit} noValidate>
        {/* Для гостя поля недоступны: так сразу понятно, что без входа отзыв не отправить */}
        <fieldset className="review-form__fields" disabled={!client}>
          <div className="review-form__row">
            <div className="review-form__group">
              <label htmlFor="review-name">Имя на сайте</label>
              <input
                type="text"
                id="review-name"
                value={client ? publicName(client.name) : ''}
                placeholder="Анна К."
                readOnly
              />
            </div>

            <div className="review-form__group">
              <label htmlFor="review-service">Процедура</label>
              <select
                id="review-service"
                value={serviceId}
                onChange={(event) => edit(setServiceId)(event.target.value)}
                aria-invalid={errors.serviceId ? 'true' : undefined}
                aria-describedby={errors.serviceId ? 'review-service-error' : undefined}
              >
                <option value="">Выберите из списка</option>
                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.label}
                  </option>
                ))}
              </select>
              {errors.serviceId && (
                <small id="review-service-error" className="review-form__error">
                  {errors.serviceId}
                </small>
              )}
            </div>
          </div>

          <div className="review-form__group" role="group" aria-labelledby="review-rating-label">
            <span id="review-rating-label" className="review-form__label">
              Оценка
            </span>
            <div className="review-stars-input">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className={`star-btn ${star <= (hoverRating || rating) ? 'is-active' : ''}`}
                  aria-label={`${star} из 5`}
                  aria-pressed={rating === star}
                  onClick={() => edit(setRating)(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                >
                  <span aria-hidden="true">★</span>
                </button>
              ))}
            </div>
            {errors.rating && <small className="review-form__error">{errors.rating}</small>}
          </div>

          <div className="review-form__group">
            <label htmlFor="review-text">Текст отзыва</label>
            <textarea
              id="review-text"
              rows="4"
              maxLength={1000}
              placeholder="Расскажите о ваших впечатлениях..."
              value={text}
              onChange={(event) => edit(setText)(event.target.value)}
              aria-invalid={errors.text ? 'true' : undefined}
              aria-describedby={errors.text ? 'review-text-error' : undefined}
            />
            {errors.text && (
              <small id="review-text-error" className="review-form__error">
                {errors.text}
              </small>
            )}
          </div>
        </fieldset>

        {serverError && (
          <p className="review-form__error review-form__error--box" role="alert">
            {serverError}
          </p>
        )}

        {client ? (
          <button type="submit" className="btn" disabled={sending}>
            {sending ? 'Отправляем…' : 'Отправить отзыв'}
          </button>
        ) : (
          <button type="button" className="btn btn-disabled" disabled>
            Отправить отзыв (только для авторизованных пользователей)
          </button>
        )}
      </form>
    </div>
  );
}
