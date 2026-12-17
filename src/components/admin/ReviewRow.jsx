import { useState } from 'react';
import ConfirmDelete from './ConfirmDelete.jsx';
import { REVIEW_STATUSES } from '../../data/adminMock.js';
import { formatDateRu } from '../../utils/format.js';

export default function ReviewRow({ review, services, busy, onSave, onTogglePublish, onDelete }) {
  const savedServiceId = services.some((service) => service.id === review.serviceId) ? review.serviceId : '';
  const [draft, setDraft] = useState({ meta: review.meta, text: review.text, serviceId: savedServiceId });

  const published = review.status === 'published';
  const dirty = draft.meta !== review.meta || draft.text !== review.text || draft.serviceId !== savedServiceId;
  const set = (key) => (event) => setDraft((prev) => ({ ...prev, [key]: event.target.value }));

  return (
    <tr>
      <td data-label="Имя">
        <strong>{review.name}</strong>
        <span className="adm-reviews__sub">{formatDateRu(review.date)}</span>
        <span className="adm-reviews__sub">
          <span aria-hidden="true">{'★'.repeat(review.rating)}</span>
          <span className="visually-hidden">Оценка: {review.rating} из 5</span>
        </span>
      </td>
      <td data-label="Подпись">
        <input
          className="adm-cell-input"
          type="text"
          maxLength={100}
          value={draft.meta}
          placeholder="Например, 6 месяцев с Lumia"
          aria-label={`Подпись под именем: ${review.name}`}
          onChange={set('meta')}
        />
      </td>
      <td data-label="Услуга">
        <select
          className="adm-cell-input"
          value={draft.serviceId}
          aria-label={`Услуга: ${review.name}`}
          onChange={set('serviceId')}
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
          maxLength={1000}
          value={draft.text}
          aria-label={`Текст отзыва: ${review.name}`}
          onChange={set('text')}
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
            disabled={busy}
            onClick={onTogglePublish}
          >
            {published ? 'Снять с публикации' : 'Опубликовать'}
          </button>
          {dirty && (
            <button type="button" className="btn btn--sm btn--outline" disabled={busy} onClick={() => onSave(draft)}>
              Сохранить
            </button>
          )}
          <ConfirmDelete label={`отзыв ${review.name}`} onConfirm={onDelete} />
        </div>
      </td>
    </tr>
  );
}
