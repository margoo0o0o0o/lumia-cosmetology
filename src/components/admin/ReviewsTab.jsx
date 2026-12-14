import { useState } from 'react';
import FilterPills from './FilterPills.jsx';
import ConfirmDelete from './ConfirmDelete.jsx';
import { REVIEW_STATUSES } from '../../data/adminMock.js';
import './ReviewsTab.css';

export default function ReviewsTab({ reviews, setReviews, services, onToast }) {
  const [filter, setFilter] = useState('all');

  const count = (status) => reviews.filter((review) => review.status === status).length;
  const filters = [
    { id: 'all', label: `Все (${reviews.length})` },
    { id: 'pending', label: `На модерации (${count('pending')})` },
    { id: 'published', label: `Опубликованные (${count('published')})` },
  ];

  const visible = filter === 'all' ? reviews : reviews.filter((review) => review.status === filter);

  const update = (id, changes) =>
    setReviews((prev) => prev.map((review) => (review.id === id ? { ...review, ...changes } : review)));

  const togglePublish = (review) => {
    const published = review.status === 'published';
    update(review.id, { status: published ? 'pending' : 'published' });
    onToast(published ? 'Отзыв снят с публикации' : 'Отзыв опубликован');
  };

  const remove = (id) => {
    setReviews((prev) => prev.filter((review) => review.id !== id));
    onToast('Отзыв удалён');
  };

  return (
    <>
      <div className="adm-head">
        <h1 id="adm-title">Отзывы клиентов</h1>
        <p>Новые отзывы приходят на модерацию. На сайте показываются только опубликованные.</p>
      </div>

      <FilterPills label="Фильтр отзывов по статусу" items={filters} active={filter} onChange={setFilter} />

      {visible.length === 0 ? (
        <p className="adm-empty">В этой группе отзывов нет.</p>
      ) : (
        <div className="adm-table-wrap">
          <table className="adm-table adm-reviews">
            <caption className="visually-hidden">Отзывы клиентов</caption>
            <thead>
              <tr>
                <th scope="col">Имя</th>
                <th scope="col">Подпись под именем</th>
                <th scope="col">Услуга</th>
                <th scope="col">Текст отзыва</th>
                <th scope="col">Статус</th>
                <th scope="col">Действия</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((review) => {
                const published = review.status === 'published';
                // Если услугу удалили, в списке остаётся «не выбрана»
                const serviceValue = services.some((service) => service.id === review.serviceId) ? review.serviceId : '';

                return (
                  <tr key={review.id}>
                    <td data-label="Имя">
                      <strong>{review.name}</strong>
                      <span className="adm-reviews__sub">{review.dateLabel}</span>
                      <span className="adm-reviews__sub">
                        <span aria-hidden="true">{'★'.repeat(review.rating)}</span>
                        <span className="visually-hidden">Оценка: {review.rating} из 5</span>
                      </span>
                    </td>
                    <td data-label="Подпись">
                      <input
                        className="adm-cell-input"
                        type="text"
                        value={review.meta}
                        placeholder="Например, 6 месяцев с Lumia"
                        aria-label={`Подпись под именем: ${review.name}`}
                        onChange={(event) => update(review.id, { meta: event.target.value })}
                      />
                    </td>
                    <td data-label="Услуга">
                      <select
                        className="adm-cell-input"
                        value={serviceValue}
                        aria-label={`Услуга: ${review.name}`}
                        onChange={(event) => update(review.id, { serviceId: event.target.value })}
                      >
                        <option value="">Не выбрана</option>
                        {services.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td data-label="Текст">
                      <textarea
                        className="adm-cell-input adm-reviews__text"
                        rows={4}
                        value={review.text}
                        aria-label={`Текст отзыва: ${review.name}`}
                        onChange={(event) => update(review.id, { text: event.target.value })}
                      />
                    </td>
                    <td data-label="Статус">
                      <span className={`adm-badge${published ? ' adm-badge--ok' : ' adm-badge--warn'}`}>
                        {REVIEW_STATUSES.find((status) => status.id === review.status).label}
                      </span>
                    </td>
                    <td data-label="Действия">
                      <div className="adm-actions adm-reviews__actions">
                        <button
                          type="button"
                          className={`btn btn--sm${published ? ' btn--outline' : ''}`}
                          onClick={() => togglePublish(review)}
                        >
                          {published ? 'Снять с публикации' : 'Опубликовать'}
                        </button>
                        <ConfirmDelete label={`отзыв ${review.name}`} onConfirm={() => remove(review.id)} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
